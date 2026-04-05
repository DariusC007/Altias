'use client'

import { useEffect, useState, useCallback } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'

interface RealtimeData {
  activeVisitors: number
  livePages: { url: string; count: number }[]
  recentActivity: { url: string | null; country: string | null; referrer: string | null; timestamp: string | null }[]
}

function timeAgo(iso: string | null): string {
  if (!iso) return ''
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000)
  if (diff < 5) return 'just now'
  if (diff < 60) return `${diff}s ago`
  return `${Math.floor(diff / 60)}m ago`
}

export default function RealtimePage() {
  const { siteId } = useParams<{ siteId: string }>()
  const [data, setData] = useState<RealtimeData | null>(null)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const [secondsAgo, setSecondsAgo] = useState(0)
  const [error, setError] = useState(false)

  const fetch5Min = useCallback(async () => {
    try {
      const res = await fetch(`/api/sites/${siteId}/realtime`)
      if (!res.ok) { setError(true); return }
      const json = await res.json()
      setData(json)
      setLastUpdated(new Date())
      setSecondsAgo(0)
      setError(false)
    } catch {
      setError(true)
    }
  }, [siteId])

  useEffect(() => {
    fetch5Min()
    const poll = setInterval(fetch5Min, 5_000)
    const ticker = setInterval(() => setSecondsAgo(s => s + 1), 1_000)
    return () => { clearInterval(poll); clearInterval(ticker) }
  }, [fetch5Min])

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <Link href={`/dashboard/${siteId}`} className="text-sm text-primary hover:underline font-medium">
            ← Back to Analytics
          </Link>
          <div className="flex items-center gap-3 mt-2">
            <h1 className="text-3xl font-bold tracking-tight">Realtime</h1>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-500">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              LIVE
            </span>
          </div>
          <p className="text-sm text-muted-foreground mt-1">Visitors active in the last 5 minutes</p>
        </div>
        {lastUpdated && (
          <p className="text-xs text-muted-foreground">
            Updated {secondsAgo < 3 ? 'just now' : `${secondsAgo}s ago`}
          </p>
        )}
      </div>

      {error && (
        <div className="bg-destructive/10 text-destructive text-sm px-4 py-3 rounded-xl mb-6">
          Failed to fetch realtime data. Retrying…
        </div>
      )}

      {/* Active visitors count */}
      <div className="bg-card border border-border/30 rounded-3xl p-10 mb-8 flex flex-col items-center justify-center text-center shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-3">Active Visitors</p>
        <div className="flex items-center gap-4">
          <span className="text-8xl font-bold tracking-tight tabular-nums">
            {data ? data.activeVisitors : '—'}
          </span>
        </div>
        <p className="text-sm text-muted-foreground mt-3">people on your site right now</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Live pages */}
        <div className="bg-card border border-border/30 rounded-3xl p-8 shadow-sm">
          <h2 className="text-xl font-bold mb-6">Live Pages</h2>
          {!data || data.livePages.length === 0 ? (
            <p className="text-muted-foreground text-sm py-8 text-center">No active page views yet.</p>
          ) : (
            <div className="space-y-4">
              {data.livePages.map((page) => {
                const max = data.livePages[0].count
                return (
                  <div key={page.url} className="flex items-center justify-between gap-4">
                    <p className="text-sm font-medium truncate flex-1">{page.url}</p>
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="h-1.5 w-20 bg-input rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-500"
                          style={{ width: `${(page.count / max) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold w-6 text-right">{page.count}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Recent activity feed */}
        <div className="bg-card border border-border/30 rounded-3xl p-8 shadow-sm">
          <h2 className="text-xl font-bold mb-6">Recent Activity</h2>
          {!data || data.recentActivity.length === 0 ? (
            <p className="text-muted-foreground text-sm py-8 text-center">No recent activity.</p>
          ) : (
            <div className="space-y-3">
              {data.recentActivity.map((event, i) => (
                <div key={i} className="flex items-start justify-between gap-3 py-2 border-b border-border/10 last:border-0">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0 mt-1.5" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{event.url ?? '/'}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {event.country ?? 'Unknown'}{event.referrer ? ` · ${event.referrer}` : ''}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap shrink-0 mt-0.5">
                    {timeAgo(event.timestamp)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
