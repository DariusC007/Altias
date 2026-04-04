import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/service'
import crypto from 'crypto'

export async function POST(req: Request) {
  try {
    const bodyText = await req.text()
    const { siteId, name, metadata, userAgent } = JSON.parse(bodyText)

    if (!siteId || !name) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const forwardedFor = req.headers.get('x-forwarded-for')
    let ip = forwardedFor ? forwardedFor.split(',')[0].trim() : '127.0.0.1'
    if (ip === '::1') ip = '127.0.0.1'

    const session_hash = crypto
      .createHash('sha256')
      .update(ip + (userAgent || '') + siteId)
      .digest('hex')

    const db = createServiceClient()

    const { error } = await db.from('events').insert({
      site_id: siteId,
      name,
      metadata: metadata ?? null,
      session_hash,
    })

    if (error) {
      console.error('Supabase event insert error:', error)
      return NextResponse.json({ error: 'DB Error' }, { status: 500 })
    }

    return new NextResponse(JSON.stringify({ success: true }), {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Content-Type': 'application/json',
      },
    })
  } catch (err) {
    console.error('Event tracking error:', err)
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
