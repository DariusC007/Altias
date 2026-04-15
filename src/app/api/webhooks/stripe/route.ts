import { getStripe } from '@/lib/stripe'
import { createServiceClient } from '@/lib/supabase/service'
import { NextResponse } from 'next/server'
import Stripe from 'stripe'

const WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(request: Request) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')!

  let event: Stripe.Event
  try {
    event = getStripe().webhooks.constructEvent(body, signature, WEBHOOK_SECRET)
  } catch (err) {
    console.error('Stripe webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const supabase = createServiceClient()

  switch (event.type) {

    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session
      if (session.mode !== 'subscription') break

      const subscription = await getStripe().subscriptions.retrieve(
        session.subscription as string
      )
      const userId = session.client_reference_id!

      const sub = subscription as any
      await supabase.from('subscriptions').upsert({
        user_id:                userId,
        stripe_customer_id:     session.customer as string,
        stripe_subscription_id: subscription.id,
        stripe_price_id:        subscription.items.data[0].price.id,
        status:                 subscription.status,
        interval:               subscription.items.data[0].price.recurring?.interval ?? null,
        current_period_start:   sub.current_period_start != null ? new Date(sub.current_period_start * 1000).toISOString() : null,
        current_period_end:     sub.current_period_end   != null ? new Date(sub.current_period_end   * 1000).toISOString() : null,
        updated_at:             new Date().toISOString(),
      }, { onConflict: 'user_id' })

      break
    }

    case 'customer.subscription.updated': {
      const subscription = event.data.object as Stripe.Subscription

      const sub = subscription as any
      await supabase.from('subscriptions')
        .update({
          stripe_subscription_id: subscription.id,
          stripe_price_id:        subscription.items.data[0].price.id,
          status:                 subscription.status,
          interval:               subscription.items.data[0].price.recurring?.interval ?? null,
          current_period_start:   sub.current_period_start != null ? new Date(sub.current_period_start * 1000).toISOString() : null,
          current_period_end:     sub.current_period_end   != null ? new Date(sub.current_period_end   * 1000).toISOString() : null,
          updated_at:             new Date().toISOString(),
        })
        .eq('stripe_customer_id', subscription.customer as string)

      break
    }

    case 'customer.subscription.deleted': {
      const subscription = event.data.object as Stripe.Subscription

      await supabase.from('subscriptions')
        .update({
          status:     'canceled',
          updated_at: new Date().toISOString(),
        })
        .eq('stripe_customer_id', subscription.customer as string)

      break
    }

    case 'invoice.payment_failed': {
      const invoice = event.data.object as Stripe.Invoice

      await supabase.from('subscriptions')
        .update({
          status:     'past_due',
          updated_at: new Date().toISOString(),
        })
        .eq('stripe_customer_id', invoice.customer as string)

      break
    }

    default:
      break
  }

  return NextResponse.json({ received: true })
}
