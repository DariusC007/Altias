import { createClient } from '@/lib/supabase/server'
import EmailReportsToggle from '@/components/EmailReportsToggle'

export default async function AccountPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: settings } = await supabase
    .from('user_settings')
    .select('weekly_reports_enabled')
    .eq('user_id', user!.id)
    .single()

  const weeklyReportsEnabled = settings?.weekly_reports_enabled ?? false

  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold">Account</h1>
        <p className="text-muted-foreground mt-1">{user!.email}</p>
      </div>

      <div className="bg-card p-8 rounded-2xl border border-border shadow-sm">
        <h2 className="text-xl font-semibold mb-6">Email Reports</h2>
        <EmailReportsToggle initialEnabled={weeklyReportsEnabled} />
      </div>
    </main>
  )
}
