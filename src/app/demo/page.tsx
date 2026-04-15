import AnalyticsDashboard from '@/components/AnalyticsDashboard'
import { ThemeToggle } from '@/components/ThemeToggle'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Live Demo — Altias',
  description: 'See the Altias analytics dashboard in action with realistic demo data. No sign-up required.',
}

// ── Demo data ────────────────────────────────────────────────────────────────

// 30 days of realistic traffic: general upward trend, weekend dips, one viral spike
const DAILY_VIEWS    = [765,845,498,545,743,812,945,1123,987,634,712,876,1234,1567,2341,1198,1034,598,678,867,1089,1321,1456,1123,534,612,743,987,1243,892]
const DAILY_VISITORS = [275,304,179,196,267,292,340,404,356,228,256,315,444,564,843,431,372,215,244,312,392,476,523,403,192,221,267,356,445,312]

const MONTHLY_VIEWS    = [12341,13456,14123,11234,10876,15678,17234,18901,16234,19876,21234,22345]
const MONTHLY_VISITORS = [4234, 4612, 4843, 3851, 3728, 5377, 5910, 6481, 5565, 6814, 7283, 7659]

// Realistic hourly traffic curve: low overnight, morning ramp, midday peak, evening drop
const HOURLY_VIEWS    = [12, 8, 5, 4, 3, 5, 18, 45, 78, 92, 87, 94, 102, 89, 76, 83, 91, 88, 72, 58, 43, 35, 27, 19]
const HOURLY_VISITORS = [4,  3, 2, 1, 1, 2, 7,  17, 28, 33, 31, 34,  37, 32, 27, 30, 33, 32, 26, 21, 15, 13, 10,  7]

function generateChartData(range: string): { date: string; views: number; visitors: number }[] {
  const today = new Date()

  if (range === '1d') {
    return Array.from({ length: 24 }, (_, h) => ({
      date:     `${h}:00`,
      views:    HOURLY_VIEWS[h],
      visitors: HOURLY_VISITORS[h],
    }))
  }

  if (range === '12m') {
    return MONTHLY_VIEWS.map((views, i) => {
      const d = new Date(today)
      d.setDate(1)
      d.setMonth(d.getMonth() - (11 - i))
      return {
        date: d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
        views,
        visitors: MONTHLY_VISITORS[i],
      }
    })
  }

  const days = range === '7d' ? 7 : 30
  const result = []
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    const offset = 29 - i
    result.push({
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      views:    DAILY_VIEWS[offset]    ?? 892,
      visitors: DAILY_VISITORS[offset] ?? 312,
    })
  }
  return result
}

function getDemoStats(range: string) {
  const totals: Record<string, { pageviews: number; visitors: number; bounceRate: number; avgDuration: number }> = {
    '1d':  { pageviews: 892,    visitors: 312,   bounceRate: 41.2, avgDuration: 134 },
    '7d':  { pageviews: 6134,   visitors: 2196,  bounceRate: 39.8, avgDuration: 131 },
    '30d': { pageviews: 24592,  visitors: 8341,  bounceRate: 38.4, avgDuration: 134 },
    '12m': { pageviews: 208532, visitors: 71257, bounceRate: 40.1, avgDuration: 128 },
  }
  return totals[range] ?? totals['30d']
}

// ── Demo sidebar ──────────────────────────────────────────────────────────────

