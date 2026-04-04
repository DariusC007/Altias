'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, AreaChart, Area,
} from 'recharts'

const RANGES = [
  { label: 'Today',     value: '1d' },
  { label: '7 days',   value: '7d' },
  { label: '30 days',  value: '30d' },
  { label: '12 months',value: '12m' },
]

export default function PublicDashboard({ site, stats, token }: { site: any; stats: any; token: string }) {
  const [mounted, setMounted] = useState(false)
  const router = useRouter()

  useEffect(() => { setMounted(true) }, [])
  if (!mounted) return null

  const currentRange = stats.range || '7d'
  const hasTraffic = (stats.chartData || []).some((d: any) => d.views > 0)

  const totalBrowsers = stats.devices.browsers.reduce((s: number, b: any) => s + b.count, 0)
  const totalOs = stats.devices.os.reduce((s: number, o: any) => s + o.count, 0)
  const totalDevices = stats.devices.devices.reduce((s: number, d: any) => s + d.count, 0)

  return (
    <div className="min-h-screen bg-background">
      {/* Public header banner */}
      <div className="border-b border-border/40 bg-card px-6 py-3 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">Public analytics for <strong>{site.domain}</strong></span>
        <a
          href="/"
          className="text-xs font-semibold text-primary hover:underline"
        >
          Powered by Altias
        </a>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight">{site.name}</h1>
              <span className="text-xs font-mono px-2 py-1 bg-input rounded border border-border/50 text-muted-foreground">
                {site.domain}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">Live analytics dashboard</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {RANGES.map(r => (
              <button
                key={r.value}
                onClick={() => router.push(`/share/${token}?range=${r.value}`)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  currentRange === r.value
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-card border border-border/50 hover:bg-accent'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Metric cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          {[
            { label: 'Total Pageviews', value: stats.pageviews ?? 0 },
            { label: 'Unique Visitors', value: stats.visitors ?? 0 },
            { label: 'Bounce Rate', value: `${stats.bounceRate ?? 0}%` },
          ].map(metric => (
            <div key={metric.label} className="bg-card p-6 rounded-3xl border border-border/30 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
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
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary" /><span>Pageviews</span></div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500" /><span>Visitors</span></div>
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
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                  <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', padding: '12px' }} />
                  <Area type="monotone" dataKey="views" name="Pageviews" stroke="rgb(77, 68, 227)" strokeWidth={3} fillOpacity={1} fill="url(#colorPv)" />
                  <Area type="monotone" dataKey="visitors" name="Visitors" stroke="rgb(16, 185, 129)" strokeWidth={3} fillOpacity={1} fill="url(#colorVis)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Top Pages / Sources / Countries */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-card p-8 rounded-3xl border border-border/30 shadow-sm">
            <h3 className="text-xl font-bold mb-6">Top Pages</h3>
            <div className="space-y-4">
              {(stats.topPages || []).length === 0 ? (
                <p className="text-muted-foreground text-sm py-10 text-center">No page data yet.</p>
              ) : stats.topPages.map((page: any) => (
                <div key={page.url} className="flex items-center justify-between">
                  <p className="text-sm font-medium truncate flex-1 mr-4">{page.url}</p>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="h-1.5 w-16 bg-input rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${stats.pageviews > 0 ? (page.count / stats.pageviews) * 100 : 0}%` }} />
                    </div>
                    <span className="text-sm font-bold w-8 text-right">{page.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card p-8 rounded-3xl border border-border/30 shadow-sm">
            <h3 className="text-xl font-bold mb-6">Traffic Sources</h3>
            <div className="space-y-4">
              {(stats.sources || []).length === 0 ? (
                <p className="text-muted-foreground text-sm py-10 text-center">No source data yet.</p>
              ) : stats.sources.map((source: any) => (
                <div key={source.referrer ?? 'direct'} className="flex items-center justify-between">
                  <p className="text-sm font-medium truncate flex-1 mr-4">{source.referrer || 'Direct'}</p>
                  <span className="text-sm font-bold">{source.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card p-8 rounded-3xl border border-border/30 shadow-sm">
            <h3 className="text-xl font-bold mb-6">Top Countries</h3>
            <div className="space-y-4">
              {(stats.topCountries || []).length === 0 ? (
                <p className="text-muted-foreground text-sm py-10 text-center">No country data yet.</p>
              ) : stats.topCountries.map((c: any) => (
                <div key={c.country} className="flex items-center justify-between">
                  <p className="text-sm font-medium">{c.country}</p>
                  <span className="text-sm font-bold">{c.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Browsers / OS / Devices */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[
            { title: 'Browsers', rows: stats.devices.browsers, keyField: 'browser', total: totalBrowsers, color: 'bg-primary' },
            { title: 'Operating Systems', rows: stats.devices.os, keyField: 'os', total: totalOs, color: 'bg-emerald-500' },
            { title: 'Devices', rows: stats.devices.devices, keyField: 'device_type', total: totalDevices, color: 'bg-amber-500' },
          ].map(({ title, rows, keyField, total, color }) => (
            <div key={title} className="bg-card p-8 rounded-3xl border border-border/30 shadow-sm">
              <h3 className="text-xl font-bold mb-6">{title}</h3>
              <div className="space-y-4">
                {(rows || []).length === 0 ? (
                  <p className="text-muted-foreground text-sm py-10 text-center">No data yet.</p>
                ) : rows.map((row: any) => (
                  <div key={row[keyField]} className="flex items-center justify-between">
                    <p className="text-sm font-medium truncate flex-1 mr-4">{row[keyField]}</p>
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="h-1.5 w-16 bg-input rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${color}`} style={{ width: `${total > 0 ? (row.count / total) * 100 : 0}%` }} />
                      </div>
                      <span className="text-sm font-bold w-8 text-right">{row.count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
