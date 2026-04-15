import { createClient } from '@/lib/supabase/server'
import AnalyticsDashboard from '@/components/AnalyticsDashboard'
import { redirect } from 'next/navigation'

function getDateFrom(range: string): string {
  const now = new Date()
  switch (range) {
    case '1d': {
      const d = new Date(now); d.setHours(0, 0, 0, 0); return d.toISOString()
    }
    case '30d': {
      const d = new Date(now); d.setDate(d.getDate() - 30); return d.toISOString()
    }
    case '12m': {
      const d = new Date(now); d.setFullYear(d.getFullYear() - 1); return d.toISOString()
    }
    default: {
      const d = new Date(now); d.setDate(d.getDate() - 7); return d.toISOString()
    }
  }
}

function buildChartSkeleton(range: string): Map<string, { views: number; visitors: number }> {
  const map = new Map<string, { views: number; visitors: number }>()

  if (range === '1d') {
    for (let h = 0; h < 24; h++) {
      map.set(`${h}:00`, { views: 0, visitors: 0 })
    }
    return map
  }

  if (range === '12m') {
    for (let i = 11; i >= 0; i--) {
      const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - i)
      map.set(d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }), { views: 0, visitors: 0 })
    }
  } else {
    const days = range === '30d' ? 30 : 7
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i)
      map.set(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), { views: 0, visitors: 0 })
    }
  }
  return map
}

export default async function SitePage({
  params,
  searchParams,
}: {
  params: { siteId: string }
  searchParams: Promise<{ range?: string }>
}) {
  const supabase = createClient()
  const { range: rangeParam } = await searchParams
  const range = rangeParam || '7d'
  const isYearly = range === '12m'
  const from = getDateFrom(range)

  const { data: site } = await supabase
    .from('sites')
    .select('*')
    .eq('id', params.siteId)
    .single()

  if (!site) redirect('/dashboard')

  // All RPC calls in parallel
  const [{ data: statsRaw }, { data: chartRaw }, { data: eventsRaw }, { data: deviceRaw }, { data: utmRaw }] = await Promise.all([
    supabase.rpc('get_site_stats', { p_site_id: params.siteId, p_from: from }),
    supabase.rpc('get_site_chart_data', {
      p_site_id: params.siteId,
      p_from: from,
      p_bucket: range === '1d' ? 'hour' : isYearly ? 'month' : 'day',
    }),
    supabase.rpc('get_site_events', { p_site_id: params.siteId, p_from: from }),
    supabase.rpc('get_site_device_stats', { p_site_id: params.siteId, p_from: from }),
    supabase.rpc('get_site_utm_stats', { p_site_id: params.siteId, p_from: from }),
  ])

  const s = (statsRaw as any) ?? {}
  const e = (eventsRaw as any) ?? {}
  const dv = (deviceRaw as any) ?? {}
  const ut = (utmRaw as any) ?? {}

  // Fill chart with zeros then overlay real data
  const chartMap = buildChartSkeleton(range)
  ;((chartRaw as any[]) ?? []).forEach((row: any) => {
    const d = new Date(row.bucket)
    const key = range === '1d'
      ? `${d.getHours()}:00`
      : isYearly
        ? d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' })
        : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    if (chartMap.has(key)) chartMap.set(key, { views: row.views, visitors: row.visitors })
  })

  const stats = {
    pageviews:      s.total_views          ?? 0,
    visitors:       s.unique_visitors      ?? 0,
    bounceRate:     s.bounce_rate          ?? 0,
    avgDuration:    s.avg_duration_seconds ?? 0,
    chartData:      Array.from(chartMap.entries()).map(([date, v]) => ({ date, ...v })),
    topPages:       s.top_pages        ?? [],
    sources:        s.top_referrers    ?? [],
    topCountries:   s.top_countries    ?? [],
    range,
    events: {
      total:     e.total_events     ?? 0,
      breakdown: e.event_breakdown  ?? [],
    },
    devices: {
      browsers: dv.browsers      ?? [],
      os:       dv.os_breakdown  ?? [],
      devices:  dv.devices       ?? [],
    },
    utm: {
      hasData:      ut.has_data         ?? false,
      sources:      ut.sources          ?? [],
      mediums:      ut.mediums          ?? [],
      campaigns:    ut.campaigns        ?? [],
      topRows:      ut.top_campaign_rows ?? [],
    },
  }

  return <AnalyticsDashboard site={site} stats={stats} />
}
