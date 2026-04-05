import Link from 'next/link'
import { ArrowLeft, Shield, CheckCircle2, XCircle, Mail, ExternalLink } from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'

export const metadata = {
  title: 'Privacy Policy',
  description: 'How Altias handles your data — and your visitors\' data. Short answer: we barely collect any.',
}

const sections = [
  { id: 'overview',    label: 'Overview' },
  { id: 'what-we-collect',    label: 'What we collect' },
  { id: 'what-we-dont',       label: 'What we don\'t collect' },
  { id: 'how-we-use',         label: 'How we use data' },
  { id: 'retention',          label: 'Data retention' },
  { id: 'your-rights',        label: 'Your rights' },
  { id: 'contact',            label: 'Contact' },
]

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background font-sans">

      {/* Slim top bar */}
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

          {/* Inline TOC — desktop */}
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

      <main className="max-w-3xl mx-auto px-6 pb-32">

        {/* ── Hero ── */}
        <div className="pt-20 pb-16 border-b border-border/15">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xs font-bold tracking-widest text-primary uppercase">Legal</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-foreground leading-[1.05] mb-6">
            Privacy Policy
          </h1>
          <p className="text-on-surface-variant">
            Last updated <time dateTime="2026-04-05">April 5, 2026</time>
            <span className="mx-3 text-border">·</span>
            Applies to <strong className="text-foreground font-semibold">altias.vercel.app</strong> and all sites tracked through Altias
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/privacy/visitors" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dim transition-colors">
              <ExternalLink className="w-3.5 h-3.5" />
              Visitor Privacy Notice
            </Link>
            <span className="text-border self-center">·</span>
            <Link href="/dpa" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dim transition-colors">
              <ExternalLink className="w-3.5 h-3.5" />
              Data Processing Agreement
            </Link>
          </div>
        </div>

        {/* ── TL;DR ── */}
        <div id="overview" className="pt-16 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-8">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">00</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">The short version</h2>
          </div>

          <div className="rounded-2xl border border-primary/20 bg-primary-container/40 p-6 sm:p-8 space-y-4">
            <p className="text-sm font-bold text-primary uppercase tracking-widest mb-5">TL;DR</p>
            <ul className="space-y-3">
              {[
                'We never set cookies on your visitors\' browsers.',
                'We never store raw IP addresses.',
                'We collect only what\'s needed to show you aggregate analytics.',
                'We do not sell, share, or monetise any data.',
                'No consent banner is required for GDPR or CCPA compliance.',
                'You can delete all your data at any time from your dashboard.',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-foreground leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-8 text-on-surface-variant leading-relaxed">
            Altias is an analytics service built specifically to give website owners useful traffic data without compromising the privacy of their visitors. The sections below document exactly what we collect, why, and how it is handled.
          </p>
        </div>

        {/* ── What we collect ── */}
        <div id="what-we-collect" className="pt-16 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-8">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">01</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">What we collect</h2>
          </div>

          <p className="text-on-surface-variant leading-relaxed mb-8">
            When a visitor loads a page on a site using the Altias tracking snippet, the following data points are recorded in our database:
          </p>

          <div className="space-y-4">
            {[
              {
                field: 'Page URL',
                example: '/blog/my-post',
                why: 'To show you which pages receive the most traffic.',
              },
              {
                field: 'Referrer URL',
                example: 'https://twitter.com',
                why: 'To show you where your traffic comes from.',
              },
              {
                field: 'Country',
                example: 'RO',
                why: 'Derived from the request IP at the moment of the visit using a server-side lookup. The raw IP is never written to disk.',
              },
              {
                field: 'Visitor hash',
                example: 'SHA-256(ip + ua + date + siteId)',
                why: 'A one-way hash that rotates every calendar day. Used to estimate bounce rate. Cannot be reversed to identify a person.',
              },
              {
                field: 'Session hash',
                example: 'SHA-256(ip + ua + siteId)',
                why: 'A one-way hash stable for the lifetime of a browser session. Used to count unique visitors across date ranges. Cannot be reversed.',
              },
              {
                field: 'Timestamp',
                example: '2026-04-05 14:32:00 UTC',
                why: 'To build the traffic trend chart in your dashboard.',
              },
            ].map((row) => (
              <div key={row.field} className="grid sm:grid-cols-[140px_1fr] gap-2 sm:gap-6 p-5 rounded-xl bg-surface-container-lowest border border-border/10">
                <div>
                  <p className="text-sm font-bold text-foreground">{row.field}</p>
                  <code className="text-xs text-on-surface-variant font-mono">{row.example}</code>
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">{row.why}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 p-5 rounded-xl bg-surface-container border border-border/10">
            <p className="text-sm text-on-surface-variant leading-relaxed">
              <strong className="text-foreground">A note on IP addresses:</strong> The visitor's IP is used only to (a) derive country code and (b) compute the hashes above. It is processed entirely in memory during the request and is <strong className="text-foreground">never written to our database or logs</strong>.
            </p>
          </div>
        </div>

        {/* ── What we don't collect ── */}
        <div id="what-we-dont" className="pt-16 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-8">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">02</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">What we don't collect</h2>
          </div>

          <p className="text-on-surface-variant leading-relaxed mb-8">
            The following data is explicitly never collected, processed, or stored by Altias:
          </p>

          <div className="grid sm:grid-cols-2 gap-3">
            {[
              'Cookies of any kind',
              'Raw IP addresses',
              'Names, emails, or user accounts of visitors',
              'Device fingerprints',
              'Screen resolution or hardware info',
              'Mouse movements or click maps',
              'Cross-site tracking data',
              'Advertising identifiers',
              'Browser local or session storage',
              'Social media profile data',
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 px-4 py-3 rounded-lg bg-surface-container-lowest border border-border/10 text-sm text-on-surface-variant">
                <XCircle className="w-4 h-4 text-on-surface-variant/40 shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* ── How we use data ── */}
        <div id="how-we-use" className="pt-16 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-8">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">03</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">How we use the data</h2>
          </div>

          <div className="space-y-6 text-on-surface-variant leading-relaxed">
            <p>
              Data collected through the Altias tracking snippet is used <strong className="text-foreground">exclusively</strong> to populate the analytics dashboard for the website owner who placed the snippet. It is used for no other purpose.
            </p>
            <p>
              Specifically, we use it to compute: unique visitor counts, total pageview counts, bounce rate, top pages by traffic, top referrer domains, geographic distribution by country, and a daily pageview trend chart.
            </p>
            <p>
              We do <strong className="text-foreground">not</strong> sell, rent, lease, share, or otherwise transfer any collected data to third parties — including advertisers, data brokers, or analytics aggregators.
            </p>
            <p>
              We do not use the data to build profiles of individual visitors or to serve targeted advertising of any kind.
            </p>
          </div>

          <div className="mt-8 p-5 rounded-xl bg-surface-container border border-border/10">
            <p className="text-sm text-on-surface-variant leading-relaxed">
              <strong className="text-foreground">Legal basis (GDPR Art. 6):</strong> Processing is based on our legitimate interest (Art. 6(1)(f)) in providing a functional analytics service to our customers. Because no personal data is collected, the impact on data subjects is negligible and no consent is required for the tracking script itself.
            </p>
          </div>
        </div>

        {/* ── Retention ── */}
        <div id="retention" className="pt-16 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-8">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">04</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Data retention</h2>
          </div>

          <div className="space-y-6 text-on-surface-variant leading-relaxed">
            <p>
              Pageview records are retained indefinitely for active sites so that you can view historical trends at any time. Records are tied to a <strong className="text-foreground">site ID</strong>, not to an individual person.
            </p>
            <p>
              When you delete a site from your Altias dashboard, <strong className="text-foreground">all pageview records for that site are permanently deleted</strong> from our database immediately. There are no backups that retain deleted site data after 30 days.
            </p>
            <p>
              When you delete your Altias account, all sites and their associated pageview data are deleted along with it.
            </p>
          </div>
        </div>

        {/* ── Your rights ── */}
        <div id="your-rights" className="pt-16 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-8">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">05</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Your rights</h2>
          </div>

          <p className="text-on-surface-variant leading-relaxed mb-8">
            Under GDPR, CCPA, and similar privacy regulations, you have the following rights regarding any personal data we hold about you (as an Altias account holder):
          </p>

          <div className="space-y-3">
            {[
              {
                right: 'Right of access',
                desc: 'You can request a copy of all personal data we hold about your Altias account (email, hashed password, site list).',
              },
              {
                right: 'Right to erasure',
                desc: 'You can delete your account at any time from your dashboard settings. All associated data is removed immediately.',
              },
              {
                right: 'Right to rectification',
                desc: 'You can update your account details (email) from your account settings.',
              },
              {
                right: 'Right to object',
                desc: 'You can object to processing at any time by deleting your account or contacting us directly.',
              },
              {
                right: 'Right to data portability',
                desc: 'Contact us and we will provide an export of your site analytics data in CSV format.',
              },
            ].map((item) => (
              <div key={item.right} className="p-5 rounded-xl bg-surface-container-lowest border border-border/10">
                <p className="text-sm font-bold text-foreground mb-1">{item.right}</p>
                <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm text-on-surface-variant leading-relaxed">
            <strong className="text-foreground">Note on visitors to tracked sites:</strong> Because visitor tracking uses irreversible hashes and we never store personal identifiers, it is technically impossible to look up, export, or delete records for a specific visitor. This is by design — it means there is no personal data to exercise rights over.
          </p>
        </div>

        {/* ── Contact ── */}
        <div id="contact" className="pt-16 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-8">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">06</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Contact</h2>
          </div>

          <p className="text-on-surface-variant leading-relaxed mb-8">
            If you have any questions about this privacy policy, want to exercise your rights, or want to report a privacy concern, please reach out:
          </p>

          <div className="flex items-center gap-4 p-5 rounded-xl bg-surface-container-lowest border border-border/10">
            <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">Email</p>
              <a href="mailto:privacy@altias.app" className="text-sm text-primary hover:text-primary-dim transition-colors font-mono">
                privacy@altias.app
              </a>
            </div>
          </div>

          <p className="mt-8 text-sm text-on-surface-variant leading-relaxed">
            We aim to respond to all privacy-related inquiries within <strong className="text-foreground">72 hours</strong>. If you are unsatisfied with our response, you have the right to lodge a complaint with your local data protection authority.
          </p>
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-surface-container py-8 px-6">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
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
            <Link href="/login" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">Log in</Link>
          </div>
        </div>
      </footer>

    </div>
  )
}
