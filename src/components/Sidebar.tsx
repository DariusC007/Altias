'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ThemeToggle } from './ThemeToggle'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
  { href: '/dashboard/sites', label: 'Sites', icon: 'globe' },
  { href: '/settings', label: 'Settings', icon: 'tune' },
  { href: '/account', label: 'Account', icon: 'manage_accounts' },
  { href: '#', label: 'Billing', icon: 'credit_card' },
]

export default function Sidebar() {
  const pathname = usePathname()

  function isActive(item: typeof navItems[0]) {
    if (item.href === '#') return false
    // Dashboard: exact match only
    if (item.href === '/dashboard') return pathname === '/dashboard'
    // Sites: active for /dashboard/sites AND all per-site analytics routes
    if (item.href === '/dashboard/sites') {
      return pathname.startsWith('/dashboard/') && pathname !== '/dashboard'
    }
    return pathname.startsWith(item.href)
  }

  return (
    <aside className="flex flex-col h-screen w-60 border-r border-border/30 bg-card sticky top-0 shrink-0">

      {/* Logo */}
      <div className="px-5 py-5 border-b border-border/20">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[15px] text-white" style={{ fontVariationSettings: "'FILL' 1" }}>analytics</span>
          </div>
          <div>
            <p className="text-sm font-bold text-foreground tracking-tight leading-none">Altias</p>
            <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mt-0.5">Analytics</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map(item => {
          const active = isActive(item)
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-2.5 px-3 py-2 text-sm font-semibold rounded-xl transition-all duration-150 ${
                active
                  ? 'bg-primary/8 text-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent/60'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[18px] transition-all`}
                style={{ fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              {item.label}
              {active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 pb-4 space-y-2">
        <div className="px-0 pb-2 border-t border-border/20 pt-2">
          <ThemeToggle />
        </div>
        <div className="bg-primary/6 border border-primary/12 p-4 rounded-2xl">
          <p className="text-xs font-bold text-primary mb-1">Growth Plan</p>
          <p className="text-[11px] text-muted-foreground mb-3 leading-relaxed">Unlock advanced reports and custom retention filters.</p>
          <button className="w-full py-1.5 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary-dim transition-colors">
            Upgrade
          </button>
        </div>
        <form action="/api/logout" method="POST">
          <button type="submit" className="w-full py-2 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-accent/60 rounded-xl transition-colors">
            Sign Out
          </button>
        </form>
      </div>
    </aside>

  )
}
