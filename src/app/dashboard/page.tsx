import { createClient } from '@/lib/supabase/server'
import OverviewDashboard from '@/components/OverviewDashboard'

function getDateFrom(days: number): string {
  const d = new Date()
  d.setDate(d.getDate() - days)
  return d.toISOString()
}

function buildChartSkeleton(): Map<string, { views: number; visitors: number }> {
  const map = new Map<string, { views: number; visitors: number }>()
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    map.set(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), { views: 0, visitors: 0 })
  }
  return map
}

export default async function OverviewPage() {
  const supabase = createClient()

  const [{ data: { user } }, { data: sites }] = await Promise.all([
    supabase.auth.getUser(),
    supabase.from('sites').select('*').order('created_at', { ascending: false }),
  ])

  const from7  = getDateFrom(7)
  const from14 = getDateFrom(14)

  let totalViews = 0
  let totalVisitors = 0
  const currentStats: Record<string, { pageviews: number; visitors: number }> = {}
  const prevStats:    Record<string, { pageviews: number; visitors: number }> = {}
  let chartData: { date: string; views: number; visitors: number }[] = []

  if (user && sites && sites.length > 0) {
    const [
      { data: agg },
      { data: current },
      { data: twoWeeks },
      { data: chart },
    ] = await Promise.all([
      supabase.rpc('get_dashboard_stats',      { p_user_id: user.id, p_from: from7 }),
      supabase.rpc('get_dashboard_site_stats', { p_user_id: user.id, p_from: from7 }),
      supabase.rpc('get_dashboard_site_stats', { p_user_id: user.id, p_from: from14 }),
      supabase.rpc('get_overview_chart_data',  { p_user_id: user.id, p_from: from7, p_bucket: 'day' }),
    ])

    totalViews    = (agg as any)?.total_views     ?? 0
    totalVisitors = (agg as any)?.unique_visitors ?? 0

    ;((current as any[]) ?? []).forEach((row: any) => {
      currentStats[row.site_id] = { pageviews: row.pageviews, visitors: row.visitors }
    })

    // previous week = 2-week total minus current week
    ;((twoWeeks as any[]) ?? []).forEach((row: any) => {
      const cur = currentStats[row.site_id] ?? { pageviews: 0, visitors: 0 }
      prevStats[row.site_id] = {
        pageviews: Math.max(0, (row.pageviews ?? 0) - cur.pageviews),
        visitors:  Math.max(0, (row.visitors  ?? 0) - cur.visitors),
      }
    })

    // Fill chart skeleton
    const skeleton = buildChartSkeleton()
    ;((chart as any[]) ?? []).forEach((row: any) => {
      const key = new Date(row.bucket).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      if (skeleton.has(key)) skeleton.set(key, { views: row.views, visitors: row.visitors })
    })
    chartData = Array.from(skeleton.entries()).map(([date, v]) => ({ date, ...v }))
  }

  // Build site performance list
  const sitePerformance = (sites ?? []).map(site => {
    const cur  = currentStats[site.id] ?? { pageviews: 0, visitors: 0 }
    const prev = prevStats[site.id]    ?? { pageviews: 0, visitors: 0 }
    const change = prev.pageviews > 0
      ? Math.round(((cur.pageviews - prev.pageviews) / prev.pageviews) * 100)
      : cur.pageviews > 0 ? 100 : 0
    return { ...site, ...cur, change }
  }).sort((a, b) => b.pageviews - a.pageviews)

  return (
    <OverviewDashboard
      user={user}
      sites={sites ?? []}
      totalViews={totalViews}
      totalVisitors={totalVisitors}
      chartData={chartData}
      sitePerformance={sitePerformance}
    />
  )
}
