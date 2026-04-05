'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Sidebar() {
  const pathname = usePathname()

  const isActive = (path: string) => {
    return pathname.startsWith(path)
      ? "text-slate-900 dark:text-slate-50 bg-slate-200 dark:bg-slate-800"
      : "text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800"
  }

  return (
    <aside className="flex flex-col h-screen w-64 border-r border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 sticky top-0 shrink-0">
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-on-primary">
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>analytics</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-50 tracking-tight">Altias</h1>
            <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold opacity-70">Analytics</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 px-4 space-y-1">
        <Link href="/dashboard" className={`flex items-center gap-3 px-3 py-2 text-sm font-medium transition-all duration-200 rounded-md ${pathname === '/dashboard' ? "text-slate-900 dark:text-slate-50 bg-slate-200 dark:bg-slate-800" : "text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800"}`}>
          <span className="material-symbols-outlined text-[20px]">dashboard</span>
          Dashboard
        </Link>
        <Link href="/dashboard" className={`flex items-center gap-3 px-3 py-2 text-sm font-medium transition-all duration-200 rounded-md ${pathname !== '/dashboard' && pathname.startsWith('/dashboard') ? "text-slate-900 dark:text-slate-50 bg-slate-200 dark:bg-slate-800" : "text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800"}`}>
          <span className="material-symbols-outlined text-[20px]">web</span>
          Sites
        </Link>
        <Link href="/settings" className={`flex items-center gap-3 px-3 py-2 text-sm font-medium transition-all duration-200 rounded-md ${isActive('/settings')}`}>
          <span className="material-symbols-outlined text-[20px]">settings</span>
          Settings
        </Link>
        <Link href="/account" className={`flex items-center gap-3 px-3 py-2 text-sm font-medium transition-all duration-200 rounded-md ${isActive('/account')}`}>
          <span className="material-symbols-outlined text-[20px]">manage_accounts</span>
          Account
        </Link>
        <Link href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all duration-200 rounded-md">
          <span className="material-symbols-outlined text-[20px]">payments</span>
          Billing
        </Link>
      </nav>
      <div className="p-4 mt-auto">
        <div className="bg-primary-container p-4 rounded-xl">
          <p className="text-xs font-semibold text-on-primary-container mb-2">Growth Plan</p>
          <p className="text-[11px] text-on-primary-container opacity-80 mb-3 leading-relaxed">Unlock advanced reporting and site filters.</p>
          <button className="w-full py-2 bg-primary text-on-primary text-xs font-bold rounded-lg hover:opacity-90 transition-opacity">Upgrade</button>
        </div>
        <form action="/api/logout" method="POST" className="mt-4">
          <button type="submit" className="w-full py-2 border border-outline-variant/30 text-on-surface-variant text-xs font-bold rounded-lg hover:bg-surface-container-low transition-colors">
            Sign Out
          </button>
        </form>
      </div>
    </aside>
  )
}
