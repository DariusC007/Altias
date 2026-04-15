import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Sidebar from '@/components/Sidebar'
import { getSubscription, isSubscriptionActive } from '@/lib/subscriptions'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const subscription = await getSubscription(user.id)
  if (!isSubscriptionActive(subscription)) {
    redirect('/billing')
  }

  return (
    <div className="bg-background text-on-surface flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {children}
      </div>
    </div>
  )
}
