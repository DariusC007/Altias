import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import CopyButton from '@/components/CopyButton'
import DeleteSiteButton from '@/components/DeleteSiteButton'
import ShareToggle from '@/components/ShareToggle'

export default async function SettingsPage({ params }: { params: { siteId: string } }) {
  const supabase = createClient()
  const { data: site } = await supabase.from('sites').select('*').eq('id', params.siteId).single()

  if (!site) {
    redirect('/dashboard')
  }

  const snippet = `<script defer data-site="${site.id}" src="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/track.js"></script>`
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-8">
        <Link href="/dashboard" className="text-sm text-primary hover:underline">← Back to Dashboard</Link>
        <h1 className="text-3xl font-semibold mt-4">Settings for {site.name}</h1>
      </div>

      <div className="bg-card p-8 rounded-2xl border border-border shadow-sm mb-8">
        <h2 className="text-xl font-semibold mb-4">Tracking Code</h2>
        <p className="text-muted-foreground mb-6">
          Copy and paste this script into the <code>&lt;head&gt;</code> of your website to start collecting data.
        </p>
        
        <div className="relative group">
          <pre className="bg-input p-6 rounded-xl overflow-x-auto text-sm font-mono leading-relaxed">
            {snippet}
          </pre>
          <CopyButton text={snippet} />
        </div>
      </div>

      <div className="bg-card p-8 rounded-2xl border border-border shadow-sm mb-8">
        <h2 className="text-xl font-semibold mb-6">Public Dashboard</h2>
        <ShareToggle
          siteId={site.id}
          initialIsPublic={site.is_public ?? false}
          shareToken={site.share_token ?? ''}
          appUrl={appUrl}
        />
      </div>

      <div className="bg-card p-8 rounded-2xl border border-border shadow-sm mb-8">
        <h2 className="text-xl font-semibold mb-2">Custom Events</h2>
        <p className="text-muted-foreground mb-6">
          After adding the tracking script, call <code className="bg-input px-1.5 py-0.5 rounded text-sm font-mono">altias()</code> anywhere in your site&apos;s JavaScript to track custom events.
        </p>
        <div className="space-y-3">
          <pre className="bg-input p-5 rounded-xl overflow-x-auto text-sm font-mono leading-relaxed text-foreground">
{`// Track a simple event
altias('event', 'signup')

// Track an event with metadata
altias('event', 'purchase', { plan: 'pro', value: 29 })

// Track a button click
document.querySelector('#cta').addEventListener('click', () => {
  altias('event', 'cta_click')
})`}
          </pre>
        </div>
        <p className="text-xs text-muted-foreground mt-4">Events appear under the <strong>Events</strong> tab on your dashboard.</p>
      </div>

      <div className="bg-card p-8 rounded-2xl border border-border shadow-sm mb-8">
        <h2 className="text-xl font-semibold mb-2">Campaign Tracking (UTM)</h2>
        <p className="text-muted-foreground mb-6">
          Add UTM parameters to any link before sharing it. Every tagged visit is attributed in the <strong>Campaigns</strong> tab — no changes to the tracking script needed.
        </p>

        <div className="space-y-4 mb-6">
          {[
            { label: 'Twitter / X', url: `${site.domain}?utm_source=twitter&utm_medium=social&utm_campaign=my_campaign` },
            { label: 'Instagram', url: `${site.domain}?utm_source=instagram&utm_medium=social&utm_campaign=my_campaign` },
            { label: 'Email / Newsletter', url: `${site.domain}?utm_source=newsletter&utm_medium=email&utm_campaign=my_campaign` },
          ].map(({ label, url }) => (
            <div key={label}>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">{label}</p>
              <div className="relative group">
                <pre className="bg-input p-4 rounded-xl overflow-x-auto text-xs font-mono leading-relaxed text-foreground pr-16">
                  {url}
                </pre>
                <CopyButton text={url} />
              </div>
            </div>
          ))}
        </div>

        <div className="bg-input rounded-xl p-5 text-sm space-y-1.5">
          <p className="font-semibold text-sm mb-2">UTM parameter reference</p>
          {[
            ['utm_source', 'Where the traffic comes from', 'twitter, instagram, newsletter'],
            ['utm_medium', 'The marketing channel', 'social, email, cpc, referral'],
            ['utm_campaign', 'The specific campaign name', 'launch, april_promo, bio_link'],
            ['utm_term', 'Paid keyword (optional)', 'web developer'],
            ['utm_content', 'Differentiate ads/links (optional)', 'banner_v1, cta_button'],
          ].map(([param, desc, example]) => (
            <div key={param} className="grid grid-cols-[140px_1fr] gap-2 text-xs">
              <code className="font-mono text-primary">{param}</code>
              <span className="text-muted-foreground">{desc} <span className="opacity-60">e.g. {example}</span></span>
            </div>
          ))}
        </div>

        <p className="text-xs text-muted-foreground mt-4">
          Replace <code className="bg-input px-1 rounded">my_campaign</code> with a meaningful name for each campaign. Results appear in the <strong>Campaigns</strong> tab within 30 seconds of a visit.
        </p>
      </div>

      <div className="bg-card p-8 rounded-2xl border border-border shadow-sm">
        <h2 className="text-xl font-semibold mb-2 text-destructive">Danger Zone</h2>
        <p className="text-sm text-muted-foreground mb-6">Deleting a site will permanently erase all its analytics data.</p>
        <DeleteSiteButton siteId={site.id} />
      </div>
    </main>
  )
}