function DemoSidebar() {
  const navItems = [
    { label: 'Dashboard', icon: 'dashboard',       active: true  },
    { label: 'Sites',     icon: 'globe',            active: false },
    { label: 'Settings',  icon: 'tune',             active: false },
    { label: 'Account',   icon: 'manage_accounts',  active: false },
    { label: 'Billing',   icon: 'credit_card',      active: false },
  ]

  return (
    <aside className="flex flex-col h-full w-60 border-r border-border/30 bg-card shrink-0 overflow-y-auto">

      {/* Logo */}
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

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map(item => (
          <div
            key={item.label}
            className={`flex items-center gap-2.5 px-3 py-2 text-sm font-semibold rounded-xl ${
              item.active ? 'bg-primary/8 text-primary' : 'text-muted-foreground'
            }`}
          >
            <span
              className="material-symbols-outlined text-[18px]"
              style={{ fontVariationSettings: item.active ? "'FILL' 1" : "'FILL' 0" }}
            >
              {item.icon}
            </span>
            {item.label}
            {item.active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-3 pb-4 space-y-2">
        <div className="pb-2 border-t border-border/20 pt-2">
          <ThemeToggle />
        </div>
        <div className="bg-primary/6 border border-primary/12 p-4 rounded-2xl">
          <p className="text-xs font-bold text-primary mb-1">Demo mode</p>
          <p className="text-[11px] text-muted-foreground mb-3 leading-relaxed">Connect your own website to see real analytics.</p>
          <Link
            href="/register"
            className="w-full py-1.5 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary-dim transition-colors flex items-center justify-center gap-1 group"
          >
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
    <div className="relative overflow-hidden bg-[hsl(200_15%_7%)] border-b border-white/8">
      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(210_33%_98%/0.03)_1px,transparent_1px),linear-gradient(90deg,hsl(210_33%_98%/0.03)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="relative z-10 max-w-none mx-auto px-6 py-2.5 flex items-center justify-between gap-4">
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
        <Link
          href="/register"
          className="shrink-0 inline-flex items-center gap-1.5 px-4 py-1.5 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary-dim active:scale-[0.97] transition-all group"
        >
          Connect my site
          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function DemoPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string }>
}) {
  const { range: rangeParam } = await searchParams
  const range = (['1d', '7d', '30d', '12m'].includes(rangeParam ?? '') ? rangeParam : '30d') as string

  const totals = getDemoStats(range)

  const stats = {
    pageviews:    totals.pageviews,
    visitors:     totals.visitors,
    bounceRate:   totals.bounceRate,
    avgDuration:  totals.avgDuration,
    chartData:    generateChartData(range),
    range,

    topPages: [
      { url: '/blog/nextjs-app-router-guide',  count: 4120 },
      { url: '/blog/tailwind-css-tips',         count: 2890 },
      { url: '/',                               count: 2341 },
      { url: '/blog/react-hooks-deep-dive',     count: 1876 },
      { url: '/docs/getting-started',           count: 1432 },
      { url: '/blog/typescript-patterns',       count: 987  },
    ],

    sources: [
      { referrer: 'google.com',    count: 8312 },
      { referrer: null,            count: 6241 },
      { referrer: 'twitter.com',   count: 2876 },
      { referrer: 'github.com',    count: 1943 },
      { referrer: 'dev.to',        count: 876  },
      { referrer: 'reddit.com',    count: 344  },
    ],

    topCountries: [
      { country: 'United States',  count: 6821 },
      { country: 'Germany',        count: 2341 },
      { country: 'United Kingdom', count: 1987 },
      { country: 'France',         count: 1234 },
      { country: 'Canada',         count: 987  },
      { country: 'Netherlands',    count: 643  },
    ],

    events: {
      total: 847,
      breakdown: [
        { name: 'cta_click',         count: 312, unique_sessions: 289, last_seen: new Date(Date.now() - 3_600_000).toISOString() },
        { name: 'newsletter_signup', count: 198, unique_sessions: 192, last_seen: new Date(Date.now() - 7_200_000).toISOString() },
        { name: 'video_play',        count: 156, unique_sessions: 143, last_seen: new Date(Date.now() - 14_400_000).toISOString() },
        { name: 'external_link',     count: 92,  unique_sessions: 76,  last_seen: new Date(Date.now() - 32_400_000).toISOString() },
        { name: 'download_pdf',      count: 89,  unique_sessions: 87,  last_seen: new Date(Date.now() - 86_400_000).toISOString() },
      ],
    },

    devices: {
      browsers: [
        { browser: 'Chrome',  count: 12441 },
        { browser: 'Safari',  count: 6821  },
        { browser: 'Firefox', count: 2341  },
        { browser: 'Edge',    count: 987   },
        { browser: 'Other',   count: 343   },
      ],
      os: [
        { os: 'macOS',   count: 8912 },
        { os: 'Windows', count: 7234 },
        { os: 'iOS',     count: 4123 },
        { os: 'Android', count: 2876 },
        { os: 'Linux',   count: 788  },
      ],
      devices: [
        { device_type: 'Desktop', count: 16146 },
        { device_type: 'Mobile',  count: 6998  },
        { device_type: 'Tablet',  count: 1448  },
      ],
    },

    utm: {
      hasData: true,
      sources: [
        { name: 'twitter',    count: 2341 },
        { name: 'newsletter', count: 1876 },
        { name: 'google',     count: 987  },
        { name: 'linkedin',   count: 456  },
      ],
      mediums: [
        { name: 'social', count: 2876 },
        { name: 'email',  count: 1654 },
        { name: 'cpc',    count: 674  },
        { name: 'referral', count: 456 },
      ],
      campaigns: [
        { name: 'spring-launch',  count: 1987 },
        { name: 'weekly-digest',  count: 1234 },
        { name: 'product-hunt',   count: 876  },
        { name: 'black-friday',   count: 543  },
      ],
      topRows: [
        { source: 'twitter',    medium: 'social', campaign: 'spring-launch', visits: 1456 },
        { source: 'newsletter', medium: 'email',  campaign: 'weekly-digest', visits: 1234 },
        { source: 'google',     medium: 'cpc',    campaign: 'spring-launch', visits: 531  },
        { source: 'linkedin',   medium: 'social', campaign: 'product-hunt',  visits: 456  },
        { source: 'twitter',    medium: 'social', campaign: 'product-hunt',  visits: 420  },
      ],
    },
  }

  const demoSite = {
    id:          'demo',
    name:        'Acme Blog',
    domain:      'acmeblog.io',
    user_id:     'demo',
    is_public:   false,
    share_token: null,
    created_at:  '2025-01-01',
  }

  return (
    <div className="bg-background text-on-surface flex flex-col h-screen overflow-hidden">
      <DemoBanner />
      <div className="flex flex-1 min-h-0">
        <DemoSidebar />
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          <AnalyticsDashboard site={demoSite} stats={stats} dashboardPath="/demo" />
        </div>
      </div>
    </div>
  )
}
