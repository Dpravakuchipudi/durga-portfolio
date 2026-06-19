import LoadingSkeleton from '@/components/portfolio/LoadingSkeleton'

export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header skeleton */}
      <div className="sticky top-0 bg-gray-950/95 border-b border-gray-800">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-3 animate-pulse">
          <div className="w-11 h-11 rounded-lg bg-gray-800 shrink-0" />
          <div className="flex-1 h-10 rounded-xl bg-gray-800" />
          <div className="w-24 h-9 rounded-lg bg-gray-800 shrink-0" />
        </div>
        <div className="max-w-4xl mx-auto px-4 flex gap-4 pb-1 animate-pulse">
          {['About', 'Projects', 'Experience', 'Contact'].map((tab) => (
            <div key={tab} className="h-8 w-20 bg-gray-800 rounded" />
          ))}
        </div>
      </div>

      {/* Content skeleton */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <LoadingSkeleton />
      </div>
    </div>
  )
}
