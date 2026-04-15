import Stripe from 'stripe'

// Lazy singleton — instantiated on first call so the build doesn't fail
// when STRIPE_SECRET_KEY is not set in the build environment.
let _stripe: Stripe | null = null

export function getStripe(): Stripe {
  if (!_stripe) {
    _stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: '2026-03-25.dahlia',
      typescript: true,
    })
  }
  return _stripe
}
