'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import AddSiteModal from '@/components/AddSiteModal'
import Link from 'next/link'

const RANGES = [
  { label: 'Today', value: '1d' },
  { label: '7d', value: '7d' },
  { label: '30d', value: '30d' },
  { label: '12mo', value: '12m' },
]

const RANGE_LABELS: Record<string, string> = {
  '1d': "Today's Views",
  '7d': '7-Day Views',
  '30d': '30-Day Views',
  '12m': '12-Month Views',
}

function fmt(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'K'
  return String(n)
}

type SiteStats = Record<string, { pageviews: number; visitors: number }>

export default function DashboardClient({
  sites,
  user,
  range,
  totalPageviews,
  totalUniqueVisitors,
  siteStats,
  sitesThisMonth,
}: {
  sites: any[] | null
  user: any
  range: string
  totalPageviews: number
  totalUniqueVisitors: number
  siteStats: SiteStats
  sitesThisMonth: number
}) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [secondsAgo, setSecondsAgo] = useState(0)
  const router = useRouter()

  useEffect(() => {
    const refresh = setInterval(() => {
      router.refresh()
      setSecondsAgo(0)
    }, 30_000)
    const ticker = setInterval(() => setSecondsAgo(s => s + 1), 1000)
    return () => { clearInterval(refresh); clearInterval(ticker) }
  }, [router])

  const userInitial = (user?.user_metadata?.full_name?.[0] ?? user?.email?.[0] ?? '?').toUpperCase()
  const maxSiteViews = Math.max(...(sites?.map(s => siteStats[s.id]?.pageviews ?? 0) ?? [0]), 1)
  const viewsLabel = RANGE_LABELS[range] ?? 'Views'

  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-hidden h-screen overflow-y-auto">
      {/* TopNavBar */}
      <header className="flex justify-between items-center px-6 py-3 w-full sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-8">
          <h2 className="text-xl font-bold tracking-tighter text-slate-900 dark:text-slate-50">Sites</h2>
          <nav className="hidden md:flex gap-1">
            {RANGES.map(r => (
              <Link
                key={r.value}
                href={`/dashboard?range=${r.value}`}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  range === r.value
                    ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                }`}
              >
                {r.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-green-600 dark:text-green-400">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            {secondsAgo < 5 ? 'Just updated' : `${secondsAgo}s ago`}
          </span>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary text-sm font-bold select-none">
            {userInitial}
          </div>
        </div>
      </header>

      {/* Page Content */}
      <div className="p-8 max-w-7xl w-full mx-auto space-y-8">
        <AddSiteModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

        {/* Header Section */}
        <div className="flex justify-between items-end">
          <div>
            <h3 className="text-3xl font-bold tracking-tight text-on-surface">Web Properties</h3>
            <p className="text-on-surface-variant mt-1">Manage and monitor traffic across your ecosystem.</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary text-on-primary rounded-xl font-semibold text-sm hover:bg-primary-dim transition-colors shadow-sm active:scale-95 duration-150"
          >
            <span className="material-symbols-outlined text-[18px]" data-icon="add">add</span>
            Add Site
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-ambient border border-outline-variant/10">
            <p className="text-label-md text-on-surface-variant font-medium uppercase tracking-widest text-[11px]">Total Active Sites</p>
            <div className="flex items-end justify-between mt-2">
              <p className="text-3xl font-bold tracking-tight text-on-surface">{sites?.length ?? 0}</p>
              <span className="text-xs font-bold px-2 py-1 bg-secondary-container text-on-secondary-container rounded-lg">
                +{sitesThisMonth} this mo
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-ambient border border-outline-variant/10">
            <p className="text-label-md text-on-surface-variant font-medium uppercase tracking-widest text-[11px]">Aggregate Pageviews</p>
            <div className="flex items-end justify-between mt-2">
              <p className="text-3xl font-bold tracking-tight text-on-surface">{fmt(totalPageviews)}</p>
              <span className="text-xs font-medium text-on-surface-variant px-2 py-1 bg-surface-container rounded-lg">
                {viewsLabel.replace(" Views", "")}
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-ambient border border-outline-variant/10">
            <p className="text-label-md text-on-surface-variant font-medium uppercase tracking-widest text-[11px]">Global Unique Visitors</p>
            <div className="flex items-end justify-between mt-2">
              <p className="text-3xl font-bold tracking-tight text-on-surface">{fmt(totalUniqueVisitors)}</p>
              <span className="text-xs font-medium text-on-surface-variant px-2 py-1 bg-surface-container rounded-lg">
                {viewsLabel.replace(" Views", "")}
              </span>
            </div>
          </div>
        </div>

        {(!sites || sites.length === 0) ? (
          <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(42,52,57,0.04)] text-center p-16">
            <h3 className="text-lg font-bold tracking-tight text-on-surface mb-2">No sites yet</h3>
            <p className="text-on-surface-variant text-sm mb-6 max-w-sm mx-auto">
              Add your first website to start collecting analytics data. It only takes a minute to set up.
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-2.5 bg-primary text-on-primary text-sm font-bold rounded-xl hover:opacity-90 transition-opacity"
            >
              Add your first site
            </button>
          </div>
        ) : (
          <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(42,52,57,0.04)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low/50">
                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant border-b border-surface-container">Website</th>
                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant border-b border-surface-container">{viewsLabel}</th>
                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant border-b border-surface-container">Uniques</th>
                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant border-b border-surface-container">Health</th>
                    <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-on-surface-variant border-b border-surface-container text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container">
                  {sites.map((site, index) => {
                    const iconClasses = [
                      'bg-indigo-100 text-indigo-600',
                      'bg-blue-100 text-blue-600',
                      'bg-orange-100 text-orange-600',
                      'bg-slate-100 text-slate-600',
                    ]
                    const icons = ['bolt', 'auto_awesome', 'rocket_launch', 'shopping_cart']
                    const idxClass = iconClasses[index % iconClasses.length]
                    const iconShape = icons[index % icons.length]
                    const views = siteStats[site.id]?.pageviews ?? 0
                    const visitors = siteStats[site.id]?.visitors ?? 0
                    const barWidth = maxSiteViews > 0 ? (views / maxSiteViews) * 100 : 0

                    return (
                      <tr key={site.id} className="group hover:bg-surface-container-low/30 transition-colors">
                        <td className="px-6 py-5">
                          <Link href={`/dashboard/${site.id}?range=${range}`} className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${idxClass}`}>
                              <span className="material-symbols-outlined" data-icon={iconShape}>{iconShape}</span>
                            </div>
                            <div>
                              <p className="font-bold text-on-surface tracking-tight group-hover:text-primary transition-colors">{site.domain}</p>
                              <p className="text-xs text-on-surface-variant">{site.name}</p>
                            </div>
                          </Link>
                        </td>
                        <td className="px-6 py-5">
                          <p className="text-sm font-semibold text-on-surface">{fmt(views)}</p>
                          <div className="w-24 h-1 bg-surface-container-high rounded-full mt-2 overflow-hidden">
                            <div className="bg-primary h-full rounded-full transition-all" style={{ width: `${barWidth}%` }} />
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <p className="text-sm font-medium text-on-surface">{fmt(visitors)}</p>
                        </td>
                        <td className="px-6 py-5">
                          {views > 0 ? (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800">
                              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                              Active
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-muted text-muted-foreground border border-border/30">
                              <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                              Inactive
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-5 text-right space-x-2">
                          <Link href={`/settings/${site.id}`} title="Settings" className="p-2 inline-flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-lg transition-colors">
                            <span className="material-symbols-outlined text-[20px]">settings</span>
                          </Link>
                          <Link href={`/dashboard/${site.id}?range=${range}`} title="Analytics" className="p-2 inline-flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-lg transition-colors">
                            <span className="material-symbols-outlined text-[20px]">chevron_right</span>
                          </Link>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Support Section */}
        {sites && sites.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
            <div className="lg:col-span-8">
              <div className="bg-surface-container p-8 rounded-2xl relative overflow-hidden group">
                <div className="relative z-10">
                  <h4 className="text-xl font-bold text-on-surface mb-2">Automate your reports</h4>
                  <p className="text-on-surface-variant max-w-md text-sm leading-relaxed mb-6">
                    Receive weekly digests for all {sites.length} site{sites.length !== 1 ? 's' : ''} directly in your inbox. Customize which metrics matter most to your team.
                  </p>
                  <div className="flex gap-4">
                    <Link href="/account" className="px-6 py-2.5 bg-surface-container-lowest text-on-surface text-sm font-bold rounded-xl hover:bg-white border border-outline-variant/10 shadow-ambient transition-colors">Configure Email</Link>
                  </div>
                </div>
                <div className="absolute -right-12 -bottom-12 opacity-10 group-hover:scale-110 transition-transform duration-700 pointer-events-none">
                  <span className="material-symbols-outlined text-[240px]" data-icon="mail">mail</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-4">
              <div className="bg-secondary-container/30 p-8 rounded-2xl h-full border border-secondary-container/20">
                <h4 className="text-lg font-bold text-on-secondary-container mb-4">Quick Tip</h4>
                <p className="text-sm text-on-secondary-container opacity-90 leading-relaxed italic">&ldquo;Adding metadata tags to your core pages allows Altias to auto-categorize visitors by intent.&rdquo;</p>
                <hr className="my-6 border-secondary-container/50" />
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-secondary-fixed" data-icon="lightbulb">lightbulb</span>
                  </div>
                  <span className="text-xs font-bold text-on-secondary-fixed uppercase tracking-wider">Smart Insights</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
