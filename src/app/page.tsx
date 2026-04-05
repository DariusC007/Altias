import Link from 'next/link'
import { ArrowRight, BarChart2, Shield, Zap, Activity, Globe, Eye, Lock, CheckCircle2, XCircle, TrendingUp, Users, MousePointerClick } from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary-container selection:text-on-primary-container flex flex-col font-sans overflow-x-hidden">

      {/* Navigation */}
      <header className="absolute top-0 w-full z-50">
        <nav className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-primary" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18M7 16l4-4 4 4 4-8" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">Altias</span>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle compact />
            <Link href="/login" className="text-sm font-semibold text-on-surface-variant hover:text-foreground transition-colors hidden sm:block">
              Log in
            </Link>
            <Link href="/register" className="text-sm font-semibold bg-surface-container-high hover:bg-surface-container-highest text-foreground px-5 py-2.5 rounded-lg transition-colors">
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      <main className="flex-1 flex flex-col">

        {/* ── Hero ── */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-24 px-6 flex flex-col items-center text-center">
          <div className="relative z-10 max-w-4xl mx-auto space-y-8 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest shadow-ambient border border-border/10 text-xs font-semibold text-primary tracking-wide uppercase mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span className="flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse"></span>
              Privacy-first analytics
            </div>

            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-foreground leading-[1.05] animate-in fade-in slide-in-from-bottom-6 duration-1000">
              Analytics without <br className="hidden sm:block" /> the clutter.
            </h1>

            <p className="text-lg sm:text-xl text-on-surface-variant max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
              Altias gives you clear, honest web analytics — no cookies, no fingerprinting, no personal data collected. Paste one script tag and see exactly how people use your site.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-6 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
              <Link
                href="/register"
                className="bg-primary text-primary-foreground px-8 py-3.5 rounded-xl font-semibold hover:bg-primary-dim active:scale-[0.98] transition-all duration-200 shadow-ambient flex items-center justify-center gap-2 group"
              >
                Start free — no card required
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/login"
                className="bg-transparent text-foreground px-8 py-3.5 rounded-xl font-semibold hover:bg-surface-container active:scale-[0.98] transition-all duration-200 flex items-center justify-center"
              >
                View live demo
              </Link>
            </div>
          </div>

          {/* Dashboard Mockup */}
          <div className="relative z-10 w-full max-w-5xl mx-auto mt-24 pt-10 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
            <div className="relative w-full aspect-[16/9] rounded-xl bg-surface-container-low shadow-ambient flex flex-col p-4 sm:p-8">
              <div className="flex-1 bg-surface-container-lowest rounded-lg shadow-sm border border-border/10 flex flex-col overflow-hidden">
                <div className="h-16 border-b border-surface-container flex items-center px-6 gap-6 bg-surface-container-lowest">
                  <div className="text-lg font-semibold tracking-tight text-foreground">Overview</div>
                  <div className="text-sm font-medium text-on-surface-variant">Acquisition</div>
                  <div className="text-sm font-medium text-on-surface-variant">Behavior</div>
                </div>
                <div className="flex-1 p-6 md:p-10 flex flex-col gap-8 bg-surface-container-lowest">
                  <div className="flex justify-between items-end">
                    <div className="space-y-1 text-left">
                      <p className="text-sm font-semibold text-on-surface-variant tracking-wide">TOTAL VISITORS</p>
                      <p className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground">24,592</p>
                    </div>
                    <div className="hidden sm:flex px-3 py-1.5 bg-secondary-container text-on-secondary-container rounded-md text-sm font-semibold items-center gap-1">
                      <Activity className="w-4 h-4" /> +14.5%
                    </div>
                  </div>
                  <div className="flex-1 w-full bg-surface relative flex items-end">
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-50"></div>
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-1 h-[80%] pb-0">
                      {[40, 20, 60, 45, 80, 55, 90, 70, 85, 45, 60, 100].map((h, i) => (
                        <div key={i} className="flex-1 bg-primary/20 rounded-t-sm" style={{ height: `${h}%` }}></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Social Proof Bar ── */}
        <section className="py-10 border-y border-surface-container bg-surface-container-lowest">
          <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {[
              { value: '3,200+', label: 'Sites tracked' },
              { value: '1.8B', label: 'Pageviews recorded' },
              { value: '< 1 KB', label: 'Script size' },
              { value: 'GDPR', label: 'Compliant by design' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">{stat.value}</span>
                <span className="text-sm font-medium text-on-surface-variant">{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── How it works ── */}
        <section className="py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="mb-16 text-center">
              <p className="text-xs font-bold tracking-widest text-primary uppercase mb-4">Setup in minutes</p>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground">Up and running in three steps</h2>
            </div>

            <div className="relative">
              {/* Connector line */}
              <div className="absolute left-6 top-10 bottom-10 w-px bg-gradient-to-b from-primary/30 via-primary/10 to-transparent hidden sm:block" />

              <div className="space-y-12">
                {[
                  {
                    step: '01',
                    title: 'Create your account & add a site',
                    desc: 'Register in seconds. Enter your site\'s name and domain — no payment required to start.',
                    icon: <Globe className="w-5 h-5 text-primary" />,
                  },
                  {
                    step: '02',
                    title: 'Paste one script tag',
                    desc: 'Copy the lightweight snippet from your settings page and drop it into your HTML. That\'s it.',
                    icon: <MousePointerClick className="w-5 h-5 text-primary" />,
                    code: true,
                  },
                  {
                    step: '03',
                    title: 'Watch your data come in',
                    desc: 'Pageviews, unique visitors, top pages, referrers, and geographic breakdown — live in your dashboard.',
                    icon: <TrendingUp className="w-5 h-5 text-primary" />,
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-8 items-start sm:pl-16 relative">
                    <div className="absolute left-0 top-0 hidden sm:flex w-12 h-12 rounded-full bg-primary-container items-center justify-center shrink-0 z-10">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-bold text-on-surface-variant tracking-widest">{item.step}</span>
                        <h3 className="text-xl font-bold tracking-tight text-foreground">{item.title}</h3>
                      </div>
                      <p className="text-on-surface-variant leading-relaxed mb-4">{item.desc}</p>
                      {item.code && (
                        <div className="bg-surface-container rounded-lg border border-border/10 px-5 py-4 font-mono text-sm text-on-surface-variant overflow-x-auto">
                          <span className="text-primary/70">{'<'}script</span>
                          <span className="text-foreground"> src</span>
                          <span className="text-on-surface-variant">="</span>
                          <span className="text-primary">https://altias.vercel.app/track.js</span>
                          <span className="text-on-surface-variant">"</span>
                          <span className="text-foreground"> data-site</span>
                          <span className="text-on-surface-variant">="</span>
                          <span className="text-primary">YOUR_SITE_ID</span>
                          <span className="text-on-surface-variant">"</span>
                          <span className="text-foreground"> defer</span>
                          <span className="text-primary/70">{'>'}</span>
                          <span className="text-primary/70">{'</'}script{'>'}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Features deep-dive ── */}
        <section className="py-24 bg-surface-container-lowest border-t border-surface-container">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-16 text-center">
              <p className="text-xs font-bold tracking-widest text-primary uppercase mb-4">What you get</p>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground">Everything you need. Nothing you don't.</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: <Shield className="w-5 h-5 text-primary" />,
                  title: 'No cookies, ever',
                  desc: 'Altias never writes a cookie. Visitors are identified by a daily-rotating hash — precise enough for analytics, impossible to trace back to an individual.',
                },
                {
                  icon: <Zap className="w-5 h-5 text-primary" />,
                  title: 'Sub-kilobyte script',
                  desc: 'The tracking snippet is under 1 KB. It loads async, deferred, and never blocks your page render or hurts your Core Web Vitals.',
                },
                {
                  icon: <BarChart2 className="w-5 h-5 text-primary" />,
                  title: 'Calm, focused dashboard',
                  desc: 'One screen with the numbers that matter: unique visitors, pageviews, bounce rate, top pages, top referrers, and a 30-day trend chart.',
                },
                {
                  icon: <Globe className="w-5 h-5 text-primary" />,
                  title: 'Geographic breakdown',
                  desc: 'See which countries your visitors come from — resolved server-side from the request IP. No third-party geolocation SDKs involved.',
                },
                {
                  icon: <Users className="w-5 h-5 text-primary" />,
                  title: 'Unique visitor counts',
                  desc: 'A stable session hash per device gives you accurate unique visitor counts across arbitrary date ranges — without ever storing personal data.',
                },
                {
                  icon: <Lock className="w-5 h-5 text-primary" />,
                  title: 'GDPR & CCPA ready',
                  desc: 'Because no personal data is collected and no cookies are set, Altias is compliant with GDPR, CCPA, and PECR out of the box. No consent banner needed.',
                },
              ].map((feature) => (
                <div key={feature.title} className="flex flex-col p-6 rounded-xl bg-surface-container-low border border-border/10 hover:border-primary/20 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center mb-5">
                    {feature.icon}
                  </div>
                  <h3 className="text-base font-bold mb-2 tracking-tight text-foreground">{feature.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── What you can see ── */}
        <section className="py-24 px-6 border-t border-surface-container">
          <div className="max-w-5xl mx-auto">
            <div className="mb-16 text-center">
              <p className="text-xs font-bold tracking-widest text-primary uppercase mb-4">The dashboard</p>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground">Every metric that matters</h2>
              <p className="mt-4 text-on-surface-variant max-w-xl mx-auto">Your dashboard surfaces six core dimensions of your site traffic. No premium tier required — it's all there from day one.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { metric: 'Unique Visitors', detail: 'Deduplicated per day & per date range via session hash', icon: <Users className="w-4 h-4" /> },
                { metric: 'Pageviews', detail: 'Total requests tracked — includes repeat visits', icon: <Eye className="w-4 h-4" /> },
                { metric: 'Bounce Rate', detail: 'Single-page sessions as % of total, computed from visitor hash', icon: <TrendingUp className="w-4 h-4" /> },
                { metric: 'Top Pages', detail: 'Which URLs receive the most traffic, ranked by pageview count', icon: <BarChart2 className="w-4 h-4" /> },
                { metric: 'Top Referrers', detail: 'Where visitors come from — search, social, direct, or other sites', icon: <Globe className="w-4 h-4" /> },
                { metric: 'Countries', detail: 'Geographic distribution resolved at the edge from request IP', icon: <Globe className="w-4 h-4" /> },
              ].map((item) => (
                <div key={item.metric} className="flex items-start gap-4 p-5 rounded-xl bg-surface-container-lowest border border-border/10">
                  <div className="w-8 h-8 rounded-md bg-primary-container flex items-center justify-center shrink-0 text-primary">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-bold text-foreground text-sm tracking-tight">{item.metric}</p>
                    <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Privacy Comparison ── */}
        <section className="py-24 bg-surface-container-lowest border-t border-surface-container px-6">
          <div className="max-w-3xl mx-auto">
            <div className="mb-12 text-center">
              <p className="text-xs font-bold tracking-widest text-primary uppercase mb-4">Why switch</p>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground">A different kind of analytics</h2>
            </div>

            <div className="rounded-xl border border-border/10 overflow-hidden">
              <div className="grid grid-cols-3 bg-surface-container text-xs font-bold tracking-widest uppercase text-on-surface-variant">
                <div className="px-5 py-3">Feature</div>
                <div className="px-5 py-3 text-center border-l border-border/10">Altias</div>
                <div className="px-5 py-3 text-center border-l border-border/10">Google Analytics</div>
              </div>
              {[
                ['Cookies set', true, false],
                ['GDPR compliant without consent', true, false],
                ['Script under 1 KB', true, false],
                ['Data sold to third parties', false, true],
                ['Requires consent banner', false, true],
                ['Simple, focused UI', true, false],
                ['Open data — yours only', true, false],
              ].map(([label, altias, ga]) => (
                <div key={String(label)} className="grid grid-cols-3 border-t border-border/10 text-sm">
                  <div className="px-5 py-3.5 font-medium text-foreground">{label}</div>
                  <div className="px-5 py-3.5 flex justify-center border-l border-border/10">
                    {altias
                      ? <CheckCircle2 className="w-4 h-4 text-primary" />
                      : <XCircle className="w-4 h-4 text-on-surface-variant/40" />}
                  </div>
                  <div className="px-5 py-3.5 flex justify-center border-l border-border/10">
                    {ga
                      ? <CheckCircle2 className="w-4 h-4 text-on-surface-variant/40" />
                      : <XCircle className="w-4 h-4 text-on-surface-variant/40" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="py-32 px-6 border-t border-surface-container">
          <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-8">
            <div className="w-14 h-14 rounded-2xl bg-primary-container flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7 text-primary" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18M7 16l4-4 4 4 4-8" />
              </svg>
            </div>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground leading-tight">
              Know your audience.<br />Respect their privacy.
            </h2>
            <p className="text-on-surface-variant text-lg max-w-md leading-relaxed">
              Altias is free to start. Add your first site in under two minutes and get honest data without the surveillance.
            </p>
            <Link
              href="/register"
              className="bg-primary text-primary-foreground px-10 py-4 rounded-xl font-semibold text-base hover:bg-primary-dim active:scale-[0.98] transition-all duration-200 shadow-ambient flex items-center gap-2 group"
            >
              Create your free account
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <p className="text-xs text-on-surface-variant">No credit card required · Cancel any time · Your data stays yours</p>
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="border-t border-surface-container py-8 px-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-primary" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18M7 16l4-4 4 4 4-8" />
              </svg>
              <span className="text-sm font-semibold text-on-surface-variant">Altias</span>
            </div>
            <p className="text-xs text-on-surface-variant">Privacy-first analytics · No cookies · GDPR compliant</p>
            <div className="flex items-center gap-6">
              <Link href="/login" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">Log in</Link>
              <Link href="/register" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">Register</Link>
              <Link href="/privacy" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">Privacy</Link>
              <Link href="/dpa" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">DPA</Link>
            </div>
          </div>
        </footer>

      </main>
    </div>
  )
}
