import { createServiceClient } from '@/lib/supabase/service'
import PublicDashboard from '@/components/PublicDashboard'
import { notFound } from 'next/navigation'

function getDateFrom(range: string): string {
  const now = new Date()
  switch (range) {
    case '1d': { const d = new Date(now); d.setHours(0, 0, 0, 0); return d.toISOString() }
    case '30d': { const d = new Date(now); d.setDate(d.getDate() - 30); return d.toISOString() }
    case '12m': { const d = new Date(now); d.setFullYear(d.getFullYear() - 1); return d.toISOString() }
    default: { const d = new Date(now); d.setDate(d.getDate() - 7); return d.toISOString() }
  }
}

function buildChartSkeleton(range: string): Map<string, { views: number; visitors: number }> {
  const map = new Map<string, { views: number; visitors: number }>()
  const isYearly = range === '12m'
  if (isYearly) {
    for (let i = 11; i >= 0; i--) {
      const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - i)
      map.set(d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }), { views: 0, visitors: 0 })
    }
  } else {
    const days = range === '1d' ? 1 : range === '30d' ? 30 : 7
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i)
      map.set(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), { views: 0, visitors: 0 })
    }
  }
  return map
}

export default async function SharePage({
  params,
  searchParams,
}: {
  params: { token: string }
  searchParams: Promise<{ range?: string }>
}) {
  const db = createServiceClient()
  const { range: rangeParam } = await searchParams
  const range = rangeParam || '7d'
  const isYearly = range === '12m'
  const from = getDateFrom(range)

  // Fetch site by share_token — service client bypasses RLS
  const { data: site } = await db
    .from('sites')
    .select('id, name, domain')
    .eq('share_token', params.token)
    .eq('is_public', true)
    .single()

  if (!site) notFound()

  const [{ data: statsRaw }, { data: chartRaw }, { data: deviceRaw }] = await Promise.all([
    db.rpc('get_site_stats', { p_site_id: site.id, p_from: from }),
    db.rpc('get_site_chart_data', {
      p_site_id: site.id,
      p_from: from,
      p_bucket: isYearly ? 'month' : 'day',
    }),
    db.rpc('get_site_device_stats', { p_site_id: site.id, p_from: from }),
  ])

  const s = (statsRaw as any) ?? {}
  const dv = (deviceRaw as any) ?? {}

  const chartMap = buildChartSkeleton(range)
  ;((chartRaw as any[]) ?? []).forEach((row: any) => {
    const d = new Date(row.bucket)
    const key = isYearly
      ? d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' })
      : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    if (chartMap.has(key)) chartMap.set(key, { views: row.views, visitors: row.visitors })
  })

  const stats = {
    pageviews:    s.total_views          ?? 0,
    visitors:     s.unique_visitors      ?? 0,
    bounceRate:   s.bounce_rate          ?? 0,
    avgDuration:  s.avg_duration_seconds ?? 0,
    chartData:    Array.from(chartMap.entries()).map(([date, v]) => ({ date, ...v })),
    topPages:     s.top_pages       ?? [],
    sources:      s.top_referrers   ?? [],
    topCountries: s.top_countries   ?? [],
    devices: {
      browsers: dv.browsers     ?? [],
      os:       dv.os_breakdown ?? [],
      devices:  dv.devices      ?? [],
    },
    range,
  }

  return <PublicDashboard site={site} stats={stats} token={params.token} />
}
