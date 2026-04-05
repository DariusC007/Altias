'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell,
} from 'recharts'
import Link from 'next/link'

const RANGES = [
  { label: 'Today', value: '1d' },
  { label: '7 days', value: '7d' },
  { label: '30 days', value: '30d' },
  { label: '12 months', value: '12m' },
]

const REFRESH_INTERVAL = 30_000

const EVENT_COLORS = [
  'rgb(77, 68, 227)',
  'rgb(16, 185, 129)',
  'rgb(245, 158, 11)',
  'rgb(239, 68, 68)',
  'rgb(139, 92, 246)',
  'rgb(236, 72, 153)',
  'rgb(14, 165, 233)',
  'rgb(34, 197, 94)',
]

function formatDuration(seconds: number): string {
  if (!seconds || seconds < 1) return '—'
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  if (m === 0) return `${s}s`
  return `${m}m ${s}s`
}

function formatTimeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const minutes = Math.floor(diff / 60_000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}

function StatTable({ title, rows, color }: { title: string; rows: { name: string; count: number }[]; color: string }) {
  const max = rows.length > 0 ? rows[0].count : 1
  return (
    <div className="bg-card p-8 rounded-3xl border border-border/30 shadow-sm">
      <h3 className="text-xl font-bold mb-6">{title}</h3>
      <div className="space-y-4">
        {rows.length === 0 ? (
          <p className="text-muted-foreground text-sm py-10 text-center">No data yet.</p>
        ) : (
          rows.map((row) => (
            <div key={row.name} className="flex items-center justify-between">
              <p className="text-sm font-medium truncate flex-1 mr-4">{row.name}</p>
              <div className="flex items-center gap-3 shrink-0">
                <div className="h-1.5 w-16 bg-input rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${color}`} style={{ width: `${(row.count / max) * 100}%` }} />
                </div>
                <span className="text-sm font-bold w-8 text-right">{row.count}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

function CampaignsView({ utm }: { utm: any }) {
  const { hasData, sources, mediums, campaigns, topRows } = utm

  if (!hasData) {
    return (
      <div className="bg-card rounded-3xl border border-border/30 shadow-sm p-16 flex flex-col items-center justify-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgb(245,158,11)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
        </div>
        <div className="text-center">
          <p className="font-semibold text-base mb-1">No campaign data yet</p>
          <p className="text-muted-foreground text-sm max-w-sm">
            Add UTM parameters to your links to track campaigns. Example:
          </p>
          <code className="mt-2 inline-block bg-input px-3 py-2 rounded-xl text-xs font-mono text-left">
            {'?utm_source=twitter&utm_medium=social&utm_campaign=launch'}
          </code>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Top 3 breakdown tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <StatTable title="Sources" rows={sources} color="bg-primary" />
        <StatTable title="Mediums" rows={mediums} color="bg-amber-500" />
        <StatTable title="Campaigns" rows={campaigns} color="bg-emerald-500" />
      </div>

      {/* Full campaign table */}
      <div className="bg-card p-8 rounded-3xl border border-border/30 shadow-sm">
        <h3 className="text-xl font-bold mb-6">All Campaigns</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/30">
                <th className="text-left pb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Source</th>
                <th className="text-left pb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Medium</th>
                <th className="text-left pb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Campaign</th>
                <th className="text-right pb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Visits</th>
              </tr>
            </thead>
            <tbody>
              {topRows.map((row: any, i: number) => (
                <tr key={i} className="border-b border-border/10 last:border-0">
                  <td className="py-3 font-medium">{row.source}</td>
                  <td className="py-3 text-muted-foreground">{row.medium}</td>
                  <td className="py-3 text-muted-foreground">{row.campaign}</td>
                  <td className="py-3 font-bold text-right">{row.visits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function EventsView({ events }: { events: { total: number; breakdown: any[] } }) {
  const breakdown = events.breakdown || []
  const maxCount = breakdown.length > 0 ? breakdown[0].count : 1

  return (
    <div className="space-y-8">
      {/* Total Events metric card */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-card p-6 rounded-3xl border border-border/30 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
          <p className="text-sm font-medium text-muted-foreground mb-1">Total Events</p>
          <h3 className="text-3xl font-bold tracking-tight">{events.total}</h3>
        </div>
        <div className="bg-card p-6 rounded-3xl border border-border/30 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
          <p className="text-sm font-medium text-muted-foreground mb-1">Unique Event Types</p>
          <h3 className="text-3xl font-bold tracking-tight">{breakdown.length}</h3>
        </div>
        <div className="bg-card p-6 rounded-3xl border border-border/30 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
          <p className="text-sm font-medium text-muted-foreground mb-1">Top Event</p>
          <h3 className="text-3xl font-bold tracking-tight truncate">
            {breakdown.length > 0 ? breakdown[0].name : '—'}
          </h3>
        </div>
      </div>

      {breakdown.length === 0 ? (
        <div className="bg-card rounded-3xl border border-border/30 shadow-sm p-16 flex flex-col items-center justify-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgb(77,68,227)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <div className="text-center">
            <p className="font-semibold text-base mb-1">No events tracked yet</p>
            <p className="text-muted-foreground text-sm max-w-sm">
              Fire your first event using <code className="bg-input px-1.5 py-0.5 rounded text-xs font-mono">altias('event', 'name')</code> in your site's JavaScript.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Bar chart */}
          <div className="bg-card p-8 rounded-3xl border border-border/30 shadow-sm">
            <h3 className="text-xl font-bold mb-6">Event Distribution</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={breakdown.slice(0, 8)}
                  layout="vertical"
                  margin={{ top: 0, right: 16, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                  <XAxis
                    type="number"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#9CA3AF', fontSize: 12 }}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#6B7280', fontSize: 12 }}
                    width={90}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '16px',
                      border: 'none',
                      boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                      padding: '12px',
                    }}
                    formatter={(value: any) => [value, 'Events']}
                  />
                  <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                    {breakdown.slice(0, 8).map((_: any, i: number) => (
                      <Cell key={i} fill={EVENT_COLORS[i % EVENT_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Breakdown table */}
          <div className="bg-card p-8 rounded-3xl border border-border/30 shadow-sm">
            <h3 className="text-xl font-bold mb-6">Event Breakdown</h3>
            <div className="space-y-1">
              <div className="grid grid-cols-[1fr_60px_80px_80px] gap-2 pb-3 border-b border-border/30 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <span>Event</span>
                <span className="text-right">Count</span>
                <span className="text-right">Uniques</span>
                <span className="text-right">Last seen</span>
              </div>
              {breakdown.map((ev: any, i: number) => (
                <div
                  key={ev.name}
                  className="grid grid-cols-[1fr_60px_80px_80px] gap-2 py-3 border-b border-border/10 last:border-0 items-center"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: EVENT_COLORS[i % EVENT_COLORS.length] }}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate">{ev.name}</p>
                      <div className="h-1 w-full bg-input rounded-full overflow-hidden mt-1">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${(ev.count / maxCount) * 100}%`,
                            backgroundColor: EVENT_COLORS[i % EVENT_COLORS.length],
                          }}
                        />
                      </div>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-right">{ev.count}</span>
                  <span className="text-sm text-muted-foreground text-right">{ev.unique_sessions}</span>
                  <span className="text-xs text-muted-foreground text-right whitespace-nowrap">
                    {formatTimeAgo(ev.last_seen)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function AnalyticsDashboard({ site, stats }: { site: any; stats: any }) {
  const [mounted, setMounted] = useState(false)
  const [activeTab, setActiveTab] = useState<'overview' | 'campaigns' | 'events'>('overview')
  const [lastUpdated, setLastUpdated] = useState(new Date())
  const [secondsAgo, setSecondsAgo] = useState(0)
  const router = useRouter()

  useEffect(() => {
    setMounted(true)

    const refresh = setInterval(() => {
      router.refresh()
      setLastUpdated(new Date())
      setSecondsAgo(0)
    }, REFRESH_INTERVAL)

    const ticker = setInterval(() => {
      setSecondsAgo(s => s + 1)
    }, 1000)

    return () => {
      clearInterval(refresh)
      clearInterval(ticker)
    }
  }, [router])

  if (!mounted) return <div className="p-8">Loading dashboard analytics...</div>

  const currentRange = stats.range || '7d'
  const hasTraffic = (stats.chartData || []).some((d: any) => d.views > 0)

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <Link href="/dashboard" className="text-sm text-primary hover:underline font-medium">
            ← All Websites
          </Link>
          <div className="flex items-center gap-3 mt-2">
            <h1 className="text-3xl font-bold tracking-tight">{site.name}</h1>
            <span className="text-xs font-mono px-2 py-1 bg-input rounded border border-border/50 text-muted-foreground">
              {site.domain}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-green-600 dark:text-green-400">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              {secondsAgo < 5 ? 'Just updated' : `${secondsAgo}s ago`}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {RANGES.map(r => (
            <button
              key={r.value}
              onClick={() => router.push(`/dashboard/${site.id}?range=${r.value}`)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                currentRange === r.value
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'bg-card border border-border/50 hover:bg-accent'
              }`}
            >
              {r.label}
            </button>
          ))}
          <Link
            href={`/dashboard/${site.id}/realtime`}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-card border border-border/50 rounded-xl text-sm font-medium hover:bg-accent transition-all"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            Realtime
          </Link>
          <Link
            href={`/settings/${site.id}`}
            className="px-4 py-2 bg-card border border-border/50 rounded-xl text-sm font-medium hover:bg-accent transition-all"
          >
            Config
          </Link>
        </div>
      </div>

      {/* Tab switcher */}
      <div className="flex gap-1 p-1 bg-input rounded-2xl w-fit mb-8">
        {(['overview', 'campaigns', 'events'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-xl text-sm font-semibold capitalize transition-all ${
              activeTab === tab
                ? 'bg-card shadow-sm text-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab}
            {tab === 'events' && stats.events?.total > 0 && (
              <span className="ml-2 px-1.5 py-0.5 rounded-full text-xs bg-primary/10 text-primary font-bold">
                {stats.events.total}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'events' ? (
        <EventsView events={stats.events} />
      ) : activeTab === 'campaigns' ? (
        <CampaignsView utm={stats.utm} />
      ) : (
        <>
          {/* Metric cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
            {[
              { label: 'Total Pageviews', value: stats.pageviews ?? 0 },
              { label: 'Unique Visitors', value: stats.visitors ?? 0 },
              { label: 'Bounce Rate', value: `${stats.bounceRate ?? 0}%` },
              { label: 'Avg. Time on Page', value: formatDuration(stats.avgDuration ?? 0) },
            ].map(metric => (
              <div
                key={metric.label}
                className="bg-card p-6 rounded-3xl border border-border/30 shadow-[0_8px_30px_rgb(0,0,0,0.02)]"
              >
                <p className="text-sm font-medium text-muted-foreground mb-1">{metric.label}</p>
                <h3 className="text-3xl font-bold tracking-tight">{metric.value}</h3>
              </div>
            ))}
          </div>

          {/* Traffic chart */}
          <div className="bg-card p-8 rounded-3xl border border-border/30 shadow-sm mb-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold">Traffic Trend</h3>
              <div className="flex gap-4 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <span>Pageviews</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span>Visitors</span>
                </div>
              </div>
            </div>

            {!hasTraffic ? (
              <div className="h-[400px] flex items-center justify-center">
                <p className="text-muted-foreground text-sm">No traffic data for this period.</p>
              </div>
            ) : (
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={stats.chartData}>
                    <defs>
                      <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="rgb(77, 68, 227)" stopOpacity={0.1} />
                        <stop offset="95%" stopColor="rgb(77, 68, 227)" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorVis" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="rgb(16, 185, 129)" stopOpacity={0.1} />
                        <stop offset="95%" stopColor="rgb(16, 185, 129)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                    <XAxis
                      dataKey="date"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#9CA3AF', fontSize: 12 }}
                      dy={10}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#9CA3AF', fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '16px',
                        border: 'none',
                        boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                        padding: '12px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="views"
                      name="Pageviews"
                      stroke="rgb(77, 68, 227)"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorPv)"
                    />
                    <Area
                      type="monotone"
                      dataKey="visitors"
                      name="Visitors"
                      stroke="rgb(16, 185, 129)"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorVis)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Tables */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Top Pages */}
            <div className="bg-card p-8 rounded-3xl border border-border/30 shadow-sm">
              <h3 className="text-xl font-bold mb-6">Top Pages</h3>
              <div className="space-y-4">
                {(stats.topPages || []).length === 0 ? (
                  <p className="text-muted-foreground text-sm py-10 text-center">No page data yet.</p>
                ) : (
                  stats.topPages.map((page: any) => (
                    <div key={page.url} className="flex items-center justify-between">
                      <p className="text-sm font-medium truncate flex-1 mr-4">{page.url}</p>
                      <div className="flex items-center gap-3 shrink-0">
                        <div className="h-1.5 w-16 bg-input rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{ width: `${stats.pageviews > 0 ? (page.count / stats.pageviews) * 100 : 0}%` }}
                          />
                        </div>
                        <span className="text-sm font-bold w-8 text-right">{page.count}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Traffic Sources */}
            <div className="bg-card p-8 rounded-3xl border border-border/30 shadow-sm">
              <h3 className="text-xl font-bold mb-6">Traffic Sources</h3>
              <div className="space-y-4">
                {(stats.sources || []).length === 0 ? (
                  <p className="text-muted-foreground text-sm py-10 text-center">No source data yet.</p>
                ) : (
                  stats.sources.map((source: any) => (
                    <div key={source.referrer ?? 'direct'} className="flex items-center justify-between">
                      <p className="text-sm font-medium truncate flex-1 mr-4">
                        {source.referrer || 'Direct'}
                      </p>
                      <span className="text-sm font-bold">{source.count}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Top Countries */}
            <div className="bg-card p-8 rounded-3xl border border-border/30 shadow-sm">
              <h3 className="text-xl font-bold mb-6">Top Countries</h3>
              <div className="space-y-4">
                {(stats.topCountries || []).length === 0 ? (
                  <p className="text-muted-foreground text-sm py-10 text-center">No country data yet.</p>
                ) : (
                  stats.topCountries.map((c: any) => (
                    <div key={c.country} className="flex items-center justify-between">
                      <p className="text-sm font-medium">{c.country}</p>
                      <span className="text-sm font-bold">{c.count}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Device / Browser / OS breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Browsers */}
            <div className="bg-card p-8 rounded-3xl border border-border/30 shadow-sm">
              <h3 className="text-xl font-bold mb-6">Browsers</h3>
              <div className="space-y-4">
                {(stats.devices?.browsers || []).length === 0 ? (
                  <p className="text-muted-foreground text-sm py-10 text-center">No data yet.</p>
                ) : (
                  (() => {
                    const total = stats.devices.browsers.reduce((s: number, b: any) => s + b.count, 0)
                    return stats.devices.browsers.map((b: any) => (
                      <div key={b.browser} className="flex items-center justify-between">
                        <p className="text-sm font-medium truncate flex-1 mr-4">{b.browser}</p>
                        <div className="flex items-center gap-3 shrink-0">
                          <div className="h-1.5 w-16 bg-input rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full bg-primary"
                              style={{ width: `${total > 0 ? (b.count / total) * 100 : 0}%` }}
                            />
                          </div>
                          <span className="text-sm font-bold w-8 text-right">{b.count}</span>
                        </div>
                      </div>
                    ))
                  })()
                )}
              </div>
            </div>

            {/* Operating Systems */}
            <div className="bg-card p-8 rounded-3xl border border-border/30 shadow-sm">
              <h3 className="text-xl font-bold mb-6">Operating Systems</h3>
              <div className="space-y-4">
                {(stats.devices?.os || []).length === 0 ? (
                  <p className="text-muted-foreground text-sm py-10 text-center">No data yet.</p>
                ) : (
                  (() => {
                    const total = stats.devices.os.reduce((s: number, o: any) => s + o.count, 0)
                    return stats.devices.os.map((o: any) => (
                      <div key={o.os} className="flex items-center justify-between">
                        <p className="text-sm font-medium truncate flex-1 mr-4">{o.os}</p>
                        <div className="flex items-center gap-3 shrink-0">
                          <div className="h-1.5 w-16 bg-input rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full bg-emerald-500"
                              style={{ width: `${total > 0 ? (o.count / total) * 100 : 0}%` }}
                            />
                          </div>
                          <span className="text-sm font-bold w-8 text-right">{o.count}</span>
                        </div>
                      </div>
                    ))
                  })()
                )}
              </div>
            </div>

            {/* Devices */}
            <div className="bg-card p-8 rounded-3xl border border-border/30 shadow-sm">
              <h3 className="text-xl font-bold mb-6">Devices</h3>
              <div className="space-y-4">
                {(stats.devices?.devices || []).length === 0 ? (
                  <p className="text-muted-foreground text-sm py-10 text-center">No data yet.</p>
                ) : (
                  (() => {
                    const total = stats.devices.devices.reduce((s: number, d: any) => s + d.count, 0)
                    const colorMap: Record<string, string> = {
                      Desktop: 'bg-primary',
                      Mobile: 'bg-emerald-500',
                      Tablet: 'bg-amber-500',
                    }
                    return stats.devices.devices.map((d: any) => (
                      <div key={d.device_type} className="flex items-center justify-between">
                        <p className="text-sm font-medium flex-1 mr-4">{d.device_type}</p>
                        <div className="flex items-center gap-3 shrink-0">
                          <div className="h-1.5 w-16 bg-input rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${colorMap[d.device_type] ?? 'bg-primary'}`}
                              style={{ width: `${total > 0 ? (d.count / total) * 100 : 0}%` }}
                            />
                          </div>
                          <span className="text-sm font-bold w-8 text-right">{d.count}</span>
                        </div>
                      </div>
                    ))
                  })()
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </main>
  )
}
