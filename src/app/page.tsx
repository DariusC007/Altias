import Link from 'next/link'
import { ArrowRight, BarChart2, Shield, Zap, Activity } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary-container selection:text-on-primary-container flex flex-col font-sans overflow-x-hidden">
      {/* Navigation */}
      <header className="absolute top-0 w-full z-50">
        <nav className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-primary" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v18h18M7 16l4-4 4 4 4-8" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">Altias</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/login" className="text-sm font-semibold text-on-surface-variant hover:text-foreground transition-colors hidden sm:block">
              Log in
            </Link>
            <Link href="/register" className="text-sm font-semibold bg-surface-container-high hover:bg-surface-container-highest text-foreground px-5 py-2.5 rounded-lg transition-colors">
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col">
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-24 px-6 flex flex-col items-center text-center">
          
          <div className="relative z-10 max-w-4xl mx-auto space-y-8 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest shadow-ambient border border-border/10 text-xs font-semibold text-primary tracking-wide uppercase mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span className="flex h-1.5 w-1.5 rounded-full bg-primary animate-pulse"></span>
              The Digital Curator
            </div>
            
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-foreground leading-[1.05] animate-in fade-in slide-in-from-bottom-6 duration-1000">
              Analytics without <br className="hidden sm:block" /> the clutter.
            </h1>
            
            <p className="text-lg sm:text-xl text-on-surface-variant max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
              A sophisticated filter in a crowded industry. Get the insights you need in a calm, lightweight, and privacy-focused environment.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-6 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
              <Link 
                href="/register" 
                className="bg-primary text-primary-foreground px-8 py-3.5 rounded-xl font-semibold hover:bg-primary-dim active:scale-[0.98] transition-all duration-200 shadow-ambient flex items-center justify-center gap-2 group"
              >
                Start free trial
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/login" 
                className="bg-transparent text-foreground px-8 py-3.5 rounded-xl font-semibold hover:bg-surface-container active:scale-[0.98] transition-all duration-200 flex items-center justify-center"
              >
                View live demo
              </Link>
            </div>
          </div>

          {/* Abstract Dashboard Mockup */}
          <div className="relative z-10 w-full max-w-5xl mx-auto mt-24 pt-10 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
            {/* The Layering Principle from Design System */}
            <div className="relative w-full aspect-[16/9] rounded-xl bg-surface-container-low shadow-ambient flex flex-col p-4 sm:p-8">
              
              <div className="flex-1 bg-surface-container-lowest rounded-lg shadow-sm border border-border/10 flex flex-col overflow-hidden">
                <div className="h-16 border-b border-surface-container flex items-center px-6 gap-6 bg-surface-container-lowest">
                  <div className="text-lg font-semibold tracking-tight text-foreground">Overview</div>
                  <div className="text-sm font-medium text-on-surface-variant">Acquisition</div>
                  <div className="text-sm font-medium text-on-surface-variant">Behavior</div>
                </div>

                <div className="flex-1 p-6 md:p-10 flex flex-col gap-8 bg-surface-container-lowest">
                  <div className="flex justify-between items-end">
                    <div className="space-y-1 text-left">
                      <p className="text-sm font-semibold text-on-surface-variant tracking-wide">TOTAL VISITORS</p>
                      <p className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground">24,592</p>
                    </div>
                    <div className="hidden sm:flex px-3 py-1.5 bg-secondary-container text-on-secondary-container rounded-md text-sm font-semibold items-center gap-1">
                      <Activity className="w-4 h-4" /> +14.5%
                    </div>
                  </div>
                  
                  {/* The Sparkline aesthetic */}
                  <div className="flex-1 w-full bg-surface relative flex items-end">
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent opacity-50"></div>
                     <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-1 h-[80%] pb-0">
                       {[40, 20, 60, 45, 80, 55, 90, 70, 85, 45, 60, 100].map((h, i) => (
                         <div key={i} className="flex-1 bg-primary/20 rounded-t-sm" style={{ height: `${h}%` }}></div>
                       ))}
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-surface-container-lowest border-t border-surface-container">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                {
                  icon: <Shield className="w-6 h-6 text-primary" />,
                  title: "Privacy First",
                  desc: "Reject the cookie banner. Altias uses an anonymized tracking methodology that complies with GDPR."
                },
                {
                  icon: <Zap className="w-6 h-6 text-primary" />,
                  title: "Lightning Fast",
                  desc: "A script so lightweight it loads instantly. No heavy SDKs, no bloat, just the raw data you need."
                },
                {
                  icon: <BarChart2 className="w-6 h-6 text-primary" />,
                  title: "Calm Interface",
                  desc: "Designed like a premium financial journal, prioritizing blank space and precise typography over overwhelming charts."
                }
              ].map((feature, i) => (
                <div key={i} className="flex flex-col">
                  <div className="w-12 h-12 rounded-lg bg-primary-container flex items-center justify-center mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 tracking-tight text-foreground">{feature.title}</h3>
                  <p className="text-on-surface-variant font-medium leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
