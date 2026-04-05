import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/service'

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export async function POST(req: Request) {
  try {
    const bodyText = await req.text()
    const { id, duration } = JSON.parse(bodyText)

    if (!id || typeof duration !== 'number' || duration < 1 || duration > 86400) {
      return new NextResponse(null, { status: 204, headers: CORS_HEADERS })
    }

    const db = createServiceClient()
    await db
      .from('pageviews')
      .update({ duration_seconds: Math.round(duration) })
      .eq('id', id)

    return new NextResponse(null, { status: 204, headers: CORS_HEADERS })
  } catch {
    return new NextResponse(null, { status: 204, headers: CORS_HEADERS })
  }
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS })
}
