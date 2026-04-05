import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'

export default async function SettingsHubPage() {
  const supabase = createClient()
  const { data: sites } = await supabase
    .from('sites')
    .select('id, name, domain, is_public, share_token')
    .order('created_at', { ascending: false })

  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold">Settings</h1>
        <p className="text-muted-foreground mt-1 text-sm">Configure tracking, sharing, and snippet options for each site.</p>
      </div>

      {!sites || sites.length === 0 ? (
        <div className="bg-card border border-border/20 rounded-2xl shadow-card p-12 text-center">
          <p className="font-semibold mb-2">No sites yet</p>
          <p className="text-muted-foreground text-sm mb-6">Add your first site to configure its settings.</p>
          <Link href="/dashboard/sites" className="px-5 py-2.5 bg-primary text-white text-sm font-bold rounded-xl hover:bg-primary-dim transition-colors">
            Add a site
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {sites.map(site => (
            <Link
              key={site.id}
              href={`/settings/${site.id}`}
              className="flex items-center gap-5 bg-card border border-border/20 rounded-2xl shadow-card px-6 py-5 hover:shadow-card-hover transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/8 border border-primary/15 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>globe</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm group-hover:text-primary transition-colors truncate">{site.domain ?? site.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{site.name}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {site.is_public && (
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-emerald-500/10 text-emerald-700 rounded-lg border border-emerald-500/20">
                    Public
                  </span>
                )}
                <span className="material-symbols-outlined text-[18px] text-muted-foreground group-hover:text-primary transition-colors">chevron_right</span>
              </div>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-8 bg-card border border-border/20 rounded-2xl shadow-card px-6 py-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-sm">Account & Email Preferences</p>
            <p className="text-xs text-muted-foreground mt-0.5">Manage your email reports and account settings.</p>
          </div>
          <Link href="/account" className="px-4 py-2 bg-input rounded-xl text-xs font-bold hover:bg-accent transition-colors">
            Open →
          </Link>
        </div>
      </div>
    </main>
  )
}
