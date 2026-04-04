'use client'

import { useState } from 'react'
import CopyButton from './CopyButton'

export default function ShareToggle({
  siteId,
  initialIsPublic,
  shareToken,
  appUrl,
}: {
  siteId: string
  initialIsPublic: boolean
  shareToken: string
  appUrl: string
}) {
  const [isPublic, setIsPublic] = useState(initialIsPublic)
  const [loading, setLoading] = useState(false)

  const shareUrl = `${appUrl}/share/${shareToken}`

  async function toggle() {
    setLoading(true)
    try {
      const res = await fetch(`/api/sites/${siteId}/share`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enable: !isPublic }),
      })
      if (res.ok) setIsPublic(p => !p)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium">Public dashboard</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {isPublic ? 'Anyone with the link can view your analytics.' : 'Only you can see your analytics.'}
          </p>
        </div>
        <button
          onClick={toggle}
          disabled={loading}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none disabled:opacity-50 ${
            isPublic ? 'bg-primary' : 'bg-input'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
              isPublic ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      {isPublic && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Share link</p>
          <div className="relative group">
            <pre className="bg-input p-4 rounded-xl overflow-x-auto text-xs font-mono leading-relaxed text-foreground pr-16">
              {shareUrl}
            </pre>
            <CopyButton text={shareUrl} />
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            This link shows a read-only dashboard — no login required.
          </p>
        </div>
      )}
    </div>
  )
}
