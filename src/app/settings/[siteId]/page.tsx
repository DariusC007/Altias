import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import CopyButton from '@/components/CopyButton'
import DeleteSiteButton from '@/components/DeleteSiteButton'

export default async function SettingsPage({ params }: { params: { siteId: string } }) {
  const supabase = createClient()
  const { data: site } = await supabase.from('sites').select('*').eq('id', params.siteId).single()

  if (!site) {
    redirect('/dashboard')
  }

  const snippet = `<script defer data-site="${site.id}" src="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/track.js"></script>`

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

      <div className="bg-card p-8 rounded-2xl border border-border shadow-sm">
        <h2 className="text-xl font-semibold mb-2 text-destructive">Danger Zone</h2>
        <p className="text-sm text-muted-foreground mb-6">Deleting a site will permanently erase all its analytics data.</p>
        <DeleteSiteButton siteId={site.id} />
      </div>
    </main>
  )
}
