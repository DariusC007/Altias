import Link from 'next/link'
import { ArrowLeft, ExternalLink, ShieldCheck, ChevronRight, Mail } from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'

export const metadata = {
  title: 'Terms of Service',
  description: 'The terms that govern your use of Altias — written to be read, not buried.',
}

const sections = [
  { id: 'definitions',  label: 'Definitions' },
  { id: 'account',      label: 'Your account' },
  { id: 'acceptable',   label: 'Acceptable use' },
  { id: 'ip',           label: 'Intellectual property' },
  { id: 'disclaimers',  label: 'Disclaimers' },
  { id: 'liability',    label: 'Liability' },
  { id: 'termination',  label: 'Termination' },
  { id: 'changes',      label: 'Changes' },
  { id: 'governing',    label: 'Governing law' },
  { id: 'contact',      label: 'Contact' },
]

const commitments = [
  'No dark patterns or lock-in.',
  'No selling your data to anyone.',
  'Cancel anytime, data deleted on request.',
]

export default function TosPage() {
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
            <span className="text-white/60">Terms of Service</span>
          </div>

          {/* Headline block */}
          <div className="relative mb-10">
            {/* Decorative background word */}
            <div
              className="absolute -top-8 -right-4 sm:-right-8 font-bold leading-none text-white/[0.04] select-none pointer-events-none uppercase"
              style={{ fontSize: 'clamp(5rem, 18vw, 12rem)', letterSpacing: '-0.04em' }}
              aria-hidden="true"
            >
              TERMS
            </div>

            <h1 className="text-5xl sm:text-7xl font-bold text-white tracking-tight leading-[1.05] mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 relative z-10">
              The rules.<br />
              <span className="text-primary">Plain and simple.</span>
            </h1>
            <p className="text-white/55 text-lg max-w-lg leading-relaxed animate-in fade-in duration-700 delay-200 relative z-10">
              These terms govern your use of Altias. We've written them to be readable — not buried in legalese. If something here is unclear, just ask.
            </p>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm mb-12 animate-in fade-in duration-700 delay-300">
            <span className="text-white/30">Version 1.0 · Effective April 11, 2026</span>
            <Link href="/privacy" className="flex items-center gap-1.5 text-white/50 hover:text-white transition-colors">
              Privacy Policy <ExternalLink className="w-3 h-3" />
            </Link>
            <Link href="/dpa" className="flex items-center gap-1.5 text-white/50 hover:text-white transition-colors">
              Data Processing Agreement <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Commitments strip */}
        <div className="border-t border-white/10">
          <div className="max-w-4xl mx-auto px-6 py-5 flex flex-wrap items-center gap-2.5">
            <span className="text-[10px] font-bold text-white/25 uppercase tracking-widest mr-1">Our commitments:</span>
            {commitments.map((item, i) => (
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
      <section className="py-14 border-b border-border/15">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-primary mb-7">The short version</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              'Use Altias only on websites you own or control.',
              'Don\'t abuse the service or try to harm other users.',
              'You own your data. We never claim otherwise.',
              'Pay on time if you\'re on a paid plan.',
              'We can suspend accounts that violate these terms.',
              'We\'ll give notice before material changes.',
            ].map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 px-4 py-4 rounded-xl border border-border/10 bg-surface-container-lowest hover:border-primary/20 transition-colors"
              >
                <div className="w-5 h-5 rounded-full bg-primary-container flex items-center justify-center shrink-0 mt-px">
                  <ShieldCheck className="w-3 h-3 text-primary" />
                </div>
                <span className="text-sm font-semibold text-foreground leading-snug">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <main className="max-w-3xl mx-auto px-6 pb-32">

        {/* 1 — Definitions */}
        <div id="definitions" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/15 tabular-nums leading-none select-none">1</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Definitions</h2>
          </div>
          <div className="space-y-3">
            {[
              { term: '"Altias"',   def: 'The web analytics service operated at altias.io, including the dashboard, tracking script, and all associated APIs.' },
              { term: '"You"',      def: 'The individual or legal entity that has registered an account on Altias.' },
              { term: '"Service"',  def: 'All features, APIs, and interfaces provided by Altias.' },
              { term: '"Content"',  def: 'Analytics data, reports, settings, and any material you upload or generate through the Service.' },
              { term: '"Snippet"',  def: 'The lightweight JavaScript tracking script you embed on your website(s).' },
            ].map((row) => (
              <div key={row.term} className="grid sm:grid-cols-[160px_1fr] gap-2 sm:gap-6 p-5 rounded-xl bg-surface-container-lowest border border-border/10 text-sm">
                <span className="font-bold text-foreground font-mono">{row.term}</span>
                <span className="text-on-surface-variant leading-relaxed">{row.def}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 2 — Your account */}
        <div id="account" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/15 tabular-nums leading-none select-none">2</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Your account</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p><strong className="text-foreground">2.1 Eligibility.</strong> You must be at least 16 years old and capable of entering a legally binding agreement to use Altias. By creating an account you confirm you meet this requirement.</p>
            <p><strong className="text-foreground">2.2 Accuracy.</strong> You agree to provide accurate information when registering and to keep your account details up to date. Accounts created with false information may be suspended.</p>
            <p><strong className="text-foreground">2.3 Security.</strong> You are responsible for maintaining the confidentiality of your login credentials and for all activity that occurs under your account. Notify us immediately at <a href="mailto:support@altias.io" className="text-primary hover:underline">support@altias.io</a> if you suspect unauthorised access.</p>
            <p><strong className="text-foreground">2.4 One account per person.</strong> You may not share your account with others or create multiple accounts to circumvent plan limits or suspensions.</p>
          </div>
        </div>

        {/* 3 — Acceptable use */}
        <div id="acceptable" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/15 tabular-nums leading-none select-none">3</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Acceptable use</h2>
          </div>
          <p className="text-on-surface-variant leading-relaxed mb-6">
            <strong className="text-foreground">3.1</strong> You may use Altias only on websites and applications that you own, operate, or have explicit permission to instrument. Installing the Snippet on third-party websites without their knowledge or consent is prohibited.
          </p>
          <p className="text-on-surface-variant leading-relaxed mb-6">
            <strong className="text-foreground">3.2</strong> The following are expressly prohibited:
          </p>
          <div className="grid sm:grid-cols-2 gap-2 mb-6">
            {[
              'Attempting to reverse-engineer or extract personal data from Altias\'s hashed records.',
              'Using the Service to collect data on minors in violation of COPPA, GDPR-K, or equivalent laws.',
              'Sending artificially inflated or bot-generated traffic to manipulate analytics.',
              'Reselling or sublicensing access to the Service without written agreement.',
              'Using the Service for any unlawful purpose or in violation of applicable regulations.',
              'Probing, scanning, or testing the security of the Altias infrastructure.',
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 px-4 py-3 rounded-lg bg-surface-container-lowest border border-border/10 text-sm text-on-surface-variant"
              >
                <span className="text-destructive mt-0.5 shrink-0 font-bold">✕</span>
                {item}
              </div>
            ))}
          </div>
          <p className="text-on-surface-variant leading-relaxed">
            <strong className="text-foreground">3.3</strong> Altias reserves the right to suspend or terminate accounts that violate this section, with or without prior notice depending on severity.
          </p>
        </div>

        {/* 4 — Intellectual property */}
        <div id="ip" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/15 tabular-nums leading-none select-none">4</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Intellectual property</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p><strong className="text-foreground">4.1 Altias IP.</strong> The Altias platform, including its code, design, trademarks, and documentation, is owned by Altias. These terms do not grant you any right to use Altias's branding or intellectual property beyond what is necessary to use the Service.</p>
            <p><strong className="text-foreground">4.2 Your data.</strong> You own all analytics data collected for your sites. Altias has no claim over it. We process it solely to provide you with the Service, as described in the <Link href="/dpa" className="text-primary hover:underline">Data Processing Agreement</Link>.</p>
            <p><strong className="text-foreground">4.3 Feedback.</strong> If you provide feedback or suggestions about the Service, you grant Altias a non-exclusive, royalty-free licence to use that feedback to improve the Service. You retain no IP rights over incorporated feedback.</p>
          </div>
        </div>

        {/* 5 — Disclaimers */}
        <div id="disclaimers" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/15 tabular-nums leading-none select-none">5</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Disclaimers &amp; warranties</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p><strong className="text-foreground">5.1</strong> Altias is provided <strong className="text-foreground">"as is"</strong> and <strong className="text-foreground">"as available"</strong> without warranties of any kind, express or implied, including warranties of merchantability, fitness for a particular purpose, or non-infringement.</p>
            <p><strong className="text-foreground">5.2</strong> We do not warrant that the Service will be uninterrupted, error-free, or that analytics data will be complete and accurate at all times. Browser ad-blockers and privacy tools may prevent some pageviews from being tracked — this is expected behaviour.</p>
            <p><strong className="text-foreground">5.3</strong> Altias is not responsible for the content of websites on which you install the Snippet, nor for any data privacy obligations you may have toward your own visitors.</p>
          </div>
          <div className="mt-6 border-l-[3px] border-primary/50 pl-4 py-1">
            <p className="text-sm text-on-surface-variant leading-relaxed">
              <strong className="text-foreground">Note:</strong> Some jurisdictions do not allow the exclusion of implied warranties. The above exclusions apply to the maximum extent permitted by applicable law.
            </p>
          </div>
        </div>

        {/* 6 — Limitation of liability */}
        <div id="liability" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/15 tabular-nums leading-none select-none">6</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Limitation of liability</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p><strong className="text-foreground">6.1</strong> To the maximum extent permitted by law, Altias and its operators will not be liable for any indirect, incidental, consequential, or punitive damages arising from your use of or inability to use the Service — including lost profits, lost revenue, or loss of data.</p>
            <p><strong className="text-foreground">6.2</strong> Altias's total cumulative liability to you for any claims arising out of or related to these terms or the Service shall not exceed the greater of (a) the total fees paid by you to Altias in the 12 months preceding the claim, or (b) €50.</p>
            <p><strong className="text-foreground">6.3</strong> You agree to indemnify and hold harmless Altias from any claims, losses, or damages (including legal fees) arising from: your violation of these terms, your use of the Service, or your violation of any third-party rights.</p>
          </div>
        </div>

        {/* 7 — Termination */}
        <div id="termination" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/15 tabular-nums leading-none select-none">7</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Termination</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p><strong className="text-foreground">7.1 By you.</strong> You may delete your account at any time from your dashboard. Upon deletion, all your sites and their associated analytics data are permanently removed immediately. No refunds are issued for unused portions of a billing period on paid plans.</p>
            <p><strong className="text-foreground">7.2 By Altias.</strong> We reserve the right to suspend or terminate your account at any time if you violate these terms, engage in fraudulent activity, or if continued service creates legal or technical risk. We will make reasonable efforts to give advance notice except where immediate action is necessary.</p>
            <p><strong className="text-foreground">7.3 Effect of termination.</strong> Upon termination, your right to use the Service ceases immediately. Sections 4.1, 4.3, 5, 6, and 8 survive termination.</p>
          </div>
        </div>

        {/* 8 — Changes */}
        <div id="changes" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/15 tabular-nums leading-none select-none">8</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Changes to these terms</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p><strong className="text-foreground">8.1</strong> We may update these terms from time to time. For material changes, we will provide at least 30 days' notice by email to your registered address before the new terms take effect.</p>
            <p><strong className="text-foreground">8.2</strong> Continued use of the Service after the effective date of updated terms constitutes your acceptance. If you do not agree to the updated terms, you should delete your account before the effective date.</p>
            <p><strong className="text-foreground">8.3</strong> Non-material changes (e.g. typo fixes, clarifications that do not alter rights or obligations) may be made without notice and take effect immediately.</p>
          </div>
        </div>

        {/* 9 — Governing law */}
        <div id="governing" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/15 tabular-nums leading-none select-none">9</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Governing law &amp; disputes</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p><strong className="text-foreground">9.1</strong> These terms are governed by and construed in accordance with the laws of Romania, without regard to its conflict of law provisions.</p>
            <p><strong className="text-foreground">9.2</strong> Any dispute arising out of or relating to these terms or the Service shall first be attempted to be resolved amicably by contacting us at <a href="mailto:legal@altias.io" className="text-primary hover:underline">legal@altias.io</a>. If not resolved within 30 days, disputes shall be submitted to the competent courts of Romania.</p>
            <p><strong className="text-foreground">9.3</strong> If you are a consumer resident in the EU, you may also use the <a href="https://ec.europa.eu/consumers/odr" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">EU Online Dispute Resolution platform</a>.</p>
          </div>
        </div>

        {/* 10 — Contact */}
        <div id="contact" className="pt-14 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/15 tabular-nums leading-none select-none">10</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Contact</h2>
          </div>
          <p className="text-on-surface-variant leading-relaxed mb-8 max-w-xl">
            Questions about these terms, requests to exercise contractual rights, or anything else — reach us directly. We respond within 72 hours.
          </p>
          <div className="flex items-center gap-4 p-5 rounded-xl bg-surface-container-lowest border border-border/10">
            <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">Altias legal</p>
              <a href="mailto:legal@altias.io" className="text-sm text-primary hover:text-primary-dim transition-colors font-mono">
                legal@altias.io
              </a>
            </div>
          </div>
        </div>

      </main>

      {/* ── Contact CTA ── */}
      <section className="py-20 border-t border-border/15">
        <div className="max-w-4xl mx-auto px-6 flex flex-col items-center text-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-primary-container flex items-center justify-center mb-2">
            <ShieldCheck className="w-6 h-6 text-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">Something unclear?</h2>
          <p className="text-on-surface-variant max-w-sm leading-relaxed">
            Plain language is the goal. If any clause in these terms is confusing, reach out and we'll clarify.
          </p>
          <a
            href="mailto:legal@altias.io"
            className="text-xl sm:text-2xl font-bold text-primary hover:text-primary-dim transition-colors font-mono tracking-tight mt-2"
          >
            legal@altias.io
          </a>
          <div className="flex items-center gap-5 mt-2">
            <Link href="/privacy" className="flex items-center gap-1.5 text-sm text-on-surface-variant hover:text-foreground transition-colors">
              Privacy Policy <ChevronRight className="w-3 h-3" />
            </Link>
            <Link href="/dpa" className="flex items-center gap-1.5 text-sm text-on-surface-variant hover:text-foreground transition-colors">
              DPA <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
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
          <p className="text-xs text-on-surface-variant">© 2026 Altias · Version 1.0 · Effective April 11, 2026</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="/privacy/visitors" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">Visitor Notice</Link>
            <Link href="/dpa" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">DPA</Link>
            <Link href="/refund-policy" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">Refund Policy</Link>
          </div>
        </div>
      </footer>

    </div>
  )
}
