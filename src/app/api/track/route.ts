import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/service'
import crypto from 'crypto'
import { UAParser } from 'ua-parser-js'

function extractUtm(rawUrl: string) {
  try {
    const u = new URL(rawUrl)
    return {
      utm_source:   u.searchParams.get('utm_source')   || null,
      utm_medium:   u.searchParams.get('utm_medium')   || null,
      utm_campaign: u.searchParams.get('utm_campaign') || null,
      utm_term:     u.searchParams.get('utm_term')     || null,
      utm_content:  u.searchParams.get('utm_content')  || null,
    }
  } catch {
    return { utm_source: null, utm_medium: null, utm_campaign: null, utm_term: null, utm_content: null }
  }
}

export async function POST(req: Request) {
  try {
    const bodyText = await req.text()
    const { siteId, url, referrer, userAgent } = JSON.parse(bodyText)
    const utm = extractUtm(url ?? '')

    if (!siteId || !url) {
      return NextResponse.json({ error: 'Missing req data' }, { status: 400 })
    }

    // IP Extraction
    const forwardedFor = req.headers.get('x-forwarded-for')
    let ip = forwardedFor ? forwardedFor.split(',')[0].trim() : '127.0.0.1'
    if (ip === '::1') ip = '127.0.0.1'

    // Country — prefer edge headers (Vercel, Cloudflare), fall back to geoip-lite in local dev
    let country: string | null =
      req.headers.get('x-vercel-ip-country') ||
      req.headers.get('cf-ipcountry') ||
      null

    if (!country && ip !== '127.0.0.1') {
      try {
        const geoip = await import('geoip-lite')
        const geo = geoip.default.lookup(ip)
        if (geo) country = geo.country
      } catch {
        // geoip-lite unavailable in this environment — skip
      }
    }

    // Parse user agent → browser, OS, device type
    let browser: string | null = null
    let os: string | null = null
    let device_type: string | null = 'Desktop'

    if (userAgent) {
      const parser = new UAParser(userAgent)
      const result = parser.getResult()

      browser = result.browser.name ?? null
      os = result.os.name ?? null

      const deviceType = result.device.type
      if (deviceType === 'mobile') device_type = 'Mobile'
      else if (deviceType === 'tablet') device_type = 'Tablet'
      else device_type = 'Desktop'
    }

    // visitor_hash — daily rotating hash for bounce rate (privacy: can't track across days)
    const dateSalt = new Date().toISOString().split('T')[0]
    const visitor_hash = crypto
      .createHash('sha256')
      .update(ip + userAgent + dateSalt + siteId)
      .digest('hex')

    // session_hash — stable hash for unique visitor counting across date ranges
    const session_hash = crypto
      .createHash('sha256')
      .update(ip + userAgent + siteId)
      .digest('hex')

    const db = createServiceClient()

    const { data: row, error } = await db.from('pageviews').insert({
      site_id: siteId,
      url,
      referrer,
      country,
      visitor_hash,
      session_hash,
      browser,
      os,
      device_type,
      ...utm,
    }).select('id').single()

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json({ error: 'DB Error' }, { status: 500 })
    }

    return new NextResponse(JSON.stringify({ success: true, id: row?.id ?? null }), {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
    })
  } catch (err) {
    console.error('Tracking Error:', err)
    return new NextResponse(JSON.stringify({ error: 'Internal Error' }), {
      status: 500,
      headers: { 'Access-Control-Allow-Origin': '*' },
    })
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  })
}
