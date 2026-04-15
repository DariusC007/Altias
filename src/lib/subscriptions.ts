import { createServiceClient } from '@/lib/supabase/service'

export interface Subscription {
  user_id: string
  stripe_customer_id: string
  stripe_subscription_id: string | null
  stripe_price_id: string | null
  status: string | null
  interval: string | null
  current_period_end: string | null
}

/**
 * Fetches the subscription row for a given user via the service role client.
 * Returns null if no row exists (user has never started checkout).
 */
export async function getSubscription(userId: string): Promise<Subscription | null> {
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('subscriptions')
    .select('user_id, stripe_customer_id, stripe_subscription_id, stripe_price_id, status, interval, current_period_end')
    .eq('user_id', userId)
    .single()
  if (error || !data) return null
  return data as Subscription
}

/**
 * Returns true only when status is 'active'.
 * past_due, canceled, unpaid, and incomplete all fail the gate.
 */
export function isSubscriptionActive(sub: Subscription | null): boolean {
  return sub?.status === 'active'
}
