interface StoryListProps {
  title: string
  stories: string[]
  badge?: string
}

export default function StoryList({ title, stories, badge }: StoryListProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 relative">
      {badge && (
        <div className="absolute bottom-4 right-4">
          <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
            {badge}
          </span>
        </div>
      )}
      
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        {title}
      </h3>
      
      <ul className="space-y-3">
        {stories.map((story, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className="text-purple-600 dark:text-purple-400 mt-1">•</span>
            <span className="text-sm text-gray-700 dark:text-gray-300 flex-1">
              {story}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

