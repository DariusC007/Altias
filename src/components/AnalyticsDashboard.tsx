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
  { label: '7d', value: '7d' },
  { label: '30d', value: '30d' },
  { label: '12m', value: '12m' },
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

// Custom chart tooltip
function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-card border border-border/40 rounded-xl shadow-card px-4 py-3 text-sm">
      <p className="text-muted-foreground font-medium mb-2 text-xs uppercase tracking-wide">{label}</p>
      {payload.map((entry: any) => (
        <div key={entry.name} className="flex items-center gap-2 mb-1 last:mb-0">
          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: entry.color }} />
          <span className="text-muted-foreground text-xs">{entry.name}</span>
          <span className="font-mono font-bold text-foreground ml-auto pl-4">{entry.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  )
}

function StatRow({ name, count, max, color = 'bg-primary' }: { name: string; count: number; max: number; color?: string }) {
  const pct = max > 0 ? (count / max) * 100 : 0
  return (
    <div className="group flex items-center gap-3 py-2.5 px-3 -mx-3 rounded-xl hover:bg-accent/50 transition-colors">
      <p className="text-sm font-medium truncate flex-1 text-foreground">{name}</p>
      <div className="flex items-center gap-2.5 shrink-0">
        <div className="h-1 w-20 bg-input rounded-full overflow-hidden">
          <div
            className={`h-full ${color} rounded-full transition-all duration-700`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="font-mono text-xs font-bold text-foreground tabular-nums w-8 text-right">{count.toLocaleString()}</span>
      </div>
    </div>
  )
}

function DataCard({ title, children, className = '' }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-card border border-border/20 rounded-2xl shadow-card overflow-hidden ${className}`}>
      <div className="px-6 pt-6 pb-5 border-b border-border/10">
        <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">{title}</h3>
      </div>
      <div className="px-6 py-5">{children}</div>
    </div>
  )
}

function CampaignsView({ utm }: { utm: any }) {
  const { hasData, sources, mediums, campaigns, topRows } = utm

  if (!hasData) {
    return (
      <div className="bg-card border border-border/20 rounded-2xl shadow-card p-16 flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgb(245,158,11)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
        </div>
        <div className="text-center">
          <p className="font-semibold text-sm mb-1">No campaign data yet</p>
          <p className="text-muted-foreground text-xs max-w-xs leading-relaxed">
            Add UTM parameters to your links to track campaigns.
          </p>
          <code className="mt-2 inline-block bg-input px-3 py-2 rounded-lg text-xs font-mono">
            {'?utm_source=twitter&utm_medium=social'}
          </code>
        </div>
      </div>
    )
  }

  const TableBlock = ({ title, rows, color }: { title: string; rows: { name: string; count: number }[]; color: string }) => {
    const max = rows[0]?.count ?? 1
    return (
      <DataCard title={title}>
        <div className="space-y-0.5">
          {rows.map(row => (
            <StatRow key={row.name} name={row.name} count={row.count} max={max} color={color} />
          ))}
        </div>
      </DataCard>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <TableBlock title="Sources" rows={sources} color="bg-primary" />
        <TableBlock title="Mediums" rows={mediums} color="bg-amber-500" />
        <TableBlock title="Campaigns" rows={campaigns} color="bg-emerald-500" />
      </div>
      <DataCard title="All Campaigns">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left pb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">Source</th>
                <th className="text-left pb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">Medium</th>
                <th className="text-left pb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">Campaign</th>
                <th className="text-right pb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">Visits</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/10">
              {topRows.map((row: any, i: number) => (
                <tr key={i} className="group hover:bg-accent/40 transition-colors">
                  <td className="py-3 font-medium">{row.source}</td>
                  <td className="py-3 text-muted-foreground">{row.medium}</td>
                  <td className="py-3 text-muted-foreground">{row.campaign}</td>
                  <td className="py-3 font-mono font-bold text-right tabular-nums">{row.visits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DataCard>
    </div>
  )
}

function EventsView({ events }: { events: { total: number; breakdown: any[] } }) {
  const breakdown = events.breakdown || []
  const maxCount = breakdown[0]?.count ?? 1

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Events', value: events.total },
          { label: 'Event Types', value: breakdown.length },
          { label: 'Top Event', value: breakdown[0]?.name ?? '—', mono: false },
        ].map(m => (
          <div key={m.label} className="relative overflow-hidden bg-card border border-border/20 rounded-2xl shadow-card p-6">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary/60 via-primary to-primary/20" />
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">{m.label}</p>
            <p className={`text-3xl font-bold tracking-tight truncate ${m.mono !== false ? 'font-mono tabular-nums' : ''}`}>{m.value}</p>
          </div>
        ))}
      </div>

      {breakdown.length === 0 ? (
        <div className="bg-card border border-border/20 rounded-2xl shadow-card p-16 flex flex-col items-center justify-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="rgb(77,68,227)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <div className="text-center">
            <p className="font-semibold text-sm mb-1">No events tracked yet</p>
            <p className="text-muted-foreground text-xs max-w-xs leading-relaxed">
              Fire your first event using <code className="bg-input px-1.5 py-0.5 rounded text-xs font-mono">altias('event', 'name')</code>
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DataCard title="Event Distribution">
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={breakdown.slice(0, 8)} layout="vertical" margin={{ top: 0, right: 8, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(0,0,0,0.04)" />
                  <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} />
                  <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 11 }} width={88} />
                  <Tooltip content={<ChartTooltip />} />
                  <Bar dataKey="count" name="Events" radius={[0, 6, 6, 0]}>
                    {breakdown.slice(0, 8).map((_: any, i: number) => (
                      <Cell key={i} fill={EVENT_COLORS[i % EVENT_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </DataCard>

          <DataCard title="Event Breakdown">
            <div className="space-y-1">
              <div className="grid grid-cols-[1fr_56px_72px_72px] gap-2 pb-3 mb-1 border-b border-border/20 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                <span>Event</span>
                <span className="text-right">Count</span>
                <span className="text-right">Unique</span>
                <span className="text-right">Last</span>
              </div>
              {breakdown.map((ev: any, i: number) => (
                <div key={ev.name} className="grid grid-cols-[1fr_56px_72px_72px] gap-2 py-2.5 border-b border-border/10 last:border-0 items-center">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: EVENT_COLORS[i % EVENT_COLORS.length] }} />
                    <p className="text-sm font-semibold truncate">{ev.name}</p>
                  </div>
                  <span className="font-mono text-sm font-bold text-right tabular-nums">{ev.count}</span>
                  <span className="font-mono text-xs text-muted-foreground text-right tabular-nums">{ev.unique_sessions}</span>
                  <span className="text-xs text-muted-foreground text-right whitespace-nowrap">{formatTimeAgo(ev.last_seen)}</span>
                </div>
              ))}
            </div>
          </DataCard>
        </div>
      )}
    </div>
  )
}

export default function AnalyticsDashboard({ site, stats, dashboardPath }: { site: any; stats: any; dashboardPath?: string }) {
  const [mounted, setMounted] = useState(false)
  const [activeTab, setActiveTab] = useState<'overview' | 'campaigns' | 'events'>('overview')
  const [secondsAgo, setSecondsAgo] = useState(0)
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
    const refresh = setInterval(() => { router.refresh(); setSecondsAgo(0) }, REFRESH_INTERVAL)
    const ticker = setInterval(() => setSecondsAgo(s => s + 1), 1000)
    return () => { clearInterval(refresh); clearInterval(ticker) }
  }, [router])

  if (!mounted) return <div className="p-8 text-muted-foreground text-sm">Loading…</div>

  const currentRange = stats.range || '7d'
  const hasTraffic = (stats.chartData || []).some((d: any) => d.views > 0)

  const metrics = [
    { label: 'Page Views', value: (stats.pageviews ?? 0).toLocaleString() },
    { label: 'Unique Visitors', value: (stats.visitors ?? 0).toLocaleString() },
    { label: 'Bounce Rate', value: `${stats.bounceRate ?? 0}%` },
    { label: 'Avg. Time on Page', value: formatDuration(stats.avgDuration ?? 0) },
  ]

  const accentColors = [
    'from-primary/70 via-primary to-violet-400/60',
    'from-emerald-500/70 via-emerald-400 to-teal-400/60',
    'from-amber-500/70 via-amber-400 to-orange-400/60',
    'from-sky-500/70 via-sky-400 to-cyan-400/60',
  ]

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      {/* ── Header ── */}
      <div className="mb-10 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div>
          <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors mb-3 group">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:-translate-x-0.5">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            All Websites
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight">{site.name}</h1>
            <span className="text-xs font-mono px-2.5 py-1 bg-input rounded-lg border border-border/40 text-muted-foreground">
              {site.domain}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-500/8 px-2.5 py-1 rounded-lg border border-emerald-500/15">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {secondsAgo < 5 ? 'Live' : `${secondsAgo}s ago`}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Range pills */}
          <div className="flex items-center gap-1 bg-input/60 border border-border/30 rounded-xl p-1">
            {RANGES.map(r => (
              <button
                key={r.value}
                onClick={() => router.push(`${dashboardPath ?? `/dashboard/${site.id}`}?range=${r.value}`)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  currentRange === r.value
                    ? 'bg-card text-foreground shadow-sm border border-border/20'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
          <Link
            href={`${dashboardPath ?? `/dashboard/${site.id}`}/realtime`}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-card border border-border/30 rounded-xl text-xs font-bold hover:bg-accent transition-all"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            Realtime
          </Link>
          <Link
            href={`/settings/${site.id}`}
            className="px-3 py-2 bg-card border border-border/30 rounded-xl text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-accent transition-all"
          >
            Settings
          </Link>
        </div>
      </div>

      {/* ── Metric Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metrics.map((m, i) => (
          <div
            key={m.label}
            className="relative overflow-hidden bg-card border border-border/20 rounded-2xl shadow-card p-5 group hover:shadow-card-hover transition-shadow duration-200"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${accentColors[i]}`} />
            <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-3">{m.label}</p>
            <p className="font-mono text-3xl font-bold tracking-tight tabular-nums text-foreground stat-number">{m.value}</p>
          </div>
        ))}
      </div>

      {/* ── Tab Navigation ── */}
      <div className="flex items-center gap-0 border-b border-border/30 mb-8">
        {(['overview', 'campaigns', 'events'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative px-4 py-3 text-sm font-semibold capitalize transition-all ${
              activeTab === tab
                ? 'text-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab}
            {tab === 'events' && stats.events?.total > 0 && (
              <span className="ml-2 px-1.5 py-0.5 rounded-full text-[10px] bg-primary/10 text-primary font-bold">
                {stats.events.total}
              </span>
            )}
            {activeTab === tab && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-t-full" />
            )}
          </button>
        ))}
      </div>

      {/* ── Tab Content ── */}
      {activeTab === 'events' ? (
        <EventsView events={stats.events} />
      ) : activeTab === 'campaigns' ? (
        <CampaignsView utm={stats.utm} />
      ) : (
        <>
          {/* Traffic Chart */}
          <div className="bg-card border border-border/20 rounded-2xl shadow-card mb-6 overflow-hidden">
            <div className="px-6 pt-6 pb-5 border-b border-border/10 flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Traffic Trend</h3>
              <div className="flex items-center gap-4 text-xs font-semibold text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  Views
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Visitors
                </span>
              </div>
            </div>
            <div className="px-6 py-6">
              {!hasTraffic ? (
                <div className="h-[320px] flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-muted-foreground text-sm font-medium">No traffic data for this period</p>
                    <p className="text-muted-foreground text-xs mt-1">Data appears within seconds of a visit</p>
                  </div>
                </div>
              ) : (
                <div className="h-[320px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={stats.chartData} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
                      <defs>
                        <linearGradient id="gradPv" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="rgb(77, 68, 227)" stopOpacity={0.12} />
                          <stop offset="100%" stopColor="rgb(77, 68, 227)" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="gradVis" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="rgb(16, 185, 129)" stopOpacity={0.1} />
                          <stop offset="100%" stopColor="rgb(16, 185, 129)" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                      <XAxis dataKey="date" interval={currentRange === '1d' ? 3 : 'preserveStartEnd'} axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11, fontFamily: 'var(--font-sans)' }} dy={8} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11, fontFamily: 'var(--font-sans)' }} />
                      <Tooltip content={<ChartTooltip />} />
                      <Area type="monotone" dataKey="views" name="Pageviews" stroke="rgb(77, 68, 227)" strokeWidth={2.5} fillOpacity={1} fill="url(#gradPv)" dot={false} activeDot={{ r: 4, fill: 'rgb(77,68,227)', strokeWidth: 2, stroke: '#fff' }} />
                      <Area type="monotone" dataKey="visitors" name="Visitors" stroke="rgb(16, 185, 129)" strokeWidth={2.5} fillOpacity={1} fill="url(#gradVis)" dot={false} activeDot={{ r: 4, fill: 'rgb(16,185,129)', strokeWidth: 2, stroke: '#fff' }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </div>

          {/* Stats Tables */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Top Pages */}
            <DataCard title="Top Pages">
              {(stats.topPages || []).length === 0 ? (
                <p className="text-muted-foreground text-sm py-6 text-center">No page data yet.</p>
              ) : (
                <div className="space-y-0.5">
                  {stats.topPages.map((page: any) => (
                    <StatRow key={page.url} name={page.url} count={page.count} max={stats.topPages[0].count} />
                  ))}
                </div>
              )}
            </DataCard>

            {/* Traffic Sources */}
            <DataCard title="Traffic Sources">
              {(stats.sources || []).length === 0 ? (
                <p className="text-muted-foreground text-sm py-6 text-center">No source data yet.</p>
              ) : (
                <div className="space-y-0.5">
                  {stats.sources.map((s: any) => (
                    <StatRow key={s.referrer ?? 'direct'} name={s.referrer || 'Direct / None'} count={s.count} max={stats.sources[0].count} color="bg-emerald-500" />
                  ))}
                </div>
              )}
            </DataCard>

            {/* Top Countries */}
            <DataCard title="Top Countries">
              {(stats.topCountries || []).length === 0 ? (
                <p className="text-muted-foreground text-sm py-6 text-center">No country data yet.</p>
              ) : (
                <div className="space-y-0.5">
                  {stats.topCountries.map((c: any) => (
                    <StatRow key={c.country} name={c.country} count={c.count} max={stats.topCountries[0].count} color="bg-amber-500" />
                  ))}
                </div>
              )}
            </DataCard>
          </div>

          {/* Device Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Browsers',
                rows: stats.devices?.browsers ?? [],
                key: 'browser',
                color: 'bg-primary',
              },
              {
                title: 'Operating Systems',
                rows: stats.devices?.os ?? [],
                key: 'os',
                color: 'bg-sky-500',
              },
              {
                title: 'Devices',
                rows: stats.devices?.devices ?? [],
                key: 'device_type',
                colorMap: { Desktop: 'bg-primary', Mobile: 'bg-emerald-500', Tablet: 'bg-amber-500' } as Record<string, string>,
              },
            ].map(({ title, rows, key, color, colorMap }) => {
              const total = rows.reduce((s: number, r: any) => s + r.count, 0)
              return (
                <DataCard key={title} title={title}>
                  {rows.length === 0 ? (
                    <p className="text-muted-foreground text-sm py-6 text-center">No data yet.</p>
                  ) : (
                    <div className="space-y-0.5">
                      {rows.map((r: any) => {
                        const label = r[key] ?? r.browser ?? r.os ?? r.device_type ?? '—'
                        const c = colorMap ? (colorMap[label] ?? 'bg-primary') : color!
                        return <StatRow key={label} name={label} count={r.count} max={total} color={c} />
                      })}
                    </div>
                  )}
                </DataCard>
              )
            })}
          </div>
        </>
      )}
    </main>
  )
}
