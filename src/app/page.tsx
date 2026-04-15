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
                  href="/demo"
                  className="text-white/70 px-7 py-3.5 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center border"
                  style={{ borderColor: 'rgba(255,255,255,0.1)', backgroundColor: 'rgba(255,255,255,0.05)' }}
                >
                  View demo
                </Link>
              </div>
            </div>

            {/* Right: Dashboard mockup — faithful to real AnalyticsDashboard */}
            <div className="relative animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 lg:translate-y-4">
              <div className="absolute inset-0 bg-primary/12 blur-3xl rounded-3xl scale-90" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border" style={{ borderColor: 'rgba(255,255,255,0.1)', backgroundColor: 'hsl(200 15% 11%)' }}>

                {/* Browser chrome */}
                <div className="flex items-center gap-2 px-4 py-2.5 border-b" style={{ borderColor: 'rgba(255,255,255,0.07)', backgroundColor: 'hsl(200 15% 9%)' }}>
                  <div className="flex gap-1.5">
                    {[0,1,2].map(i => <div key={i} className="w-2 h-2 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }} />)}
                  </div>
                  <div className="ml-2 h-4 rounded font-mono text-[9px] flex items-center px-2 flex-1 max-w-[190px]" style={{ backgroundColor: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.28)' }}>
                    altias.vercel.app/dashboard/…
                  </div>
                </div>

                {/* Main content */}
                <div className="p-3">

                  {/* Site header: name + domain + live + range + buttons */}
                  <div className="flex items-center justify-between mb-3 gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="text-[11px] font-bold text-white truncate">my-blog.com</span>
                      <span className="text-[8px] font-mono px-1.5 py-0.5 rounded shrink-0" style={{ backgroundColor: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.38)' }}>myblog.com</span>
                      <span className="text-[8px] font-semibold shrink-0 flex items-center gap-0.5" style={{ color: 'rgb(52,211,153)' }}>
                        <span className="w-1 h-1 rounded-full inline-block animate-pulse" style={{ backgroundColor: 'rgb(52,211,153)' }} />
                        Live
                      </span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <div className="flex items-center p-0.5 rounded-lg gap-0.5" style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.07)' }}>
                        {['1d','7d','30d','12m'].map((r,i) => (
                          <span key={r} className="px-1.5 py-0.5 rounded text-[8px] font-bold" style={i===2 ? { backgroundColor:'rgba(255,255,255,0.11)', color:'rgba(255,255,255,0.85)' } : { color:'rgba(255,255,255,0.28)' }}>{r}</span>
                        ))}
                      </div>
                      <span className="px-1.5 py-0.5 rounded text-[8px] font-bold" style={{ backgroundColor:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.07)', color:'rgba(255,255,255,0.32)' }}>
                        ● Realtime
                      </span>
                    </div>
                  </div>

                  {/* 4 Metric cards with gradient top borders */}
                  <div className="grid grid-cols-4 gap-1.5 mb-3">
                    {[
                      { label:'Page Views',  val:'24,592', grad:'linear-gradient(90deg,rgb(77,68,227),rgba(139,92,246,0.6))' },
                      { label:'Visitors',    val:'8,341',  grad:'linear-gradient(90deg,rgb(16,185,129),rgba(20,184,166,0.6))' },
                      { label:'Bounce Rate', val:'42.1%',  grad:'linear-gradient(90deg,rgb(245,158,11),rgba(251,146,60,0.6))' },
                      { label:'Avg. Time',   val:'2m 14s', grad:'linear-gradient(90deg,rgb(14,165,233),rgba(34,211,238,0.6))' },
                    ].map(m => (
                      <div key={m.label} className="rounded-xl p-2.5 relative overflow-hidden" style={{ backgroundColor:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.07)' }}>
                        <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: m.grad }} />
                        <p className="text-[6.5px] font-bold uppercase tracking-widest mb-1.5 leading-none" style={{ color:'rgba(255,255,255,0.32)' }}>{m.label}</p>
                        <p className="text-[13px] font-mono font-bold text-white leading-none tabular-nums">{m.val}</p>
                      </div>
                    ))}
                  </div>

                  {/* Tab bar: overview / campaigns / events */}
                  <div className="flex items-center border-b mb-2.5" style={{ borderColor:'rgba(255,255,255,0.08)' }}>
                    {(['overview','campaigns','events'] as const).map((tab,i) => (
                      <span key={tab} className="relative px-2.5 py-1.5 text-[9px] font-semibold capitalize" style={{ color: i===0 ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.28)' }}>
                        {tab}
                        {i===0 && <span className="absolute bottom-0 left-0 right-0 h-[1.5px] rounded-t-full" style={{ backgroundColor:'rgb(77,68,227)' }} />}
                      </span>
                    ))}
                  </div>

                  {/* Traffic Trend card — dual area chart */}
                  <div className="rounded-xl mb-2 overflow-hidden" style={{ backgroundColor:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)' }}>
                    <div className="px-3 pt-2 pb-1.5 border-b flex items-center justify-between" style={{ borderColor:'rgba(255,255,255,0.06)' }}>
                      <span className="text-[7px] font-bold uppercase tracking-widest" style={{ color:'rgba(255,255,255,0.28)' }}>Traffic Trend</span>
                      <div className="flex items-center gap-2.5">
                        {[['rgb(77,68,227)','Views'],['rgb(16,185,129)','Visitors']].map(([c,l]) => (
                          <span key={l} className="flex items-center gap-1 text-[7.5px]" style={{ color:'rgba(255,255,255,0.38)' }}>
                            <span className="w-1.5 h-1.5 rounded-full inline-block shrink-0" style={{ backgroundColor: c }} />{l}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="px-2 py-2" style={{ height:'60px' }}>
                      <svg viewBox="0 0 280 38" className="w-full h-full" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="mpv2" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="rgb(77,68,227)" stopOpacity="0.2" />
                            <stop offset="100%" stopColor="rgb(77,68,227)" stopOpacity="0" />
                          </linearGradient>
                          <linearGradient id="mvis2" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="rgb(16,185,129)" stopOpacity="0.15" />
                            <stop offset="100%" stopColor="rgb(16,185,129)" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path d="M0,35 C20,33 35,30 55,22 C75,14 90,26 110,18 C130,10 145,14 165,7 C185,0 200,5 220,3 C240,1 260,4 280,2 L280,38 L0,38 Z" fill="url(#mpv2)" />
                        <path d="M0,35 C20,33 35,30 55,22 C75,14 90,26 110,18 C130,10 145,14 165,7 C185,0 200,5 220,3 C240,1 260,4 280,2" stroke="rgb(77,68,227)" strokeWidth="1.5" fill="none" />
                        <path d="M0,36 C20,35 35,33 55,28 C75,23 90,31 110,26 C130,21 145,24 165,17 C185,10 200,15 220,11 C240,7 260,10 280,8 L280,38 L0,38 Z" fill="url(#mvis2)" />
                        <path d="M0,36 C20,35 35,33 55,28 C75,23 90,31 110,26 C130,21 145,24 165,17 C185,10 200,15 220,11 C240,7 260,10 280,8" stroke="rgb(16,185,129)" strokeWidth="1.5" fill="none" />
                      </svg>
                    </div>
                  </div>

                  {/* Row 1: Top Pages / Traffic Sources / Countries */}
                  <div className="grid grid-cols-3 gap-1.5 mb-1.5">
                    {[
                      { title:'Top Pages',    rows:['/blog/intro','/docs/start','/pricing'],  vals:[412,234,187], color:'rgb(77,68,227)' },
                      { title:'Sources',      rows:['google.com','twitter.com','Direct'],      vals:[831,203,156], color:'rgb(16,185,129)' },
                      { title:'Countries',    rows:['United States','Germany','France'],       vals:[512,198,143], color:'rgb(245,158,11)' },
                    ].map(({ title, rows, vals, color }) => (
                      <div key={title} className="rounded-xl overflow-hidden" style={{ backgroundColor:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)' }}>
                        <div className="px-2.5 pt-2 pb-1.5 border-b" style={{ borderColor:'rgba(255,255,255,0.06)' }}>
                          <span className="text-[6.5px] font-bold uppercase tracking-widest" style={{ color:'rgba(255,255,255,0.28)' }}>{title}</span>
                        </div>
                        <div className="px-2.5 py-1.5 space-y-[5px]">
                          {rows.map((row,i) => (
                            <div key={row} className="flex items-center gap-1.5">
                              <span className="text-[7.5px] truncate flex-1 font-medium" style={{ color:'rgba(255,255,255,0.58)' }}>{row}</span>
                              <div className="h-[3px] w-8 rounded-full overflow-hidden shrink-0" style={{ backgroundColor:'rgba(255,255,255,0.07)' }}>
                                <div className="h-full rounded-full" style={{ width:`${Math.round((vals[i]/vals[0])*100)}%`, backgroundColor:color }} />
                              </div>
                              <span className="text-[7px] font-mono font-bold tabular-nums" style={{ color:'rgba(255,255,255,0.35)', minWidth:'18px', textAlign:'right' }}>{vals[i]}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Row 2: Browsers / OS / Devices */}
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { title:'Browsers', rows:['Chrome','Safari','Firefox'], vals:[621,298,84],  color:'rgb(77,68,227)' },
                      { title:'OS',       rows:['macOS','Windows','Android'], vals:[445,312,201], color:'rgb(14,165,233)' },
                      { title:'Devices',  rows:['Desktop','Mobile','Tablet'], vals:[589,342,72],  color:'rgb(16,185,129)' },
                    ].map(({ title, rows, vals, color }) => (
                      <div key={title} className="rounded-xl overflow-hidden" style={{ backgroundColor:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)' }}>
                        <div className="px-2.5 pt-2 pb-1.5 border-b" style={{ borderColor:'rgba(255,255,255,0.06)' }}>
                          <span className="text-[6.5px] font-bold uppercase tracking-widest" style={{ color:'rgba(255,255,255,0.28)' }}>{title}</span>
                        </div>
                        <div className="px-2.5 py-1.5 space-y-[5px]">
                          {rows.map((row,i) => (
                            <div key={row} className="flex items-center gap-1.5">
                              <span className="text-[7.5px] truncate flex-1 font-medium" style={{ color:'rgba(255,255,255,0.58)' }}>{row}</span>
                              <div className="h-[3px] w-8 rounded-full overflow-hidden shrink-0" style={{ backgroundColor:'rgba(255,255,255,0.07)' }}>
                                <div className="h-full rounded-full" style={{ width:`${Math.round((vals[i]/vals[0])*100)}%`, backgroundColor:color }} />
                              </div>
                              <span className="text-[7px] font-mono font-bold tabular-nums" style={{ color:'rgba(255,255,255,0.35)', minWidth:'18px', textAlign:'right' }}>{vals[i]}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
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
                { href: '/tos',              label: 'Terms' },
                { href: '/refund-policy',    label: 'Refund Policy' },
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
