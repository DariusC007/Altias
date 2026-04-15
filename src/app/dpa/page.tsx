import Link from 'next/link'
import { ArrowLeft, FileText, Mail } from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'

export const metadata = {
  title: 'Data Processing Agreement',
  description: 'The Data Processing Agreement between Altias (processor) and website owners using Altias analytics (controllers).',
}

const clauses = [
  { id: 'definitions',    label: 'Definitions' },
  { id: 'subject',        label: 'Subject matter' },
  { id: 'obligations',    label: 'Processor obligations' },
  { id: 'controller',     label: 'Controller obligations' },
  { id: 'sub-processors', label: 'Sub-processors' },
  { id: 'security',       label: 'Security' },
  { id: 'deletion',       label: 'Deletion' },
  { id: 'audit',          label: 'Audit rights' },
  { id: 'liability',      label: 'Liability' },
  { id: 'termination',    label: 'Termination' },
]

export default function DpaPage() {
  return (
    <div className="min-h-screen bg-background font-sans">

      {/* Top bar */}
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

          {/* Inline TOC */}
          <nav className="hidden xl:flex items-center gap-0.5 overflow-x-auto">
            {clauses.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="text-xs font-medium text-on-surface-variant hover:text-foreground px-2 py-1 rounded-md hover:bg-surface-container transition-colors whitespace-nowrap"
              >
                {c.label}
              </a>
            ))}
          </nav>

          <ThemeToggle compact />
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 pb-32">

        {/* Hero */}
        <div className="pt-20 pb-16 border-b border-border/15">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xs font-bold tracking-widest text-primary uppercase">Legal</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.05] mb-4">
            Data Processing Agreement
          </h1>
          <p className="text-on-surface-variant mb-4">
            Version 1.0 · Effective <time dateTime="2026-04-05">April 5, 2026</time>
          </p>
          <p className="text-on-surface-variant leading-relaxed max-w-xl">
            This Data Processing Agreement ("DPA") forms part of the Terms of Service between Altias and the website owner ("Controller") and governs the processing of data under GDPR Art. 28.
          </p>

          {/* Parties box */}
          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-surface-container-lowest border border-border/10">
              <p className="text-xs font-bold text-primary uppercase tracking-widest mb-3">Data Controller</p>
              <p className="text-sm font-bold text-foreground mb-1">You — the website owner</p>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                The individual or organisation that registered an account on Altias and added one or more websites for tracking.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-surface-container-lowest border border-border/10">
              <p className="text-xs font-bold text-primary uppercase tracking-widest mb-3">Data Processor</p>
              <p className="text-sm font-bold text-foreground mb-1">Altias</p>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                The operator of altias.vercel.app, which processes visitor analytics data on behalf of the Controller.
              </p>
            </div>
          </div>
        </div>

        {/* 1 — Definitions */}
        <div id="definitions" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">1</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Definitions</h2>
          </div>
          <div className="space-y-3">
            {[
              { term: '"Personal Data"', def: 'Has the meaning given in GDPR Art. 4(1). For the avoidance of doubt, the anonymised hashes and aggregate statistics processed by Altias are not considered personal data.' },
              { term: '"Processing"', def: 'Any operation performed on data on behalf of the Controller, including collection, storage, retrieval, and deletion.' },
              { term: '"Services"', def: 'The Altias web analytics platform, including the tracking script, ingestion API, and analytics dashboard.' },
              { term: '"Visitor Data"', def: 'The data collected by the tracking snippet as described in the Visitor Privacy Notice at altias.vercel.app/privacy/visitors.' },
              { term: '"Sub-processor"', def: 'Any third-party infrastructure provider engaged by Altias to assist in delivering the Services.' },
            ].map((row) => (
              <div key={row.term} className="grid sm:grid-cols-[180px_1fr] gap-2 sm:gap-6 p-5 rounded-xl bg-surface-container-lowest border border-border/10 text-sm">
                <span className="font-bold text-foreground font-mono">{row.term}</span>
                <span className="text-on-surface-variant leading-relaxed">{row.def}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 2 — Subject matter */}
        <div id="subject" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">2</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Subject matter &amp; nature of processing</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p><strong className="text-foreground">2.1</strong> Altias processes Visitor Data solely for the purpose of generating aggregate analytics reports accessible to the Controller via the Altias dashboard.</p>
            <p><strong className="text-foreground">2.2</strong> The duration of processing is the period during which the Controller maintains an active Altias account and has one or more sites registered.</p>
            <p><strong className="text-foreground">2.3</strong> The categories of data subjects are visitors to websites owned or operated by the Controller.</p>
            <p><strong className="text-foreground">2.4</strong> As documented in the Visitor Privacy Notice, Altias is designed to avoid collecting personal data. To the extent any data incidentally meets the GDPR definition of personal data (e.g. IP addresses briefly processed in memory), this DPA governs its handling.</p>
          </div>
          <div className="mt-6 grid sm:grid-cols-3 gap-4 text-sm">
            {[
              { label: 'Subject matter', value: 'Web traffic analytics' },
              { label: 'Duration', value: 'Term of account' },
              { label: 'Data subjects', value: 'Website visitors' },
            ].map((item) => (
              <div key={item.label} className="p-4 rounded-xl bg-surface-container-lowest border border-border/10 text-center">
                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">{item.label}</p>
                <p className="font-semibold text-foreground">{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 3 — Processor obligations */}
        <div id="obligations" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">3</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Processor obligations</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p><strong className="text-foreground">3.1 Documented instructions.</strong> Altias processes Visitor Data only on documented instructions from the Controller (i.e. by the Controller having registered a site and embedded the tracking snippet).</p>
            <p><strong className="text-foreground">3.2 Confidentiality.</strong> Altias ensures that all personnel authorised to process Visitor Data are bound by confidentiality obligations.</p>
            <p><strong className="text-foreground">3.3 No secondary use.</strong> Altias will not use Visitor Data for any purpose other than providing the Services. Data is never sold, licensed, or shared with third parties for advertising, profiling, or any other commercial purpose.</p>
            <p><strong className="text-foreground">3.4 Assistance.</strong> Altias will provide reasonable assistance to the Controller in fulfilling obligations under GDPR Chapter III (data subject rights), Chapter IV (security, DPIA, breach notification), to the extent technically possible given the anonymised nature of the data.</p>
            <p><strong className="text-foreground">3.5 Breach notification.</strong> In the event of a personal data breach affecting Visitor Data, Altias will notify the Controller without undue delay and within 72 hours of becoming aware of the breach.</p>
            <p><strong className="text-foreground">3.6 Privacy by design.</strong> Altias maintains a technical architecture that avoids collecting personal data, including but not limited to: no cookie setting, no raw IP storage, daily-rotating one-way hashes, and server-side-only IP processing.</p>
          </div>
        </div>

        {/* 4 — Controller obligations */}
        <div id="controller" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">4</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Controller obligations</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p><strong className="text-foreground">4.1</strong> The Controller is solely responsible for ensuring they have a lawful basis for embedding the Altias tracking snippet on their website.</p>
            <p><strong className="text-foreground">4.2</strong> The Controller shall include a reference to Altias in their website's privacy policy, noting that Altias is used for privacy-friendly analytics and linking to the Visitor Privacy Notice at <span className="font-mono text-primary">altias.vercel.app/privacy/visitors</span>.</p>
            <p><strong className="text-foreground">4.3</strong> The Controller shall not configure the tracking snippet in a manner intended to circumvent Altias's privacy-by-design protections.</p>
            <p><strong className="text-foreground">4.4</strong> The Controller shall promptly notify Altias of any data subject requests it receives relating to Visitor Data that Altias may be required to assist with.</p>
          </div>
        </div>

        {/* 5 — Sub-processors */}
        <div id="sub-processors" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">5</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Sub-processors</h2>
          </div>
          <p className="text-on-surface-variant leading-relaxed mb-6">
            <strong className="text-foreground">5.1</strong> The Controller provides general authorisation for Altias to engage the following sub-processors. Altias will inform the Controller of any intended changes to this list with at least 14 days' notice.
          </p>
          <div className="space-y-3">
            {[
              {
                name: 'Vercel Inc.',
                country: 'USA (SCCs in place)',
                purpose: 'Hosting, serverless compute, and edge network. Processes incoming tracking requests.',
                cert: 'SOC 2 Type II',
              },
              {
                name: 'Supabase Inc.',
                country: 'USA / AWS (SCCs in place)',
                purpose: 'PostgreSQL database hosting. Stores anonymised pageview records.',
                cert: 'SOC 2 Type II',
              },
            ].map((sp) => (
              <div key={sp.name} className="p-5 rounded-xl bg-surface-container-lowest border border-border/10 text-sm">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <p className="font-bold text-foreground">{sp.name}</p>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded font-semibold">{sp.cert}</span>
                    <span className="text-xs text-on-surface-variant font-mono">{sp.country}</span>
                  </div>
                </div>
                <p className="text-on-surface-variant leading-relaxed">{sp.purpose}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-on-surface-variant leading-relaxed">
            <strong className="text-foreground">5.2</strong> Altias imposes equivalent data protection obligations on each sub-processor and remains liable to the Controller for the performance of those obligations.
          </p>
        </div>

        {/* 6 — Security */}
        <div id="security" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">6</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Security measures</h2>
          </div>
          <p className="text-on-surface-variant leading-relaxed mb-6">
            Altias implements the following technical and organisational measures (TOMs) appropriate to the risk, in accordance with GDPR Art. 32:
          </p>
          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            {[
              'All data in transit encrypted via TLS 1.2+',
              'All data at rest encrypted by the database provider',
              'Row-level security on the database (each site\'s data isolated)',
              'No raw personal data written to disk at any stage',
              'One-way hashing with SHA-256 for all visitor identifiers',
              'Daily rotation of visitor hashes to prevent long-term tracking',
              'Access to production systems restricted to authorised personnel',
              'Dependency and security updates applied on a rolling basis',
            ].map((measure) => (
              <div key={measure} className="flex items-start gap-3 px-4 py-3 rounded-lg bg-surface-container-lowest border border-border/10 text-on-surface-variant">
                <span className="text-primary mt-0.5 shrink-0">—</span>
                {measure}
              </div>
            ))}
          </div>
        </div>

        {/* 7 — Deletion */}
        <div id="deletion" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">7</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Return &amp; deletion of data</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p><strong className="text-foreground">7.1</strong> Upon deletion of a site by the Controller, all Visitor Data associated with that site is permanently deleted from Altias's database immediately.</p>
            <p><strong className="text-foreground">7.2</strong> Upon termination of the Controller's account, all sites and all associated Visitor Data are permanently deleted.</p>
            <p><strong className="text-foreground">7.3</strong> Altias does not maintain secondary backups that preserve Visitor Data after deletion. Deleted data is unrecoverable.</p>
            <p><strong className="text-foreground">7.4</strong> Upon request, Altias will provide a written confirmation of deletion within 14 days.</p>
          </div>
        </div>

        {/* 8 — Audit */}
        <div id="audit" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">8</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Audit rights</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p><strong className="text-foreground">8.1</strong> Altias will make available to the Controller all information reasonably necessary to demonstrate compliance with the obligations laid down in this DPA and in GDPR Art. 28.</p>
            <p><strong className="text-foreground">8.2</strong> The Controller may conduct audits or inspections, or commission an independent auditor, with a minimum of 30 days' prior written notice, no more than once per calendar year, and during normal business hours. The Controller shall bear all costs of such audits.</p>
            <p><strong className="text-foreground">8.3</strong> Altias may satisfy an audit request by providing relevant third-party audit reports (e.g. SOC 2 reports from sub-processors) where these address the subject matter of the audit.</p>
          </div>
        </div>

        {/* 9 — Liability */}
        <div id="liability" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">9</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Liability</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p><strong className="text-foreground">9.1</strong> Each party's liability under this DPA is subject to the limitations and exclusions set out in the Altias Terms of Service.</p>
            <p><strong className="text-foreground">9.2</strong> The Controller indemnifies Altias against any losses, damages, or regulatory penalties arising from the Controller's failure to comply with clause 4 of this DPA.</p>
          </div>
        </div>

        {/* 10 — Termination */}
        <div id="termination" className="pt-14 pb-14 border-b border-border/15 scroll-mt-20">
          <div className="flex items-baseline gap-5 mb-6">
            <span className="text-5xl font-bold text-primary/20 tabular-nums leading-none select-none">10</span>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Termination</h2>
          </div>
          <div className="space-y-4 text-on-surface-variant leading-relaxed">
            <p><strong className="text-foreground">10.1</strong> This DPA remains in effect for as long as Altias processes Visitor Data on behalf of the Controller.</p>
            <p><strong className="text-foreground">10.2</strong> This DPA terminates automatically upon termination of the Controller's Altias account, subject to the deletion obligations in clause 7.</p>
            <p><strong className="text-foreground">10.3</strong> Altias may update this DPA from time to time to reflect changes in law or processing activities. Material changes will be communicated by email with at least 30 days' notice. Continued use of the Services after the effective date constitutes acceptance.</p>
          </div>
        </div>

        {/* Contact */}
        <div className="pt-14 scroll-mt-20">
          <h2 className="text-2xl font-bold tracking-tight text-foreground mb-6">Questions about this DPA</h2>
          <p className="text-on-surface-variant leading-relaxed mb-8">
            If you have questions about this agreement or need a signed PDF copy for your own compliance records, contact us:
          </p>
          <div className="flex items-center gap-4 p-5 rounded-xl bg-surface-container-lowest border border-border/10">
            <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">Altias legal</p>
              <a href="mailto:legal@altias.app" className="text-sm text-primary hover:text-primary-dim transition-colors font-mono">
                legal@altias.app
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
          <p className="text-xs text-on-surface-variant">© 2026 Altias · Version 1.0 · Effective April 5, 2026</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="/privacy/visitors" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">Visitor Notice</Link>
            <Link href="/tos" className="text-xs text-on-surface-variant hover:text-foreground transition-colors">Terms</Link>
          </div>
        </div>
      </footer>

    </div>
  )
}
