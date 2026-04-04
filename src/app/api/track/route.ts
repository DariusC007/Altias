import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/service'
import crypto from 'crypto'

export async function POST(req: Request) {
  try {
    const bodyText = await req.text()
    const { siteId, url, referrer, userAgent } = JSON.parse(bodyText)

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

    // visitor_hash — daily rotating hash for bounce rate (privacy: can't track across days)
    const dateSalt = new Date().toISOString().split('T')[0]
    const visitor_hash = crypto
      .createHash('sha256')
      .update(ip + userAgent + dateSalt + siteId)
      .digest('hex')

    // session_hash — stable hash for unique visitor counting across date ranges
    // No date component so the same browser/device maps to one visitor over any range
    const session_hash = crypto
      .createHash('sha256')
      .update(ip + userAgent + siteId)
      .digest('hex')

    const db = createServiceClient()

    const { error } = await db.from('pageviews').insert({
      site_id: siteId,
      url,
      referrer,
      country,
      visitor_hash,
      session_hash,
    })

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json({ error: 'DB Error' }, { status: 500 })
    }

    return new NextResponse(JSON.stringify({ success: true }), {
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
