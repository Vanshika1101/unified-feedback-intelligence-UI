export default function TopBar() {
  return (
    <div className="w-full bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
          CS
        </div>
        <div>
          <h1 className="font-bold text-sm">ClaimStory AI</h1>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            Verified claim experience & testimonial engine.
          </p>
        </div>
      </div>
      <button className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-purple-700 transition-colors">
        <span>⭐</span>
        AI-generated insights (mock)
      </button>
    </div>
  )
}

