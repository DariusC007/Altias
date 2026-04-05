'use client'

import { useState } from 'react'

export default function EmailReportsToggle({ initialEnabled }: { initialEnabled: boolean }) {
  const [enabled, setEnabled] = useState(initialEnabled)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  async function toggle() {
    setSaving(true)
    setMessage(null)
    const next = !enabled

    const res = await fetch('/api/account/email-reports', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ enabled: next }),
    })

    if (res.ok) {
      setEnabled(next)
      setMessage(next ? 'Weekly reports enabled.' : 'Weekly reports disabled.')
    } else {
      setMessage('Failed to save. Please try again.')
    }

    setSaving(false)
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-foreground">Weekly email digest</p>
          <p className="text-sm text-muted-foreground mt-0.5">
            Receive a summary of your site&apos;s pageviews, unique visitors, top pages, and top sources every Monday.
          </p>
        </div>
        <button
          onClick={toggle}
          disabled={saving}
          aria-pressed={enabled}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-60 ${
            enabled ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-600'
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ${
              enabled ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>
      {message && (
        <p className="mt-3 text-sm text-muted-foreground">{message}</p>
      )}
    </div>
  )
}
