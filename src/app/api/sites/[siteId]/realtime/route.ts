import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(
  _req: Request,
  { params }: { params: { siteId: string } }
) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Verify ownership
  const { data: site } = await supabase
    .from('sites')
    .select('id')
    .eq('id', params.siteId)
    .eq('user_id', user.id)
    .single()

  if (!site) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString()

  const { data: views } = await supabase
    .from('pageviews')
    .select('url, session_hash, timestamp, country, referrer')
    .eq('site_id', params.siteId)
    .gte('timestamp', fiveMinutesAgo)
    .order('timestamp', { ascending: false })

  const rows = views ?? []

  // Active visitors = distinct session_hashes
  const activeVisitors = new Set(rows.map(v => v.session_hash)).size

  // Live pages grouped by URL
  const pageMap = new Map<string, number>()
  for (const row of rows) {
    const url = row.url ?? '/'
    pageMap.set(url, (pageMap.get(url) ?? 0) + 1)
  }
  const livePages = Array.from(pageMap.entries())
    .map(([url, count]) => ({ url, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10)

  // Recent activity feed
  const recentActivity = rows.slice(0, 20).map(v => ({
    url: v.url,
    country: v.country,
    referrer: v.referrer,
    timestamp: v.timestamp,
  }))

  return NextResponse.json({ activeVisitors, livePages, recentActivity })
}
