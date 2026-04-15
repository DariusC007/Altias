'use client'

import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { ThemeToggle } from '@/components/ThemeToggle'
import { ArrowRight } from 'lucide-react'

// ── Simulation data ───────────────────────────────────────────────────────────

const DEMO_PAGES = [
  '/blog/nextjs-app-router-guide',
  '/blog/tailwind-css-tips',
  '/',
  '/blog/react-hooks-deep-dive',
  '/docs/getting-started',
  '/blog/typescript-patterns',
  '/pricing',
  '/about',
]

const DEMO_COUNTRIES = [
  'United States', 'Germany', 'United Kingdom', 'France',
  'Canada', 'Netherlands', 'Australia', 'Brazil', 'India', 'Japan',
]

const DEMO_REFERRERS = [
  'google.com', null, 'twitter.com', 'github.com',
  'dev.to', null, 'reddit.com', null, 'linkedin.com', null,
]

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randomBetween(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function generateLivePages(visitorCount: number) {
  const pages = DEMO_PAGES.slice(0, randomBetween(3, 6))
  let remaining = visitorCount
  return pages.map((url, i) => {
    const count = i === pages.length - 1
      ? remaining
      : Math.max(1, Math.floor(remaining * (0.5 - i * 0.08)))
    remaining -= count
    return { url, count: Math.max(1, count) }
  }).sort((a, b) => b.count - a.count)
}

function generateActivity(count = 12) {
  const now = Date.now()
  return Array.from({ length: count }, (_, i) => ({
    url:       randomFrom(DEMO_PAGES),
    country:   randomFrom(DEMO_COUNTRIES),
    referrer:  randomFrom(DEMO_REFERRERS),
    timestamp: new Date(now - i * randomBetween(8_000, 28_000)).toISOString(),
  }))
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function timeAgo(iso: string): string {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000)
  if (diff < 5)  return 'just now'
  if (diff < 60) return `${diff}s ago`
  return `${Math.floor(diff / 60)}m ago`
}

// ── Demo sidebar (same as /demo) ──────────────────────────────────────────────

function DemoSidebar() {
  const navItems = [
    { label: 'Dashboard', icon: 'dashboard',      active: true  },
    { label: 'Sites',     icon: 'globe',           active: false },
    { label: 'Settings',  icon: 'tune',            active: false },
    { label: 'Account',   icon: 'manage_accounts', active: false },
    { label: 'Billing',   icon: 'credit_card',     active: false },
  ]
  return (
    <aside className="flex flex-col h-full w-60 border-r border-border/30 bg-card shrink-0 overflow-y-auto">
      <div className="px-5 py-5 border-b border-border/20">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[15px] text-white" style={{ fontVariationSettings: "'FILL' 1" }}>analytics</span>
          </div>
          <div>
            <p className="text-sm font-bold text-foreground tracking-tight leading-none">Altias</p>
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mt-0.5">Analytics</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map(item => (
          <div
            key={item.label}
            className={`flex items-center gap-2.5 px-3 py-2 text-sm font-semibold rounded-xl ${
              item.active ? 'bg-primary/8 text-primary' : 'text-muted-foreground'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: item.active ? "'FILL' 1" : "'FILL' 0" }}>
              {item.icon}
            </span>
            {item.label}
            {item.active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />}
          </div>
        ))}
      </nav>
      <div className="px-3 pb-4 space-y-2">
        <div className="pb-2 border-t border-border/20 pt-2">
          <ThemeToggle />
        </div>
        <div className="bg-primary/6 border border-primary/12 p-4 rounded-2xl">
          <p className="text-xs font-bold text-primary mb-1">Demo mode</p>
          <p className="text-[11px] text-muted-foreground mb-3 leading-relaxed">Connect your own website to see real analytics.</p>
          <Link href="/register" className="w-full py-1.5 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary-dim transition-colors flex items-center justify-center gap-1 group">
            Sign up free
            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </aside>
  )
}

// ── Demo banner ───────────────────────────────────────────────────────────────

function DemoBanner() {
  return (
    <div className="relative overflow-hidden bg-[hsl(200_15%_7%)] border-b border-white/8 shrink-0">
      <div className="absolute inset-0 bg-[linear-gradient(hsl(210_33%_98%/0.03)_1px,transparent_1px),linear-gradient(90deg,hsl(210_33%_98%/0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="relative z-10 px-6 py-2.5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-primary/20 text-primary border border-primary/20">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Demo
          </span>
          <p className="text-xs text-white/60">
            You&apos;re viewing a demo dashboard with simulated data.
            <span className="hidden sm:inline"> Real analytics look exactly like this — just with your data.</span>
          </p>
        </div>
        <Link href="/register" className="shrink-0 inline-flex items-center gap-1.5 px-4 py-1.5 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary-dim active:scale-[0.97] transition-all group">
          Connect my site
          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function DemoRealtimePage() {
  const [visitorCount, setVisitorCount] = useState(14)
  const [livePages, setLivePages]       = useState(() => generateLivePages(14))
  const [activity, setActivity]         = useState(() => generateActivity(12))
  const [secondsAgo, setSecondsAgo]     = useState(0)
  const tickRef = useRef(0)

  // Simulate live updates every 4 seconds
  useEffect(() => {
    const update = () => {
      // Visitor count drifts ±2
      setVisitorCount(prev => {
        const next = Math.max(3, Math.min(32, prev + randomBetween(-2, 2)))
        setLivePages(generateLivePages(next))
        return next
      })

      // Prepend a new activity event with ~60% probability
      if (Math.random() > 0.4) {
        setActivity(prev => [{
          url:       randomFrom(DEMO_PAGES),
          country:   randomFrom(DEMO_COUNTRIES),
          referrer:  randomFrom(DEMO_REFERRERS),
          timestamp: new Date().toISOString(),
        }, ...prev.slice(0, 14)])
      }

      setSecondsAgo(0)
    }

    update() // initial fetch simulation
    const poll   = setInterval(update, 4_000)
    const ticker = setInterval(() => setSecondsAgo(s => s + 1), 1_000)
    return () => { clearInterval(poll); clearInterval(ticker) }
  }, [])

  // Re-render timestamps every second
  useEffect(() => {
    tickRef.current += 1
  }, [secondsAgo])

  return (
    <div className="bg-background text-on-surface flex flex-col h-screen overflow-hidden">
      <DemoBanner />
      <div className="flex flex-1 min-h-0">
        <DemoSidebar />
        <div className="flex-1 overflow-y-auto">
          <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

            {/* Header */}
            <div className="mb-8 flex items-center justify-between">
              <div>
                <Link href="/demo" className="text-sm text-primary hover:underline font-medium">
                  ← Back to Analytics
                </Link>
                <div className="flex items-center gap-3 mt-2">
                  <h1 className="text-3xl font-bold tracking-tight">Realtime</h1>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-500">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    LIVE
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">Visitors active in the last 5 minutes</p>
              </div>
              <p className="text-xs text-muted-foreground">
                Updated {secondsAgo < 3 ? 'just now' : `${secondsAgo}s ago`}
              </p>
            </div>

            {/* Active visitors count */}
            <div className="bg-card border border-border/30 rounded-3xl p-10 mb-8 flex flex-col items-center justify-center text-center shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-3">Active Visitors</p>
              <div className="flex items-center gap-4">
                <span className="text-8xl font-bold tracking-tight tabular-nums transition-all duration-500">
                  {visitorCount}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mt-3">people on your site right now</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Live pages */}
              <div className="bg-card border border-border/30 rounded-3xl p-8 shadow-sm">
                <h2 className="text-xl font-bold mb-6">Live Pages</h2>
                <div className="space-y-4">
                  {livePages.map((page) => {
                    const max = livePages[0].count
                    return (
                      <div key={page.url} className="flex items-center justify-between gap-4">
                        <p className="text-sm font-medium truncate flex-1">{page.url}</p>
                        <div className="flex items-center gap-3 shrink-0">
                          <div className="h-1.5 w-20 bg-input rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full transition-all duration-500"
                              style={{ width: `${(page.count / max) * 100}%` }}
                            />
                          </div>
                          <span className="text-sm font-bold w-6 text-right tabular-nums">{page.count}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Recent activity feed */}
              <div className="bg-card border border-border/30 rounded-3xl p-8 shadow-sm">
                <h2 className="text-xl font-bold mb-6">Recent Activity</h2>
                <div className="space-y-3">
                  {activity.map((event, i) => (
                    <div
                      key={`${event.timestamp}-${i}`}
                      className="flex items-start justify-between gap-3 py-2 border-b border-border/10 last:border-0 animate-in fade-in duration-300"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0 mt-1.5" />
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate">{event.url}</p>
                          <p className="text-xs text-muted-foreground truncate">
                            {event.country}{event.referrer ? ` · ${event.referrer}` : ''}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground whitespace-nowrap shrink-0 mt-0.5">
                        {timeAgo(event.timestamp)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </main>
        </div>
      </div>
    </div>
  )
}
