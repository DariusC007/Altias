'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { Subscription } from '@/lib/subscriptions'

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  active:     { label: 'Active',     color: 'text-emerald-600 bg-emerald-500/10 border-emerald-500/20' },
  past_due:   { label: 'Past Due',   color: 'text-amber-600  bg-amber-500/10  border-amber-500/20'  },
  canceled:   { label: 'Canceled',   color: 'text-red-600    bg-red-500/10    border-red-500/20'    },
  unpaid:     { label: 'Unpaid',     color: 'text-red-600    bg-red-500/10    border-red-500/20'    },
  incomplete: { label: 'Incomplete', color: 'text-muted-foreground bg-input border-border/40'       },
}

const FEATURES = [
  'Unlimited pageview tracking',
  'Real-time visitor dashboard',
  'Custom event tracking',
  'UTM / campaign analytics',
  'Device & browser breakdown',
  'Weekly email reports',
  'Public dashboard sharing',
  'Privacy-first — no cookies',
]

function formatDate(iso: string | null) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

interface Props {
  subscription: Subscription | null
}

export default function BillingDashboard({ subscription }: Props) {
  const [loading, setLoading] = useState<string | null>(null)

  async function handleCheckout(interval: 'month' | 'year') {
    setLoading(interval)
    try {
      const res = await fetch('/api/billing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ interval }),
      })
      const { url, error } = await res.json()
      if (error || !url) throw new Error(error ?? 'No URL returned')
      window.location.href = url
    } catch {
      setLoading(null)
    }
  }

  async function handleManage() {
    setLoading('portal')
    try {
      const res = await fetch('/api/billing/portal', { method: 'POST' })
      const { url, error } = await res.json()
      if (error || !url) throw new Error(error ?? 'No URL returned')
      window.location.href = url
    } catch {
      setLoading(null)
    }
  }

  const isActive   = subscription?.status === 'active'
  const isPastDue  = subscription?.status === 'past_due'
  const hasAccount = isActive || isPastDue || subscription?.status === 'incomplete'

  const statusInfo = subscription?.status ? STATUS_LABELS[subscription.status] : null

  // ── Subscriber view ──────────────────────────────────────────────────────────
  if (hasAccount && subscription) {
    return (
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight">Billing</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your Altias subscription.</p>
        </div>

        {isPastDue && (
          <div className="mb-6 flex items-start gap-3 bg-amber-500/8 border border-amber-500/20 rounded-2xl px-5 py-4">
            <span className="material-symbols-outlined text-amber-500 mt-0.5 shrink-0 text-[20px]">warning</span>
            <div>
              <p className="text-sm font-semibold text-amber-600">Payment failed</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Your last invoice couldn&apos;t be collected. Update your payment method to restore access.
              </p>
            </div>
          </div>
        )}

        <div className="bg-card border border-border/20 rounded-2xl shadow-card overflow-hidden mb-6">
          <div className="px-6 pt-6 pb-5 border-b border-border/10">
            <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Current Plan</h3>
          </div>
          <div className="px-6 py-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-muted-foreground">Plan</span>
              <span className="text-sm font-bold">
                Altias Analytics · {subscription.interval === 'year' ? 'Yearly' : 'Monthly'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-muted-foreground">Status</span>
              {statusInfo && (
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${statusInfo.color}`}>
                  {statusInfo.label}
                </span>
              )}
            </div>
            {subscription.current_period_end && (
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-muted-foreground">
                  {isActive ? 'Renews on' : 'Access until'}
                </span>
                <span className="text-sm font-bold">{formatDate(subscription.current_period_end)}</span>
              </div>
            )}
          </div>
        </div>

        <button
          onClick={handleManage}
          disabled={loading === 'portal'}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-bold rounded-xl hover:bg-primary-dim active:scale-[0.98] transition-all disabled:opacity-60"
        >
          {loading === 'portal' ? (
            <>
              <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Redirecting…
            </>
          ) : (
            <>
              Manage Subscription
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
        <p className="text-xs text-muted-foreground mt-3">
          Update payment method, download invoices, or cancel — all from the Stripe customer portal.
        </p>
      </main>
    )
  }

  // ── Pricing / subscribe view ─────────────────────────────────────────────────
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight">Get full access</h1>
        <p className="text-muted-foreground mt-2 max-w-md mx-auto">
          Choose a billing cycle to unlock your analytics dashboard.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {/* Monthly */}
        <div className="relative bg-card border border-border/30 rounded-3xl p-8 shadow-card flex flex-col">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">Monthly</p>
          <div className="flex items-end gap-1 mb-6">
            <span className="text-4xl font-bold tracking-tight">$9</span>
            <span className="text-muted-foreground text-sm mb-1.5">/month</span>
          </div>
          <ul className="space-y-2.5 mb-8 flex-1">
            {FEATURES.map(f => (
              <li key={f} className="flex items-center gap-2.5 text-sm">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
          <button
            onClick={() => handleCheckout('month')}
            disabled={loading !== null}
            className="w-full py-3 bg-card border border-border/40 text-foreground text-sm font-bold rounded-xl hover:bg-accent active:scale-[0.98] transition-all disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading === 'month' ? (
              <>
                <span className="w-4 h-4 border-2 border-foreground/30 border-t-foreground rounded-full animate-spin" />
                Redirecting…
              </>
            ) : (
              'Subscribe Monthly'
            )}
          </button>
        </div>

        {/* Yearly — highlighted */}
        <div className="relative bg-card border-2 border-primary/40 rounded-3xl p-8 shadow-card flex flex-col overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary/60 via-primary to-violet-400/60" />
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Yearly</p>
            <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-emerald-500/12 text-emerald-600 border border-emerald-500/20">
              Save 2 months
            </span>
          </div>
          <div className="flex items-end gap-1 mb-6">
            <span className="text-4xl font-bold tracking-tight">$79</span>
            <span className="text-muted-foreground text-sm mb-1.5">/year</span>
          </div>
          <ul className="space-y-2.5 mb-8 flex-1">
            {FEATURES.map(f => (
              <li key={f} className="flex items-center gap-2.5 text-sm">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                {f}
              </li>
            ))}
          </ul>
          <button
            onClick={() => handleCheckout('year')}
            disabled={loading !== null}
            className="w-full py-3 bg-primary text-white text-sm font-bold rounded-xl hover:bg-primary-dim active:scale-[0.98] transition-all disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading === 'year' ? (
              <>
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Redirecting…
              </>
            ) : (
              <>Subscribe Yearly <ArrowRight className="w-4 h-4" /></>
            )}
          </button>
        </div>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Secured by Stripe. Cancel anytime from the customer portal.{' '}
        <Link href="/demo" className="text-primary hover:underline">View demo first →</Link>
      </p>
    </main>
  )
}
