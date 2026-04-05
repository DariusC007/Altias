'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts'

function fmt(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'K'
  return String(n)
}

function greeting(): string {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-card border border-border/40 rounded-xl shadow-card px-4 py-3 text-sm">
      <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wide mb-2">{label}</p>
      {payload.map((e: any) => (
        <div key={e.name} className="flex items-center gap-2 mb-1 last:mb-0">
          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: e.color }} />
          <span className="text-xs text-muted-foreground">{e.name}</span>
          <span className="font-mono font-bold text-foreground ml-auto pl-4">{e.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  )
}

interface SitePerf {
  id: string
  name: string | null
  domain: string | null
  pageviews: number
  visitors: number
  change: number
}

interface Props {
  user: any
  sites: any[]
  totalViews: number
  totalVisitors: number
  chartData: { date: string; views: number; visitors: number }[]
  sitePerformance: SitePerf[]
}

export default function OverviewDashboard({
  user, sites, totalViews, totalVisitors, chartData, sitePerformance,
}: Props) {
  const [mounted, setMounted] = useState(false)
  const [secondsAgo, setSecondsAgo] = useState(0)
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
    const refresh = setInterval(() => { router.refresh(); setSecondsAgo(0) }, 30_000)
    const ticker  = setInterval(() => setSecondsAgo(s => s + 1), 1_000)
    return () => { clearInterval(refresh); clearInterval(ticker) }
  }, [router])

  if (!mounted) return <div className="p-8 text-muted-foreground text-sm">Loading…</div>

  const name = user?.user_metadata?.full_name?.split(' ')[0] ?? user?.email?.split('@')[0] ?? 'there'
  const hasChart = chartData.some(d => d.views > 0)
  const maxViews = Math.max(...sitePerformance.map(s => s.pageviews), 1)
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

  return (
    <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">

      {/* Top bar */}
      <header className="flex items-center justify-between px-8 py-4 border-b border-border/20 bg-card/60 backdrop-blur-sm sticky top-0 z-10">
        <p className="text-xs font-semibold text-muted-foreground">{today}</p>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {secondsAgo < 5 ? 'Live' : `${secondsAgo}s ago`}
          </span>
          <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold select-none">
            {(user?.user_metadata?.full_name?.[0] ?? user?.email?.[0] ?? '?').toUpperCase()}
          </div>
        </div>
      </header>

      <div className="p-8 max-w-7xl w-full mx-auto space-y-8">

        {/* Greeting */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{greeting()}, {name}</h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Here's how your {sites.length} site{sites.length !== 1 ? 's' : ''} performed over the last 7 days.
          </p>
        </div>

        {/* Metric cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: 'Total Pageviews',     value: fmt(totalViews),    accent: 'from-primary/70 via-primary to-violet-400/60' },
            { label: 'Unique Visitors',     value: fmt(totalVisitors), accent: 'from-emerald-500/70 via-emerald-400 to-teal-400/60' },
            { label: 'Active Sites',        value: String(sites.length), accent: 'from-amber-500/70 via-amber-400 to-orange-400/60' },
          ].map(m => (
            <div key={m.label} className="relative overflow-hidden bg-card border border-border/20 rounded-2xl shadow-card p-6">
              <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${m.accent}`} />
              <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground mb-3">{m.label}</p>
              <p className="font-mono text-4xl font-bold tabular-nums tracking-tight">{m.value}</p>
              <p className="text-xs text-muted-foreground mt-1">Last 7 days</p>
            </div>
          ))}
        </div>

        {/* Combined chart */}
        <div className="bg-card border border-border/20 rounded-2xl shadow-card overflow-hidden">
          <div className="px-6 pt-6 pb-5 border-b border-border/10 flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Combined Traffic — All Sites</h2>
            <div className="flex items-center gap-4 text-xs font-semibold text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-primary" />Views</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500" />Visitors</span>
            </div>
          </div>
          <div className="px-6 py-6">
            {!hasChart ? (
              <div className="h-56 flex items-center justify-center">
                <p className="text-muted-foreground text-sm">No traffic data yet. Add sites and paste the tracking snippet to start.</p>
              </div>
            ) : (
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
                    <defs>
                      <linearGradient id="ovPv" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="rgb(77,68,227)" stopOpacity={0.12} />
                        <stop offset="100%" stopColor="rgb(77,68,227)" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="ovVis" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="rgb(16,185,129)" stopOpacity={0.1} />
                        <stop offset="100%" stopColor="rgb(16,185,129)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} dy={8} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 11 }} />
                    <Tooltip content={<ChartTooltip />} />
                    <Area type="monotone" dataKey="views" name="Pageviews" stroke="rgb(77,68,227)" strokeWidth={2.5} fill="url(#ovPv)" dot={false} activeDot={{ r: 4, fill: 'rgb(77,68,227)', strokeWidth: 2, stroke: '#fff' }} />
                    <Area type="monotone" dataKey="visitors" name="Visitors" stroke="rgb(16,185,129)" strokeWidth={2.5} fill="url(#ovVis)" dot={false} activeDot={{ r: 4, fill: 'rgb(16,185,129)', strokeWidth: 2, stroke: '#fff' }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>

        {/* Site performance */}
        {sitePerformance.length > 0 && (
          <div className="bg-card border border-border/20 rounded-2xl shadow-card overflow-hidden">
            <div className="px-6 pt-6 pb-5 border-b border-border/10 flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Site Performance</h2>
              <Link href="/dashboard/sites" className="text-xs font-semibold text-primary hover:underline">
                Manage sites →
              </Link>
            </div>
            <div className="divide-y divide-border/10">
              {sitePerformance.map((site, i) => {
                const pct = maxViews > 0 ? (site.pageviews / maxViews) * 100 : 0
                const isUp = site.change > 0
                const isFlat = site.change === 0
                return (
                  <Link
                    key={site.id}
                    href={`/dashboard/${site.id}`}
                    className="flex items-center gap-5 px-6 py-4 hover:bg-accent/40 transition-colors group"
                  >
                    {/* Rank */}
                    <span className="font-mono text-xs font-bold text-muted-foreground w-4 shrink-0">
                      {i + 1}
                    </span>

                    {/* Site info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold truncate group-hover:text-primary transition-colors">{site.domain ?? site.name}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <div className="h-1 w-32 bg-input rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="text-right shrink-0">
                      <p className="font-mono text-sm font-bold tabular-nums">{fmt(site.pageviews)}</p>
                      <p className="text-xs text-muted-foreground tabular-nums">{fmt(site.visitors)} visitors</p>
                    </div>

                    {/* WoW change */}
                    <div className={`shrink-0 w-16 text-right`}>
                      {isFlat ? (
                        <span className="text-xs font-bold text-muted-foreground">—</span>
                      ) : (
                        <span className={`inline-flex items-center gap-0.5 text-xs font-bold px-2 py-0.5 rounded-lg ${
                          isUp
                            ? 'text-emerald-700 bg-emerald-500/10'
                            : 'text-red-600 bg-red-500/10'
                        }`}>
                          {isUp ? '↑' : '↓'} {Math.abs(site.change)}%
                        </span>
                      )}
                    </div>

                    <span className="material-symbols-outlined text-[18px] text-muted-foreground group-hover:text-primary transition-colors shrink-0">chevron_right</span>
                  </Link>
                )
              })}
            </div>
          </div>
        )}

        {/* Empty state */}
        {sites.length === 0 && (
          <div className="bg-card border border-border/20 rounded-2xl shadow-card p-16 text-center">
            <p className="font-semibold text-base mb-2">No sites yet</p>
            <p className="text-muted-foreground text-sm mb-6">Add your first site to start seeing data here.</p>
            <Link href="/dashboard/sites" className="px-5 py-2.5 bg-primary text-white text-sm font-bold rounded-xl hover:bg-primary-dim transition-colors">
              Add a site
            </Link>
          </div>
        )}

      </div>
    </div>
  )
}
