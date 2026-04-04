'use client'

import { useRouter, usePathname } from 'next/navigation'

type Site = { id: string; name: string; domain: string | null }

export default function SiteSelector({ sites }: { sites: Site[] }) {
  const router = useRouter()
  const pathname = usePathname()

  // Extract active siteId from path like /dashboard/[siteId]
  const match = pathname.match(/\/dashboard\/([^/]+)/)
  const activeSiteId = match?.[1] ?? ''

  if (sites.length === 0) return null

  return (
    <select
      value={activeSiteId}
      onChange={e => {
        if (e.target.value) router.push(`/dashboard/${e.target.value}`)
      }}
      className="text-sm bg-input border-none rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-primary outline-none transition-all cursor-pointer"
    >
      <option value="">All sites</option>
      {sites.map(site => (
        <option key={site.id} value={site.id}>
          {site.name}
        </option>
      ))}
    </select>
  )
}
