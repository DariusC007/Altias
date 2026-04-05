import Link from 'next/link'
import { ArrowLeft, Eye, CheckCircle2, XCircle, Mail } from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'

export const metadata = {
  title: 'Visitor Privacy Notice',
  description: 'What Altias collects when you visit a website that uses Altias analytics. Short answer: almost nothing personal.',
}

export default function VisitorPrivacyPage() {
  return (
    <div className="min-h-screen bg-background font-sans">

      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border/20">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link
            href="/privacy"
            className="flex items-center gap-2 text-sm font-semibold text-on-surface-variant hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Privacy Policy
          </Link>
          <ThemeToggle compact />
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 pb-32">

        {/* Hero */}
        <div className="pt-20 pb-16 border-b border-border/15">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center">
              <Eye className="w-5 h-5 text-primary" />
            </div>
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-primary uppercase">
              <Link href="/privacy" className="hover:underline">Legal</Link>
              <span className="text-border">/</span>
              <span>Visitor Notice</span>
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.05] mb-6">
            Visitor Privacy Notice
          </h1>
          <p className="text-on-surface-variant leading-relaxed max-w-xl">
            This notice applies to you if you visited a website that uses the Altias analytics snippet. It explains what data is collected about your visit, by whom, and why.
          </p>
          <p className="mt-3 text-on-surface-variant">
            Last updated <time dateTime="2026-04-05">April 5, 2026</time>
          </p>
        </div>

        {/* Who is responsible */}
        <div className="pt-14 pb-14 border-b border-border/15">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">01</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Who is responsible for your data</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p>
              The <strong className="text-foreground">website owner</strong> (the operator of the site you visited) is the <strong className="text-foreground">data controller</strong> — they decide to use Altias and are responsible for disclosing this in their own privacy policy.
            </p>
            <p>
              <strong className="text-foreground">Altias</strong> acts as the <strong className="text-foreground">data processor</strong>. We process analytics data on behalf of the website owner and are bound by a Data Processing Agreement that restricts how we may use it.
            </p>
            <p>
              If you have questions about how a specific website uses your data, contact that website's owner directly. If you have questions about Altias's role as a processor, contact us at{' '}
              <a href="mailto:privacy@altias.app" className="text-primary hover:text-primary-dim transition-colors font-mono">privacy@altias.app</a>.
            </p>
          </div>
        </div>

        {/* What is recorded */}
        <div className="pt-14 pb-14 border-b border-border/15">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">02</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">What is recorded about your visit</h2>
          </div>
          <p className="text-on-surface-variant leading-relaxed mb-8">
            When you load a page on a site using the Altias snippet, our server receives and stores the following:
          </p>
          <div className="space-y-3">
            {[
              {
                field: 'Page URL',
                detail: 'The path of the page you visited (e.g. /blog/article). Never includes query strings that might contain personal data.',
              },
              {
                field: 'Referrer',
                detail: 'The website you came from, if your browser sent one (e.g. google.com). This is a standard browser header.',
              },
              {
                field: 'Country',
                detail: 'Your approximate country, derived from your IP address in memory at request time. Your IP address itself is never stored.',
              },
              {
                field: 'Anonymised visitor ID',
                detail: 'A one-way hash computed from your IP + browser user-agent + the current date + the site\'s ID. It resets every midnight and cannot be reversed to identify you.',
              },
              {
                field: 'Anonymised session ID',
                detail: 'A one-way hash computed from your IP + browser user-agent + the site\'s ID. Used to count unique visitors. Cannot be reversed.',
              },
              {
                field: 'Timestamp',
                detail: 'The UTC time of the pageview, accurate to the second.',
              },
            ].map((row) => (
              <div key={row.field} className="p-5 rounded-xl bg-surface-container-lowest border border-border/10">
                <p className="text-sm font-bold text-foreground mb-1">{row.field}</p>
                <p className="text-sm text-on-surface-variant leading-relaxed">{row.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* What is NOT collected */}
        <div className="pt-14 pb-14 border-b border-border/15">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">03</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">What we never collect</h2>
          </div>
          <p className="text-on-surface-variant leading-relaxed mb-8">
            The following data is never collected, stored, or processed by Altias under any circumstances:
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              'Your IP address (used to derive country & hash, then discarded)',
              'Cookies of any kind',
              'Your name, email, or any account information',
              'Device fingerprints',
              'Screen size or hardware specifications',
              'Mouse movements, scroll depth, or click positions',
              'Location more specific than country level',
              'Cross-site tracking between different websites',
              'Advertising identifiers (IDFA, GAID, etc.)',
              'Any data from minors',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 px-4 py-3 rounded-lg bg-surface-container-lowest border border-border/10 text-sm text-on-surface-variant">
                <XCircle className="w-4 h-4 text-on-surface-variant/40 shrink-0 mt-0.5" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Legal basis */}
        <div className="pt-14 pb-14 border-b border-border/15">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">04</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Legal basis for processing</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p>
              Because Altias does not collect personal data as defined under GDPR, the strict requirements of GDPR do not apply to the tracking script itself. No consent is required.
            </p>
            <p>
              To the extent any data processing falls within scope (e.g. the temporary processing of IP addresses in memory), the legal basis is <strong className="text-foreground">legitimate interest</strong> (GDPR Art. 6(1)(f)) — specifically, providing the website owner with aggregate, anonymised traffic analytics. This interest is balanced against your rights and does not override them, given the privacy-by-design approach taken.
            </p>
          </div>
          <div className="mt-6 p-5 rounded-xl bg-primary-container/40 border border-primary/20">
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span className="text-sm font-bold text-foreground">No consent banner required</span>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Because Altias sets no cookies and collects no personal data, website owners using Altias do not need to display a cookie consent banner under GDPR, ePrivacy, CCPA, or PECR.
            </p>
          </div>
        </div>

        {/* Retention & deletion */}
        <div className="pt-14 pb-14 border-b border-border/15">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">05</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Retention &amp; deletion</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p>
              Pageview records are retained as long as the website owner keeps their site registered with Altias. Records contain no personal identifiers — they are aggregate traffic data linked to a site ID.
            </p>
            <p>
              When a website owner deletes their site from Altias, all associated pageview records are permanently and immediately deleted. There is no way to link a specific person to a stored record, and therefore no mechanism to delete records for an individual visitor (there is nothing to link them to).
            </p>
          </div>
        </div>

        {/* Sub-processors */}
        <div className="pt-14 pb-14 border-b border-border/15">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">06</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Infrastructure &amp; sub-processors</h2>
          </div>
          <p className="text-on-surface-variant leading-relaxed mb-6">
            Altias runs on the following infrastructure providers. Each has its own privacy and security certifications.
          </p>
          <div className="space-y-3">
            {[
              {
                name: 'Vercel',
                role: 'Hosting & edge network. Handles incoming tracking requests. May retain server access logs briefly per their data retention policy.',
                link: 'vercel.com/legal/privacy-policy',
              },
              {
                name: 'Supabase',
                role: 'Database storage. Stores the anonymised pageview records described in section 02. Hosted on AWS.',
                link: 'supabase.com/privacy',
              },
            ].map((sp) => (
              <div key={sp.name} className="p-5 rounded-xl bg-surface-container-lowest border border-border/10">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-bold text-foreground">{sp.name}</p>
                  <span className="text-xs font-mono text-on-surface-variant">{sp.link}</span>
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">{sp.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="pt-14 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">07</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Questions &amp; contact</h2>
          </div>
          <p className="text-on-surface-variant leading-relaxed mb-8">
            For questions about this notice or Altias's role as a data processor, contact us directly. For questions about how a specific website uses analytics data, contact that website's operator.
          </p>
          <div className="flex items-center gap-4 p-5 rounded-xl bg-surface-container-lowest border border-border/10">
            <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">Altias privacy team</p>
              <a href="mailto:privacy@altias.app" className="text-sm text-primary hover:text-primary-dim transition-colors font-mono">
                privacy@altias.app
              </a>
            </div>
          </div>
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
            <Link href="/privacy" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="/dpa" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">DPA</Link>
          </div>
        </div>
      </footer>

    </div>
  )
}
