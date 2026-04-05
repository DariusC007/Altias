import Link from 'next/link'
import { ArrowRight, BarChart2, Shield, Zap, Globe, Lock, Users, CheckCircle2, XCircle } from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-sans overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">

      {/* ── Nav ── */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/20">
        <nav className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-primary" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18M7 16l4-4 4 4 4-8" />
            </svg>
            <span className="text-[15px] font-bold tracking-tight text-foreground">Altias</span>
          </Link>
          <div className="flex items-center gap-3">
            <ThemeToggle compact />
            <Link href="/login" className="text-sm font-semibold text-on-surface-variant hover:text-foreground transition-colors hidden sm:block">
              Log in
            </Link>
            <Link href="/register" className="text-sm font-semibold bg-primary text-primary-foreground px-4 py-2 rounded-lg transition-colors hover:bg-primary-dim active:scale-[0.98]">
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      <main className="flex-1 flex flex-col">

        {/* ── Hero — dark, asymmetric ── */}
        <section className="bg-[hsl(200_15%_7%)] flex flex-col relative overflow-hidden">
          {/* Fine grid */}
          <div className="absolute inset-0 bg-[linear-gradient(hsl(210_33%_98%/0.035)_1px,transparent_1px),linear-gradient(90deg,hsl(210_33%_98%/0.035)_1px,transparent_1px)] bg-[size:44px_44px]" />
          {/* Radial glow */}
          <div className="absolute -top-40 right-[-10%] w-[55%] h-[90%] bg-primary/8 rounded-full blur-[140px] pointer-events-none" />

          {/* Two-column content */}
          <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center py-20 lg:py-28 relative z-10">

            {/* Left: Headline */}
            <div className="flex flex-col gap-7 animate-in fade-in slide-in-from-bottom-6 duration-700">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold text-white/60 tracking-wide uppercase w-fit" style={{ borderColor: 'rgba(255,255,255,0.1)', backgroundColor: 'rgba(255,255,255,0.06)' }}>
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                Privacy-first analytics
              </div>

              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-white leading-[0.92] tracking-tight">
                Analytics<br />
                <span className="text-primary">without</span><br />
                the clutter.
              </h1>

              <p className="text-white/50 text-lg leading-relaxed max-w-[380px]">
                Clear, honest web analytics — no cookies, no fingerprinting, no personal data. Paste one script tag and see exactly how people use your site.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Link
                  href="/register"
                  className="bg-primary text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-primary-dim active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 group"
                >
                  Start free — no card required
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/login"
                  className="text-white/70 px-7 py-3.5 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center border"
                  style={{ borderColor: 'rgba(255,255,255,0.1)', backgroundColor: 'rgba(255,255,255,0.05)' }}
                >
                  View demo
                </Link>
              </div>
            </div>

            {/* Right: Dashboard mockup */}
            <div className="relative animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 lg:translate-y-4">
              <div className="absolute inset-0 bg-primary/12 blur-3xl rounded-3xl scale-90" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border" style={{ borderColor: 'rgba(255,255,255,0.1)', backgroundColor: 'hsl(200 15% 12%)' }}>
                {/* Browser chrome */}
                <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: 'rgba(255,255,255,0.07)', backgroundColor: 'hsl(200 15% 10%)' }}>
                  <div className="flex gap-1.5">
                    {[0,1,2].map(i => <div key={i} className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }} />)}
                  </div>
                  <div className="ml-3 h-5 rounded font-mono text-[10px] flex items-center px-2 flex-1 max-w-[180px]" style={{ backgroundColor: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.3)' }}>
                    altias.vercel.app/dashboard
                  </div>
                </div>

                {/* Dashboard content */}
                <div className="p-5">
                  {/* Tab bar */}
                  <div className="flex items-center gap-5 mb-4 pb-3 border-b" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
                    <span className="text-sm font-semibold text-white">Overview</span>
                    <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>Acquisition</span>
                    <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>Behavior</span>
                    <span className="ml-auto text-xs font-mono" style={{ color: 'rgba(255,255,255,0.25)' }}>Last 30 days</span>
                  </div>

                  {/* Stat cards */}
                  <div className="grid grid-cols-3 gap-2.5 mb-4">
                    {[
                      { label: 'Visitors',  val: '24,592', delta: '+14.5%', up: true  },
                      { label: 'Pageviews', val: '81,204', delta: '+8.2%',  up: true  },
                      { label: 'Bounce',    val: '42.1%',  delta: '−3.1%',  up: false },
                    ].map((s) => (
                      <div key={s.label} className="rounded-xl p-3" style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}>
                        <p className="text-[9px] font-bold uppercase tracking-widest mb-1.5" style={{ color: 'rgba(255,255,255,0.3)' }}>{s.label}</p>
                        <p className="text-lg font-bold text-white leading-none mb-1">{s.val}</p>
                        <p className={`text-[10px] font-semibold ${s.up ? 'text-emerald-400' : 'text-sky-400'}`}>{s.delta}</p>
                      </div>
                    ))}
                  </div>

                  {/* Chart */}
                  <div className="rounded-xl overflow-hidden relative h-[72px] flex items-end gap-[2px] p-2" style={{ backgroundColor: 'rgba(255,255,255,0.04)' }}>
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
                    {[28,45,32,60,50,72,65,88,78,92,82,100,90,96,84,98,88,94].map((h,i) => (
                      <div key={i} className="flex-1 bg-primary/55 rounded-t-[2px] relative z-10" style={{ height: `${h}%` }} />
                    ))}
                  </div>

                  {/* Bottom tables */}
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.25)' }}>Top Pages</p>
                      {[
                        { page: '/blog', views: '4.1k' },
                        { page: '/docs', views: '2.3k' },
                        { page: '/pricing', views: '1.8k' },
                      ].map(({ page, views }) => (
                        <div key={page} className="flex justify-between py-[5px] border-b last:border-0" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                          <span className="text-[10px] font-mono truncate" style={{ color: 'rgba(255,255,255,0.5)' }}>{page}</span>
                          <span className="text-[10px] font-semibold shrink-0 ml-2" style={{ color: 'rgba(255,255,255,0.3)' }}>{views}</span>
                        </div>
                      ))}
                    </div>
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.25)' }}>Referrers</p>
                      {[
                        { ref: 'google.com',  views: '8.3k' },
                        { ref: 'twitter.com', views: '1.2k' },
                        { ref: 'direct',      views: '0.9k' },
                      ].map(({ ref, views }) => (
                        <div key={ref} className="flex justify-between py-[5px] border-b last:border-0" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                          <span className="text-[10px] font-mono truncate" style={{ color: 'rgba(255,255,255,0.5)' }}>{ref}</span>
                          <span className="text-[10px] font-semibold shrink-0 ml-2" style={{ color: 'rgba(255,255,255,0.3)' }}>{views}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div className="border-t relative z-10" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
            <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                { value: '3,200+', label: 'Sites tracked' },
                { value: '1.8B',   label: 'Pageviews recorded' },
                { value: '< 1 KB', label: 'Script footprint' },
                { value: 'GDPR',   label: 'Compliant by design' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{stat.value}</p>
                  <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.3)' }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── How it works — 3 horizontal numbered panels ── */}
        <section className="py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="mb-14">
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Setup in minutes</p>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.05]">
                Up and running<br className="hidden sm:block" /> in three steps.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 md:divide-x divide-border/20 gap-10 md:gap-0">
              {[
                {
                  n: '1',
                  title: 'Create your account',
                  desc: "Register in seconds. Add your site's name and domain. No payment required to start.",
                  code: null,
                },
                {
                  n: '2',
                  title: 'Paste one script tag',
                  desc: "Copy the lightweight snippet from your settings page and drop it into your HTML.",
                  code: true,
                },
                {
                  n: '3',
                  title: 'Watch data come in',
                  desc: "Visitors, pageviews, referrers, and countries — live in your dashboard instantly.",
                  code: null,
                },
              ].map((step) => (
                <div key={step.n} className="md:px-10 first:md:pl-0 last:md:pr-0 flex flex-col gap-4">
                  <span className="text-8xl font-bold text-primary/15 leading-none tabular-nums select-none">{step.n}</span>
                  <h3 className="text-xl font-bold tracking-tight text-foreground">{step.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{step.desc}</p>
                  {step.code && (
                    <div className="bg-surface-container rounded-lg border border-border/10 px-4 py-3 font-mono text-xs text-on-surface-variant overflow-x-auto">
                      <span className="text-primary/60">{'<'}script</span>
                      <span className="text-foreground"> src</span>
                      <span>=</span>
                      <span className="text-primary">"…/track.js"</span>
                      <span className="text-foreground"> data-site</span>
                      <span>=</span>
                      <span className="text-primary">"YOUR_ID"</span>
                      <span className="text-primary/60">{' />'}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Features bento grid ── */}
        <section className="py-24 bg-surface-container-lowest border-t border-border/15 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="mb-12">
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">What you get</p>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.05]">
                Everything you need.<br className="hidden sm:block" /> Nothing you don't.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Large hero feature — col-span-2, row-span-2 */}
              <div className="md:col-span-2 md:row-span-2 p-8 rounded-2xl border flex flex-col gap-5" style={{ backgroundColor: 'hsl(var(--primary-container) / 0.3)', borderColor: 'hsl(var(--primary) / 0.15)' }}>
                <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-foreground mb-3">Cookie-free, always.</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    Altias never writes a cookie. Visitors are identified by a daily-rotating one-way hash — precise enough for analytics, impossible to trace back to any individual. No consent banner. No cookie law to navigate.
                  </p>
                </div>
                <div className="mt-auto flex items-baseline gap-2">
                  <span className="text-7xl font-bold text-primary/20 tabular-nums leading-none">0</span>
                  <span className="text-sm text-on-surface-variant">cookies ever set</span>
                </div>
              </div>

              {/* Small: Script size */}
              <div className="p-6 rounded-2xl bg-surface-container-low border border-border/10 flex flex-col gap-3 hover:border-primary/20 transition-colors min-h-[140px]">
                <div className="w-9 h-9 rounded-lg bg-primary-container flex items-center justify-center">
                  <Zap className="w-4 h-4 text-primary" />
                </div>
                <h3 className="font-bold tracking-tight text-foreground">Sub-kilobyte script</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">Under 1 KB, async, deferred. Never blocks page render or hurts Core Web Vitals.</p>
              </div>

              {/* Small: GDPR */}
              <div className="p-6 rounded-2xl bg-surface-container-low border border-border/10 flex flex-col gap-3 hover:border-primary/20 transition-colors min-h-[140px]">
                <div className="w-9 h-9 rounded-lg bg-primary-container flex items-center justify-center">
                  <Lock className="w-4 h-4 text-primary" />
                </div>
                <h3 className="font-bold tracking-tight text-foreground">GDPR &amp; CCPA ready</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">No personal data collected. Compliant by design — no configuration needed.</p>
              </div>

              {/* Bottom row: 3 small features */}
              {[
                { icon: <Globe className="w-4 h-4 text-primary" />, title: 'Geographic breakdown', desc: 'Countries resolved server-side from request IP. No SDK required.' },
                { icon: <Users className="w-4 h-4 text-primary" />, title: 'Unique visitor counts', desc: 'Accurate deduplication across date ranges via stable session hashing.' },
                { icon: <BarChart2 className="w-4 h-4 text-primary" />, title: 'Focused dashboard', desc: 'One screen: visitors, pageviews, bounce, pages, referrers, trend chart.' },
              ].map((f) => (
                <div key={f.title} className="p-6 rounded-2xl bg-surface-container-low border border-border/10 flex flex-col gap-3 hover:border-primary/20 transition-colors">
                  <div className="w-9 h-9 rounded-lg bg-primary-container flex items-center justify-center">{f.icon}</div>
                  <h3 className="font-bold tracking-tight text-foreground">{f.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Comparison — 2 visual columns ── */}
        <section className="py-24 px-6 border-t border-border/15">
          <div className="max-w-4xl mx-auto">
            <div className="mb-12">
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Why switch</p>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.05]">
                A different kind<br className="hidden sm:block" /> of analytics.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Altias */}
              <div className="p-8 rounded-2xl flex flex-col gap-5 border-2 border-primary/25" style={{ backgroundColor: 'hsl(var(--primary-container) / 0.2)' }}>
                <div className="flex items-center gap-2.5">
                  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-primary" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18M7 16l4-4 4 4 4-8" />
                  </svg>
                  <span className="font-bold text-foreground">Altias</span>
                  <span className="ml-auto text-xs bg-primary-container text-primary font-bold px-2 py-0.5 rounded-full">Recommended</span>
                </div>
                <div className="h-px" style={{ backgroundColor: 'hsl(var(--primary) / 0.15)' }} />
                <ul className="space-y-3">
                  {[
                    'Cookie-free tracking',
                    'GDPR compliant by design',
                    'No consent banner required',
                    'Script under 1 KB',
                    'Your data stays yours',
                    'Simple, focused interface',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm font-medium text-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Traditional */}
              <div className="p-8 rounded-2xl bg-surface-container-lowest border border-border/15 flex flex-col gap-5">
                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded bg-surface-container-highest" />
                  <span className="font-bold text-on-surface-variant">Traditional analytics</span>
                </div>
                <div className="h-px bg-border/20" />
                <ul className="space-y-3">
                  {[
                    'Sets tracking cookies',
                    'Requires cookie consent banner',
                    'Needs consent management platform',
                    '40+ KB script weight',
                    'Data monetized by provider',
                    'Complex, overwhelming UI',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm font-medium text-on-surface-variant/60">
                      <XCircle className="w-4 h-4 text-on-surface-variant/25 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA — full-bleed primary ── */}
        <section className="bg-primary py-32 px-6">
          <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-8">
            <h2 className="text-4xl sm:text-6xl font-bold text-primary-foreground leading-[1.05] tracking-tight">
              Know your audience.<br />Respect their privacy.
            </h2>
            <p className="text-primary-foreground/65 text-lg max-w-md leading-relaxed">
              Altias is free to start. Add your first site in under two minutes and get honest data without the surveillance.
            </p>
            <Link
              href="/register"
              className="bg-primary-foreground px-10 py-4 rounded-xl font-bold text-base active:scale-[0.98] transition-all duration-200 flex items-center gap-2 group hover:opacity-90"
              style={{ color: 'hsl(243 75% 35%)' }}
            >
              Create your free account
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <p className="text-primary-foreground/40 text-xs">No credit card required · Cancel any time · Your data stays yours</p>
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="bg-[hsl(200_15%_7%)] py-10 px-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-2.5">
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-primary" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18M7 16l4-4 4 4 4-8" />
              </svg>
              <span className="text-sm font-semibold" style={{ color: 'rgba(255,255,255,0.5)' }}>Altias</span>
              <span className="mx-2" style={{ color: 'rgba(255,255,255,0.15)' }}>·</span>
              <span className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>Privacy-first analytics</span>
            </div>
            <div className="flex items-center gap-6">
              {[
                { href: '/login',            label: 'Log in' },
                { href: '/register',         label: 'Register' },
                { href: '/privacy',          label: 'Privacy' },
                { href: '/privacy/visitors', label: 'Visitor Notice' },
                { href: '/dpa',              label: 'DPA' },
              ].map(({ href, label }) => (
                <Link key={href} href={href} className="text-xs transition-colors hover:opacity-70" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </footer>

      </main>
    </div>
  )
}
