import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

// Only follow same-origin paths. Anything else (e.g. "@evil.com" or "//evil.com")
// would let a crafted link send the user to another site after sign-in.
function safeRedirect(next: string | null, origin: string): URL {
  const fallback = new URL('/dashboard', origin)
  if (!next?.startsWith('/')) return fallback
  try {
    const target = new URL(next, origin)
    return target.origin === origin ? target : fallback
  } catch {
    return fallback
  }
}

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')

  if (code) {
    const supabase = createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      return NextResponse.redirect(safeRedirect(searchParams.get('next'), origin))
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/login?error=Could not authenticate user`)
}
