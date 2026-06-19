export default function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="rounded-xl bg-gray-900 border border-gray-800 p-5 flex flex-col gap-3 animate-pulse">
          <div className="flex justify-between items-center">
            <div className="h-5 bg-gray-800 rounded w-2/3" />
            <div className="h-5 w-5 bg-gray-800 rounded-full" />
          </div>
          <div className="h-5 bg-gray-800 rounded w-20" />
          <div className="space-y-2">
            <div className="h-3 bg-gray-800 rounded w-full" />
            <div className="h-3 bg-gray-800 rounded w-4/5" />
          </div>
          <div className="flex gap-2">
            <div className="h-5 bg-gray-800 rounded-full w-16" />
            <div className="h-5 bg-gray-800 rounded-full w-20" />
            <div className="h-5 bg-gray-800 rounded-full w-14" />
          </div>
          <div className="h-3 bg-gray-800 rounded w-5/6 mt-1" />
        </div>
      ))}
    </div>
  )
}
