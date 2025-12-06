'use client'

interface FilterButton {
  label: string
  icon?: string
  color?: 'yellow' | 'orange' | 'gray'
}

export default function FilterBar() {
  const filterButtons: FilterButton[] = [
    { label: 'Positive', icon: '⭐', color: 'yellow' },
    { label: 'Negative', icon: '⚠️', color: 'orange' },
    { label: 'Hospital', color: 'gray' },
    { label: 'Disease', color: 'gray' },
    { label: 'Garage', color: 'gray' },
    { label: 'Health LoB', color: 'gray' },
    { label: 'Auto LoB', color: 'gray' },
  ]

  const getButtonColor = (color?: string) => {
    switch (color) {
      case 'yellow':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300 hover:bg-yellow-200 dark:hover:bg-yellow-800'
      case 'orange':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300 hover:bg-orange-200 dark:hover:bg-orange-800'
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2 mb-4">
      {filterButtons.map((button, index) => (
        <button
          key={index}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors flex items-center gap-1 ${getButtonColor(
            button.color
          )}`}
        >
          {button.icon && <span>{button.icon}</span>}
          {button.label}
        </button>
      ))}
      
      <select className="px-3 py-1.5 rounded-full text-sm font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-0 cursor-pointer">
        <option>Journey</option>
      </select>
      
      <select className="px-3 py-1.5 rounded-full text-sm font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-0 cursor-pointer">
        <option>Sub-journey</option>
      </select>
      
      <button className="p-1.5 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
        </svg>
      </button>
    </div>
  )
}

