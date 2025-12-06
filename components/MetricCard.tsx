import React from 'react'

interface MetricCardProps {
  title: string
  value?: string | number
  trend?: {
    value: string
    isPositive: boolean
  }
  detail?: string
  description?: string
  icon: string
  badge?: string
  items?: Array<{
    label: string
    tag: { text: string; color: 'green' | 'red' | 'gray' }
  }>
}

export default function MetricCard({
  title,
  value,
  trend,
  detail,
  description,
  icon,
  badge,
  items,
}: MetricCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 relative">
      <div className="absolute top-4 right-4 text-2xl">{icon}</div>
      
      <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2 pr-8">
        {title}
      </h3>
      
      {value !== undefined && (
        <div className="mb-2">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-900 dark:text-white">
              {value}
            </span>
            {trend && (
              <span
                className={`text-sm font-medium ${
                  trend.isPositive ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {trend.isPositive ? '↑' : '↓'} {trend.value}
              </span>
            )}
          </div>
          {detail && (
            <span className="inline-block mt-2 px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full">
              {detail}
            </span>
          )}
        </div>
      )}
      
      {description && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          {description}
        </p>
      )}
      
      {items && (
        <div className="space-y-2 mt-4">
          {items.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {item.label}
              </span>
              <span
                className={`px-2 py-1 text-xs rounded-full ${
                  item.tag.color === 'green'
                    ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                    : item.tag.color === 'red'
                    ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                    : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                }`}
              >
                {item.tag.text}
              </span>
            </div>
          ))}
        </div>
      )}
      
      {badge && (
        <div className="absolute top-4 right-4">
          <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
            {badge}
          </span>
        </div>
      )}
    </div>
  )
}

