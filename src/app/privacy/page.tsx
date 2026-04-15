import Link from 'next/link'
import { ArrowLeft, ExternalLink, CheckCircle2, XCircle, ChevronRight, Mail } from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'

export const metadata = {
  title: 'Privacy Policy',
  description: 'How Altias handles your data — and your visitors\' data. Short answer: we barely collect any.',
}

const sections = [
  { id: 'collected',     label: 'What we collect' },
  { id: 'not-collected', label: "What we don't" },
  { id: 'usage',         label: 'How we use it' },
  { id: 'retention',     label: 'Retention' },
  { id: 'rights',        label: 'Your rights' },
  { id: 'contact',       label: 'Contact' },
]

const dataPoints = [
  {
    field: 'Page URL',
    example: '/blog/my-post',
    why: 'To show which pages receive the most traffic.',
  },
  {
    field: 'Referrer URL',
    example: 'https://twitter.com',
    why: 'To show where your traffic comes from.',
  },
  {
    field: 'Country',
    example: 'RO',
    why: 'Derived server-side from your IP. The raw IP is never stored.',
  },
  {
    field: 'Visitor hash',
    example: 'SHA-256(ip·ua·date·site)',
    why: 'Resets daily. Used for bounce rate. Cannot be reversed.',
  },
  {
    field: 'Session hash',
    example: 'SHA-256(ip·ua·site)',
    why: 'Stable per device. Counts unique visitors. Cannot be reversed.',
  },
  {
    field: 'Timestamp',
    example: '2026-04-05 14:32 UTC',
    why: 'To build the pageview trend chart in your dashboard.',
  },
]

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden">

      {/* ── Sticky nav ── */}
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border/20">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold text-on-surface-variant hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span className="flex items-center gap-2">
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-primary" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18M7 16l4-4 4 4 4-8" />
              </svg>
              Altias
            </span>
          </Link>
          <nav className="hidden lg:flex items-center gap-1">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="text-xs font-medium text-on-surface-variant hover:text-foreground px-2.5 py-1 rounded-md hover:bg-surface-container transition-colors"
              >
                {s.label}
              </a>
            ))}
          </nav>
          <ThemeToggle compact />
        </div>
      </header>

      {/* ── Hero — always dark ── */}
      <section className="bg-[hsl(200_15%_7%)] relative overflow-hidden">
        {/* Subtle dot grid */}
        <div className="absolute inset-0 bg-[radial-gradient(hsl(210_33%_98%/0.06)_1px,transparent_1px)] bg-[size:24px_24px]" />

        <div className="max-w-4xl mx-auto px-6 pt-20 pb-0 relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-white/30 text-xs font-medium mb-12">
            <Link href="/" className="hover:text-white/60 transition-colors">Altias</Link>
            <span>/</span>
            <span className="text-white/60">Privacy Policy</span>
          </div>

          {/* Headline block */}
          <div className="relative mb-10">
            {/* Decorative "6" */}
            <div
              className="absolute -top-10 -right-4 sm:-right-8 font-bold leading-none text-white/5 select-none pointer-events-none tabular-nums"
              style={{ fontSize: 'clamp(8rem, 22vw, 16rem)' }}
              aria-hidden="true"
            >
              6
            </div>

            <h1 className="text-5xl sm:text-7xl font-bold text-white tracking-tight leading-[1.05] mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 relative z-10">
              We collect<br />
              <span className="text-primary">6 data points.</span>
            </h1>
            <p className="text-white/55 text-lg max-w-lg leading-relaxed animate-in fade-in duration-700 delay-200 relative z-10">
              Here's exactly what they are, why we need each one, and what we'll never touch. No surprises. No buried clauses.
            </p>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm mb-12 animate-in fade-in duration-700 delay-300">
            <span className="text-white/30">Updated April 5, 2026</span>
            <Link href="/privacy/visitors" className="flex items-center gap-1.5 text-white/50 hover:text-white transition-colors">
              Visitor Notice <ExternalLink className="w-3 h-3" />
            </Link>
            <Link href="/dpa" className="flex items-center gap-1.5 text-white/50 hover:text-white transition-colors">
              Data Processing Agreement <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Data chips strip — inside hero, bottom */}
        <div className="border-t border-white/10">
          <div className="max-w-4xl mx-auto px-6 py-5 flex flex-wrap items-center gap-2.5">
            <span className="text-[10px] font-bold text-white/25 uppercase tracking-widest mr-1">Collected:</span>
            {['Page URL', 'Referrer', 'Country', 'Visitor hash', 'Session hash', 'Timestamp'].map((item, i: number) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/8 text-white/70 text-xs font-semibold border border-white/10"
                style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
              >
                <span className="w-3.5 h-3.5 rounded-full bg-primary flex items-center justify-center text-[8px] font-bold text-white shrink-0">
                  {i + 1}
                </span>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── TL;DR commitments ── */}
      <section className="py-14 border-b border-border/15">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-7">The short version</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              'No tracking cookies, ever.',
              'No raw IP addresses stored.',
              'Only aggregate analytics data.',
              'Never sold or shared.',
              'No consent banner needed.',
              'Delete everything, anytime.',
            ].map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 px-4 py-4 rounded-xl border border-border/10 bg-surface-container-lowest hover:border-primary/20 transition-colors"
              >
                <div className="w-5 h-5 rounded-full bg-primary-container flex items-center justify-center shrink-0 mt-px">
                  <CheckCircle2 className="w-3 h-3 text-primary" />
                </div>
                <span className="text-sm font-semibold text-foreground leading-snug">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Data manifest table ── */}
      <section id="collected" className="py-16 border-b border-border/15 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Data manifest</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">What we collect</h2>
            </div>
            <span className="text-6xl font-bold text-primary/15 leading-none tabular-nums select-none">6</span>
          </div>

          {/* Table */}
          <div className="rounded-xl border border-border/15 overflow-hidden">
            <div className="hidden sm:grid grid-cols-[160px_1fr_1.6fr] bg-surface-container px-5 py-3 border-b border-border/15">
              {['Field', 'Example value', 'Why we need it'].map((h) => (
                <span key={h} className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">{h}</span>
              ))}
            </div>
            {dataPoints.map((row, i) => (
              <div
                key={row.field}
                className={`sm:grid sm:grid-cols-[160px_1fr_1.6fr] px-5 py-4 border-b border-border/10 last:border-0 gap-4 items-start ${i % 2 === 0 ? 'bg-background' : 'bg-surface-container-lowest'}`}
              >
                <span className="block font-bold text-foreground text-sm mb-1 sm:mb-0 sm:pt-0.5">{row.field}</span>
                <code className="block font-mono text-xs text-primary bg-primary-container/60 px-2 py-1 rounded w-fit mb-2 sm:mb-0">
                  {row.example}
                </code>
                <span className="block text-sm text-on-surface-variant leading-relaxed">{row.why}</span>
              </div>
            ))}
          </div>

          {/* IP callout */}
          <div className="mt-5 border-l-[3px] border-primary/50 pl-4 py-1">
            <p className="text-sm text-on-surface-variant leading-relaxed">
              <strong className="text-foreground">On IP addresses:</strong> Used in-memory to derive country and compute the two hashes. Never written to our database or server logs.
            </p>
          </div>

          {/* Auth & billing callout */}
          <div className="mt-4 space-y-3">
            <div className="px-4 py-4 rounded-xl bg-surface-container-lowest border border-border/10 text-sm text-on-surface-variant leading-relaxed">
              <strong className="text-foreground">Account &amp; session data:</strong> When you log in to the Altias dashboard, a strictly-necessary session cookie is set to keep you authenticated. This cookie contains no tracking data and is never used for advertising or analytics. It expires when you sign out or after 7 days of inactivity.
            </div>
            <div className="px-4 py-4 rounded-xl bg-surface-container-lowest border border-border/10 text-sm text-on-surface-variant leading-relaxed">
              <strong className="text-foreground">Payment data:</strong> Billing is handled entirely by <strong className="text-foreground">Stripe</strong>. Altias never sees or stores your card details. When you subscribe, Stripe collects and processes your payment information under their own <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Privacy Policy</a>. We receive only a customer ID and subscription status from Stripe.
            </div>
          </div>
        </div>
      </section>

      {/* ── What we DON'T collect — primary accent, full-bleed ── */}
      <section id="not-collected" className="bg-primary scroll-mt-20">
        <div className="max-w-4xl mx-auto px-6 py-16 sm:py-20">
          <p className="text-primary-foreground/50 text-xs font-bold uppercase tracking-widest mb-4">Never. Not once.</p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-primary-foreground mb-10 leading-tight">
            What we'll never<br className="hidden sm:block" /> know about you.
          </h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {[
              'Your IP address',
              'Cookies of any kind',
              'Your name or email',
              'Device fingerprints',
              'Screen size or hardware',
              'Mouse movements or clicks',
              'Cross-site tracking',
              'Advertising identifiers',
              'Browser storage data',
              'Social media profiles',
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-primary-foreground/70 border border-primary-foreground/10"
                style={{ backgroundColor: 'rgba(0,0,0,0.15)' }}
              >
                <XCircle className="w-4 h-4 text-primary-foreground/35 shrink-0" />
                <span className="line-through decoration-primary-foreground/30">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How we use it ── */}
      <section id="usage" className="py-16 border-b border-border/15 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Purpose</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-10">How we use the data</h2>

          {/* Pull quote */}
          <blockquote className="text-2xl sm:text-3xl font-bold text-foreground border-l-4 border-primary pl-6 mb-10 leading-snug">
            It powers your dashboard.<br />
            <span className="text-on-surface-variant font-normal text-xl">That's all.</span>
          </blockquote>

          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p>
              Data collected through the Altias snippet is used <strong className="text-foreground">exclusively</strong> to
              populate the analytics dashboard for the website owner who placed the snippet. It is used for no other purpose.
            </p>
            <p>
              Specifically: unique visitor counts, total pageviews, bounce rate, top pages, top referrers, geographic
              breakdown by country, and a daily pageview trend chart.
            </p>
            <p>
              We do <strong className="text-foreground">not</strong> sell, rent, share, or transfer any data to third
              parties — including advertisers, data brokers, or analytics aggregators. We do not profile visitors or
              serve targeted advertising.
            </p>
          </div>

          <div className="mt-8 px-5 py-4 rounded-xl bg-surface-container-lowest border border-border/10 border-l-[3px] border-l-primary/40">
            <p className="text-sm text-on-surface-variant leading-relaxed">
              <strong className="text-foreground">GDPR Art. 6 basis:</strong> Legitimate interest (Art. 6(1)(f)). Because
              no personal data is collected, the impact on data subjects is negligible and no consent is required for
              the tracking script itself.
            </p>
          </div>
        </div>
      </section>

      {/* ── Retention — timeline ── */}
      <section id="retention" className="py-16 bg-surface-container-lowest border-b border-border/15 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">How long we keep it</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-12">Data retention</h2>

          <div className="space-y-0">
            {[
              {
                state: 'Active site',
                desc: 'Pageview records are retained indefinitely so you can view historical trends. Records are linked to a site ID — never to a person.',
                badge: null,
              },
              {
                state: 'You delete a site',
                desc: 'All pageview records for that site are permanently removed from our database immediately.',
                badge: 'Instant, no grace period',
              },
              {
                state: 'You delete your account',
                desc: 'All sites and their associated records are deleted with your account. No backup retains your data after deletion.',
                badge: 'Everything, permanently',
              },
            ].map((item, i) => (
              <div key={item.state} className="flex gap-5 sm:gap-8">
                {/* Connector */}
                <div className="flex flex-col items-center shrink-0">
                  <div className="w-9 h-9 rounded-full bg-primary-container border-2 border-primary/25 flex items-center justify-center text-xs font-bold text-primary">
                    {i + 1}
                  </div>
                  {i < 2 && <div className="w-px flex-1 bg-gradient-to-b from-primary/20 to-transparent my-1.5 min-h-[2rem]" />}
                </div>
                {/* Body */}
                <div className={`pb-10 ${i === 2 ? 'pb-0' : ''}`}>
                  <p className="font-bold text-foreground mb-1">{item.state}</p>
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-2">{item.desc}</p>
                  {item.badge && (
                    <span className="inline-block text-xs font-bold text-primary bg-primary-container px-3 py-1 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Your rights ── */}
      <section id="rights" className="py-16 border-b border-border/15 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">GDPR &amp; CCPA</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">Your rights</h2>
          <p className="text-on-surface-variant mb-10 max-w-xl">
            As an Altias account holder, these rights apply to the personal data we hold about you: email, hashed password, and site list.
          </p>

          <div className="space-y-2">
            {[
              {
                right: 'Right of access',
                desc: 'Request a copy of all personal data we hold about your Altias account.',
              },
              {
                right: 'Right to erasure',
                desc: 'Delete your account at any time from dashboard settings. All associated data removed immediately.',
              },
              {
                right: 'Right to rectification',
                desc: 'Update your account details (email) from your account settings at any time.',
              },
              {
                right: 'Right to object',
                desc: 'Object to processing by deleting your account or contacting us directly.',
              },
              {
                right: 'Right to portability',
                desc: 'Contact us for a CSV export of your site analytics data.',
              },
            ].map((item) => (
              <div
                key={item.right}
                className="flex items-start gap-4 p-5 rounded-xl bg-surface-container-lowest border border-border/10 hover:border-primary/25 transition-colors group"
              >
                <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-1 group-hover:translate-x-0.5 transition-transform" />
                <div>
                  <p className="font-bold text-foreground text-sm mb-0.5">{item.right}</p>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-xl bg-surface-container border border-border/10 text-sm text-on-surface-variant leading-relaxed">
            <strong className="text-foreground">Visitors to tracked sites:</strong> Because tracking uses irreversible hashes
            and we never store personal identifiers, there is no personal data to exercise rights over. This is by design.
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="py-28 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-6 flex flex-col items-center text-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-primary-container flex items-center justify-center mb-2">
            <Mail className="w-6 h-6 text-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">Questions?</h2>
          <p className="text-on-surface-variant max-w-sm leading-relaxed">
            About this policy, exercising your rights, or reporting a privacy concern — reach us directly.
          </p>
          <a
            href="mailto:privacy@altias.app"
            className="text-xl sm:text-2xl font-bold text-primary hover:text-primary-dim transition-colors font-mono tracking-tight mt-2"
          >
            privacy@altias.app
          </a>
          <p className="text-sm text-on-surface-variant">We respond within 72 hours.</p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-surface-container py-8 px-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 text-on-surface-variant hover:text-foreground transition-colors">
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-primary" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18M7 16l4-4 4 4 4-8" />
            </svg>
            <span className="text-sm font-semibold">Altias</span>
          </Link>
          <p className="text-xs text-on-surface-variant">© 2026 Altias · Privacy-first analytics</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy/visitors" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">Visitor Notice</Link>
            <Link href="/dpa" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">DPA</Link>
            <Link href="/tos" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">Terms</Link>
            <Link href="/refund-policy" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">Refund Policy</Link>
            <Link href="/login" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">Log in</Link>
          </div>
        </div>
      </footer>

    </div>
  )
}
