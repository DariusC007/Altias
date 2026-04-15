import Link from 'next/link'
import { ArrowLeft, ChevronRight, Mail, XCircle } from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'

export const metadata = {
  title: 'Refund Policy — Altias',
  description: 'Altias operates a no-refund policy. Subscriptions can be cancelled at any time.',
}

const sections = [
  { id: 'summary',      label: 'Summary' },
  { id: 'no-refunds',   label: 'No refunds' },
  { id: 'cancellation', label: 'Cancellation' },
  { id: 'exceptions',   label: 'Exceptions' },
  { id: 'contact',      label: 'Contact' },
]

export default function RefundPolicyPage() {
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
          <nav className="hidden lg:flex items-center gap-0.5 overflow-x-auto">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="text-xs font-medium text-on-surface-variant hover:text-foreground px-2.5 py-1 rounded-md hover:bg-surface-container transition-colors whitespace-nowrap"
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
        <div className="absolute inset-0 bg-[radial-gradient(hsl(210_33%_98%/0.06)_1px,transparent_1px)] bg-[size:24px_24px]" />

        <div className="max-w-4xl mx-auto px-6 pt-20 pb-0 relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-white/30 text-xs font-medium mb-12">
            <Link href="/" className="hover:text-white/60 transition-colors">Altias</Link>
            <span>/</span>
            <span className="text-white/60">Refund Policy</span>
          </div>

          {/* Headline block */}
          <div className="relative mb-10">
            <div
              className="absolute -top-8 -right-4 sm:-right-8 font-bold leading-none text-white/[0.04] select-none pointer-events-none uppercase"
              style={{ fontSize: 'clamp(5rem, 18vw, 12rem)', letterSpacing: '-0.04em' }}
              aria-hidden="true"
            >
              REFUNDS
            </div>

            <h1 className="text-5xl sm:text-7xl font-bold text-white tracking-tight leading-[1.05] mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 relative z-10">
              No refunds.<br />
              <span className="text-primary">Cancel anytime.</span>
            </h1>
            <p className="text-white/55 text-lg max-w-lg leading-relaxed animate-in fade-in duration-700 delay-200 relative z-10">
              All Altias subscriptions are non-refundable. You can cancel at any time and keep access until the end of your billing period.
            </p>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm mb-12 animate-in fade-in duration-700 delay-300">
            <span className="text-white/30">Version 1.0 · Effective April 12, 2026</span>
            <Link href="/tos" className="flex items-center gap-1.5 text-white/50 hover:text-white transition-colors">
              Terms of Service <ChevronRight className="w-3 h-3" />
            </Link>
            <Link href="/privacy" className="flex items-center gap-1.5 text-white/50 hover:text-white transition-colors">
              Privacy Policy <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Key facts strip */}
        <div className="border-t border-white/10">
          <div className="max-w-4xl mx-auto px-6 py-5 flex flex-wrap items-center gap-2.5">
            <span className="text-[10px] font-bold text-white/25 uppercase tracking-widest mr-1">Key facts:</span>
            {[
              'All sales are final',
              'Cancel anytime from the portal',
              'Access until period ends',
            ].map((item, i) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-white/70 text-xs font-semibold border border-white/10"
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

      {/* ── TL;DR ── */}
      <section id="summary" className="py-14 border-b border-border/15 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-7">The short version</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              'Payments are non-refundable once processed.',
              'Cancel at any time — no questions asked.',
              'You keep access until the billing period ends.',
              'Cancelling stops future charges immediately.',
              'No partial refunds for unused time.',
              'Disputes are handled under Stripe\'s policies.',
            ].map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 px-4 py-4 rounded-xl border border-border/10 bg-surface-container-lowest hover:border-primary/20 transition-colors"
              >
                <div className="w-5 h-5 rounded-full bg-primary-container flex items-center justify-center shrink-0 mt-px">
                  <XCircle className="w-3 h-3 text-primary" />
                </div>
                <span className="text-sm font-semibold text-foreground leading-snug">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <main className="max-w-3xl mx-auto px-6 pb-32">

        {/* 1 — No refunds */}
        <div id="no-refunds" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/15 tabular-nums leading-none select-none">1</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">No refunds</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p>
              <strong className="text-foreground">1.1</strong> All payments made to Altias are <strong className="text-foreground">final and non-refundable</strong>. This applies to both monthly and yearly subscription plans, regardless of when in the billing cycle you cancel or how much of the period you have used.
            </p>
            <p>
              <strong className="text-foreground">1.2</strong> By subscribing to Altias, you acknowledge and agree that you will not receive a refund for any reason, including but not limited to: dissatisfaction with the Service, accidental purchase, or non-use of your account.
            </p>
            <p>
              <strong className="text-foreground">1.3</strong> No partial refunds are issued for unused time remaining in a billing period after cancellation.
            </p>
          </div>
          <div className="mt-6 border-l-[3px] border-primary/50 pl-4 py-1">
            <p className="text-sm text-on-surface-variant leading-relaxed">
              <strong className="text-foreground">Why?</strong> Altias is a software service with infrastructure costs that begin the moment your subscription starts. Our no-refund policy allows us to keep pricing simple and fair for everyone.
            </p>
          </div>
        </div>

        {/* 2 — Cancellation */}
        <div id="cancellation" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/15 tabular-nums leading-none select-none">2</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Cancellation</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p>
              <strong className="text-foreground">2.1</strong> You may cancel your subscription at any time by visiting the Stripe Customer Portal, accessible from your <Link href="/billing" className="text-primary hover:underline">Billing page</Link>. No action is required from Altias — cancellation takes effect immediately within Stripe.
            </p>
            <p>
              <strong className="text-foreground">2.2</strong> After cancellation, your subscription will not renew at the end of the current billing period. You will retain full access to Altias until the period you have already paid for expires.
            </p>
            <p>
              <strong className="text-foreground">2.3</strong> Once the billing period ends, your account will be downgraded and access to the analytics dashboard and associated features will be removed. Your sites and their historical data are retained for 30 days, after which they are permanently deleted.
            </p>
          </div>
        </div>

        {/* 3 — Exceptions */}
        <div id="exceptions" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/15 tabular-nums leading-none select-none">3</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Exceptions</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p>
              <strong className="text-foreground">3.1 Legal requirements.</strong> Where applicable law in your jurisdiction mandates a right to a refund (such as the EU 14-day cooling-off period for digital services), we will honour that right to the extent required. Please contact us at <a href="mailto:support@altias.io" className="text-primary hover:underline">support@altias.io</a> within the legally required window.
            </p>
            <p>
              <strong className="text-foreground">3.2 Billing errors.</strong> If you were charged incorrectly due to a technical error on our part (e.g. duplicate charge), contact us and we will investigate and issue a correction where warranted.
            </p>
            <p>
              <strong className="text-foreground">3.3 Chargebacks.</strong> If you initiate a chargeback or payment dispute through your bank or card issuer, your account may be suspended pending resolution. We encourage you to contact us first — most issues can be resolved faster this way.
            </p>
          </div>
        </div>

        {/* 4 — Contact */}
        <div id="contact" className="pt-14 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/15 tabular-nums leading-none select-none">4</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Contact</h2>
          </div>
          <p className="text-on-surface-variant leading-relaxed mb-8 max-w-xl">
            If you believe you qualify for an exception or have a billing question, reach out. We respond within 72 hours.
          </p>
          <div className="flex items-center gap-4 p-5 rounded-xl bg-surface-container-lowest border border-border/10">
            <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">Altias support</p>
              <a href="mailto:support@altias.io" className="text-sm text-primary hover:text-primary-dim transition-colors font-mono">
                support@altias.io
              </a>
            </div>
          </div>
        </div>

      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-surface-container py-8 px-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 text-on-surface-variant hover:text-foreground transition-colors">
            <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-primary" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18M7 16l4-4 4 4 4-8" />
            </svg>
            <span className="text-sm font-semibold">Altias</span>
          </Link>
          <p className="text-xs text-on-surface-variant">© 2026 Altias · Version 1.0 · Effective April 12, 2026</p>
          <div className="flex items-center gap-5">
            <Link href="/tos" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">Terms</Link>
            <Link href="/privacy" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">Privacy</Link>
            <Link href="/dpa" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">DPA</Link>
          </div>
        </div>
      </footer>

    </div>
  )
}
