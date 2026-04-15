'use client'

import { useEffect, useRef, useState } from 'react'

interface Stat {
  from?: number
  to?: number
  value?: string        // static (no animation)
  suffix?: string
  label: string
  format?: (n: number) => string
}

const STATS: Stat[] = [
  {
    from: 500,
    to: 1300,
    suffix: '+',
    label: 'Sites tracked',
    format: (n) => n.toLocaleString(),
  },
  {
    from: 1_000_000,
    to: 10_000_000,
    suffix: '+',
    label: 'Pageviews recorded',
    format: (n) => {
      if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n >= 9_000_000 ? 0 : 1)}M`
      return `${(n / 1000).toFixed(0)}K`
    },
  },
  { value: '< 1 KB', label: 'Script footprint' },
  { value: 'GDPR',   label: 'Compliant by design' },
]

function useCountUp(from: number, to: number, duration = 1800, active: boolean) {
  const [current, setCurrent] = useState(from)

  useEffect(() => {
    if (!active) return
    let startTime: number | null = null
    const range = to - from

    function easeOut(t: number) {
      return 1 - Math.pow(1 - t, 3)
    }

    function tick(timestamp: number) {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      setCurrent(Math.round(from + range * easeOut(progress)))
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [active, from, to, duration])

  return current
}

function AnimatedStat({ stat, active }: { stat: Stat; active: boolean }) {
  const count = useCountUp(stat.from ?? 0, stat.to ?? 0, 1800, active && stat.to !== undefined)

  const display = stat.value
    ? stat.value
    : `${stat.format ? stat.format(count) : count}${stat.suffix ?? ''}`

  return (
    <div className="flex flex-col items-center text-center">
      <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight tabular-nums">
        {display}
      </p>
      <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.3)' }}>
        {stat.label}
      </p>
    </div>
  )
}

export function StatsStrip() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setActive(true); observer.disconnect() } },
      { threshold: 0.4 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="border-t relative z-10" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
      <div
        ref={ref}
        className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 sm:grid-cols-4 gap-6 place-items-center"
      >
        {STATS.map((stat) => (
          <AnimatedStat key={stat.label} stat={stat} active={active} />
        ))}
      </div>
    </div>
  )
}
