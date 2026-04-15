import { createClient } from '@/lib/supabase/server'
import { getSubscription } from '@/lib/subscriptions'
import { redirect } from 'next/navigation'
import BillingDashboard from '@/components/billing/BillingDashboard'

export const metadata = {
  title: 'Billing — Altias',
}

export default async function BillingPage() {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const subscription = await getSubscription(user.id)

  return <BillingDashboard subscription={subscription} />
}
