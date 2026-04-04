'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Loader2 } from 'lucide-react'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${location.origin}/auth/callback`,
        data: {
          full_name: fullName,
        }
      },
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      setSuccess(true)
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <div className="w-full max-w-md bg-surface-container-lowest p-10 rounded-xl shadow-ambient border border-border/20 text-center">
          <div className="w-16 h-16 bg-primary-container text-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 19v-8.93a2 2 0 01.89-1.664l7-4.666a2 2 0 012.22 0l7 4.666A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-1.14.76a2 2 0 01-2.22 0l-1.14-.76" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold mb-3 text-foreground tracking-tight">Check your inbox</h1>
          <p className="text-on-surface-variant font-medium text-sm leading-relaxed mb-8">
            We've sent a temporary login link to <span className="font-bold text-foreground">{email}</span>. Please check your email to continue.
          </p>
          <Link href="/login" className="inline-flex w-full items-center justify-center bg-surface-container-high hover:bg-surface-container-highest text-foreground py-3 rounded-lg text-sm font-bold transition-colors">
            Return to login
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col justify-center items-center px-4">
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px]"></div>
        <div className="absolute top-[60%] -right-[5%] w-[30%] h-[50%] rounded-full bg-secondary/5 blur-[100px]"></div>
      </div>

      <main className="w-full max-w-[440px] flex flex-col gap-8 animate-in fade-in duration-700">
        <header className="text-center space-y-3">
          <div className="flex justify-center items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-xl">
              <span className="material-symbols-outlined text-on-primary text-2xl" data-icon="analytics">analytics</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tighter text-on-surface">Altias</h1>
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-on-surface">Create your account</h2>
          <p className="text-on-surface-variant text-sm max-w-[320px] mx-auto leading-relaxed">
            Start tracking your website analytics with simplicity.
          </p>
        </header>

        <div className="bg-surface-container-lowest p-8 rounded-xl shadow-[0_4px_20px_rgba(42,52,57,0.04)] border border-outline-variant/10">
          
          {error && (
            <div className="mb-6 p-4 bg-error-container/20 border border-error/20 text-error text-sm rounded-lg flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
              <span className="material-symbols-outlined shrink-0 text-[20px]">error</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-5">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-on-surface-variant uppercase tracking-wider" htmlFor="full_name">Full Name</label>
              <div className="relative group">
                <input
                  type="text"
                  id="full_name"
                  placeholder="John Doe"
                  className="w-full bg-surface-container-highest border-transparent rounded-lg px-4 py-3 text-sm text-on-surface focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest focus:border-primary transition-all duration-200 outline-none"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-outline">
                  <span className="material-symbols-outlined text-[20px]" data-icon="person">person</span>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-on-surface-variant uppercase tracking-wider" htmlFor="email">Email Address</label>
              <div className="relative group">
                <input
                  type="email"
                  id="email"
                  required
                  placeholder="name@company.com"
                  className="w-full bg-surface-container-highest border-transparent rounded-lg px-4 py-3 text-sm text-on-surface focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest focus:border-primary transition-all duration-200 outline-none"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-outline">
                  <span className="material-symbols-outlined text-[20px]" data-icon="mail">mail</span>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-on-surface-variant uppercase tracking-wider" htmlFor="password">Password</label>
              <div className="relative group">
                <input
                  type="password"
                  id="password"
                  required
                  placeholder="••••••••"
                  className="w-full bg-surface-container-highest border-transparent rounded-lg px-4 py-3 text-sm text-on-surface focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest focus:border-primary transition-all duration-200 outline-none"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={6}
                />
                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-outline">
                  <span className="material-symbols-outlined text-[20px]" data-icon="lock">lock</span>
                </div>
              </div>
              <p className="text-[10px] text-on-surface-variant mt-1 px-1">Must be at least 6 characters long.</p>
            </div>

            <div className="flex items-start gap-3 py-2">
              <input type="checkbox" id="terms" required className="mt-1 h-4 w-4 rounded border-outline-variant text-primary focus:ring-primary bg-surface-container-highest" />
              <label htmlFor="terms" className="text-xs text-on-surface-variant leading-normal">
                I agree to the <a href="#" className="text-primary-dim font-medium hover:underline">Terms of Service</a> and <a href="#" className="text-primary-dim font-medium hover:underline">Privacy Policy</a>.
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-on-primary font-semibold py-3.5 rounded-lg hover:bg-primary-dim active:scale-[0.98] transition-all duration-150 flex items-center justify-center gap-2 disabled:opacity-70 group"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <span className="material-symbols-outlined text-[18px] group-hover:translate-x-0.5 transition-transform" data-icon="arrow_forward">arrow_forward</span>
                </>
              )}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-outline-variant/10"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase tracking-widest font-semibold">
              <span className="bg-surface-container-lowest px-4 text-outline">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 px-4 py-3 border border-outline-variant/20 rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors active:scale-95 duration-150">
              <span className="font-bold text-xs text-on-surface text-[#4285F4]">G</span>
              <span className="text-xs font-medium text-on-surface">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-3 border border-outline-variant/20 rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors active:scale-95 duration-150">
              <span className="material-symbols-outlined text-on-surface text-[20px]" data-icon="terminal">terminal</span>
              <span className="text-xs font-medium text-on-surface">GitHub</span>
            </button>
          </div>
        </div>

        <footer className="text-center">
          <p className="text-sm text-on-surface-variant">
            Already have an account?
            <Link href="/login" className="text-primary font-semibold hover:text-primary-dim transition-colors ml-1">Sign in</Link>
          </p>
        </footer>
      </main>

      <div className="mt-16 flex items-center gap-8 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
        <div className="flex items-center gap-1.5 grayscale">
          <span className="material-symbols-outlined text-xs" data-icon="shield_check">shield</span>
          <span className="text-[10px] font-bold tracking-widest uppercase">GDPR Compliant</span>
        </div>
        <div className="flex items-center gap-1.5 grayscale">
          <span className="material-symbols-outlined text-xs" data-icon="encrypted">encrypted</span>
          <span className="text-[10px] font-bold tracking-widest uppercase">AES-256 Security</span>
        </div>
        <div className="flex items-center gap-1.5 grayscale">
          <span className="material-symbols-outlined text-xs" data-icon="public">public</span>
          <span className="text-[10px] font-bold tracking-widest uppercase">Global Nodes</span>
        </div>
      </div>
    </div>
  )
}
