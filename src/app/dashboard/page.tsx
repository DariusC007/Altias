import { createClient } from '@/lib/supabase/server'
import DashboardClient from '@/components/DashboardClient'

function getDateFrom(range: string): string {
  const now = new Date()
  switch (range) {
    case '1d': { const d = new Date(now); d.setHours(0, 0, 0, 0); return d.toISOString() }
    case '30d': { const d = new Date(now); d.setDate(d.getDate() - 30); return d.toISOString() }
    case '12m': { const d = new Date(now); d.setFullYear(d.getFullYear() - 1); return d.toISOString() }
    default: { const d = new Date(now); d.setDate(d.getDate() - 7); return d.toISOString() }
  }
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: { range?: string }
}) {
  const supabase = createClient()
  const range = searchParams.range || '7d'
  const from = getDateFrom(range)

  const [{ data: { user } }, { data: sites }] = await Promise.all([
    supabase.auth.getUser(),
    supabase.from('sites').select('*').order('created_at', { ascending: false }),
  ])

  const monthStart = new Date()
  monthStart.setDate(1)
  monthStart.setHours(0, 0, 0, 0)
  const sitesThisMonth = sites?.filter(
    s => s.created_at && new Date(s.created_at) >= monthStart
  ).length ?? 0

  let totalPageviews = 0
  let totalUniqueVisitors = 0
  const siteStats: Record<string, { pageviews: number; visitors: number }> = {}

  if (user && sites && sites.length > 0) {
    const [{ data: agg }, { data: perSite }] = await Promise.all([
      supabase.rpc('get_dashboard_stats',      { p_user_id: user.id, p_from: from }),
      supabase.rpc('get_dashboard_site_stats', { p_user_id: user.id, p_from: from }),
    ])

    totalPageviews    = (agg as any)?.total_views      ?? 0
    totalUniqueVisitors = (agg as any)?.unique_visitors ?? 0

    ;((perSite as any[]) ?? []).forEach((row: any) => {
      siteStats[row.site_id] = { pageviews: row.pageviews, visitors: row.visitors }
    })
  }

  return (
    <DashboardClient
      sites={sites}
      user={user}
      range={range}
      totalPageviews={totalPageviews}
      totalUniqueVisitors={totalUniqueVisitors}
      siteStats={siteStats}
      sitesThisMonth={sitesThisMonth}
    />
  )
}
