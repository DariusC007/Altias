import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Subscription Active — Altias',
}

export default async function BillingSuccessPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  return (
    <main className="flex flex-col items-center justify-center flex-1 min-h-screen px-4 text-center">
      <div className="w-16 h-16 rounded-full bg-emerald-500/12 border border-emerald-500/20 flex items-center justify-center mb-6">
        <span className="material-symbols-outlined text-emerald-500 text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
          check_circle
        </span>
      </div>
      <h1 className="text-2xl font-bold tracking-tight mb-2">You&apos;re all set!</h1>
      <p className="text-muted-foreground text-sm mb-8 max-w-sm">
        Your subscription is now active. Head to your dashboard to start tracking your analytics.
      </p>
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white text-sm font-bold rounded-xl hover:bg-primary-dim active:scale-[0.98] transition-all group"
      >
        Go to Dashboard
        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </main>
  )
}
