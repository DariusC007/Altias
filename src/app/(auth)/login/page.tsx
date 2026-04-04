'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Loader2 } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/dashboard')
      router.refresh()
    }
  }

  return (
    <div className="bg-background text-on-background min-h-screen flex items-center justify-center p-6 selection:bg-primary-container selection:text-on-primary-container">
      <div className="w-full max-w-md space-y-12">
        <header className="flex flex-col items-center text-center space-y-6">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-xl">
              <span className="material-symbols-outlined text-on-primary" style={{ fontVariationSettings: "'FILL' 1" }}>analytics</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tighter text-on-surface">Altias</h1>
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight text-on-surface">Welcome back</h2>
            <p className="text-on-surface-variant text-sm font-medium">Welcome back to your analytics dashboard.</p>
          </div>
        </header>

        <main className="bg-surface-container-lowest p-8 rounded-xl shadow-[0_40px_100px_-20px_rgba(42,52,57,0.04)] transition-all duration-300">
          {error && (
            <div className="mb-6 p-4 bg-error-container/20 border border-error/20 text-error text-sm rounded-lg flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
              <span className="material-symbols-outlined shrink-0 text-[20px]">error</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-4">
              <div className="group">
                <label className="block text-xs font-semibold uppercase tracking-widest text-on-surface-variant mb-2 ml-1" htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  required
                  placeholder="name@company.com"
                  className="w-full px-4 py-3 rounded-xl bg-surface-container-highest border-0 outline-none focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest text-on-surface placeholder:text-outline transition-all duration-200 text-sm"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="group">
                <div className="flex justify-between items-center mb-2 ml-1">
                  <label className="block text-xs font-semibold uppercase tracking-widest text-on-surface-variant" htmlFor="password">Password</label>
                  <a href="#" className="text-xs font-semibold text-primary hover:text-primary-dim transition-colors">Forgot password?</a>
                </div>
                <input
                  type="password"
                  id="password"
                  required
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl bg-surface-container-highest border-0 outline-none focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest text-on-surface placeholder:text-outline transition-all duration-200 text-sm"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-primary text-on-primary font-semibold rounded-xl hover:bg-primary-dim active:scale-[0.98] transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-70 group"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-0.5 transition-transform" data-icon="arrow_forward">arrow_forward</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-surface-container flex justify-center">
            <p className="text-sm text-on-surface-variant">
              Don't have an account?
              <Link href="/register" className="text-primary font-semibold hover:text-primary-dim transition-colors ml-1">Create an account</Link>
            </p>
          </div>
        </main>

        <footer className="flex justify-center space-x-8">
          <a href="#" className="text-xs font-medium text-outline hover:text-on-surface-variant transition-colors">Privacy Policy</a>
          <a href="#" className="text-xs font-medium text-outline hover:text-on-surface-variant transition-colors">Terms of Service</a>
          <a href="#" className="text-xs font-medium text-outline hover:text-on-surface-variant transition-colors">Support</a>
        </footer>
      </div>

      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]"></div>
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] rounded-full bg-indigo-200/10 blur-[120px]"></div>
      </div>
    </div>
  )
}
