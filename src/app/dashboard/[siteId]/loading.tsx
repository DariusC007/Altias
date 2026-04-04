export default function SiteLoading() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-pulse">
      {/* Header */}
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="h-4 w-24 bg-input rounded mb-3" />
          <div className="h-9 w-48 bg-input rounded" />
        </div>
        <div className="flex gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-10 w-20 bg-input rounded-xl" />
          ))}
        </div>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-card p-6 rounded-3xl border border-border/30">
            <div className="h-4 w-28 bg-input rounded mb-3" />
            <div className="h-9 w-20 bg-input rounded" />
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-card p-8 rounded-3xl border border-border/30 mb-8">
        <div className="h-6 w-36 bg-input rounded mb-8" />
        <div className="h-[400px] bg-input rounded-2xl" />
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-card p-8 rounded-3xl border border-border/30">
            <div className="h-6 w-28 bg-input rounded mb-6" />
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, j) => (
                <div key={j} className="flex justify-between">
                  <div className="h-4 w-32 bg-input rounded" />
                  <div className="h-4 w-8 bg-input rounded" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
