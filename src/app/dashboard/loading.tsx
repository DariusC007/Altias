export default function DashboardLoading() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-pulse">
      <div className="flex items-center justify-between mb-8">
        <div className="h-9 w-40 bg-input rounded-xl" />
        <div className="h-9 w-24 bg-input rounded-lg" />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-card rounded-2xl p-6 border border-border/30">
            <div className="h-4 w-28 bg-input rounded mb-4" />
            <div className="h-8 w-16 bg-input rounded" />
          </div>
        ))}
      </div>

      <div className="mt-8">
        <div className="h-6 w-32 bg-input rounded mb-4" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-card p-6 rounded-2xl border border-border/50 h-40" />
          ))}
        </div>
      </div>
    </main>
  )
}
