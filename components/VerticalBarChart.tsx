'use client'

interface VerticalBarChartProps {
  title: string
  subtitle: string
  data: Array<{
    label: string
    value: number
  }>
  maxValue: number
  minValue: number
  badge?: string
  barColor?: string
}

export default function VerticalBarChart({
  title,
  subtitle,
  data,
  maxValue,
  minValue,
  badge,
  barColor = '#9333ea',
}: VerticalBarChartProps) {
  const range = maxValue - minValue
  const step = range / 4

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 relative">
      {badge && (
        <div className="absolute top-4 right-4">
          <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
            {badge}
          </span>
        </div>
      )}
      
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1 pr-16">
        {title}
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
        {subtitle}
      </p>
      
      <div className="flex items-end gap-4 h-48">
        {/* Y-axis labels */}
        <div className="flex flex-col justify-between h-full pb-8 text-xs text-gray-500 dark:text-gray-400">
          {[maxValue, maxValue - step, maxValue - step * 2, maxValue - step * 3, minValue].map((val, idx) => (
            <span key={idx}>{val.toFixed(1)}</span>
          ))}
        </div>
        
        {/* Bars */}
        <div className="flex-1 flex items-end gap-4">
          {data.map((item, index) => {
            const percentage = ((item.value - minValue) / range) * 100
            return (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="w-full flex flex-col items-center">
                  <div
                    className="w-full rounded-t"
                    style={{
                      height: `${percentage}%`,
                      backgroundColor: barColor,
                      minHeight: '8px',
                    }}
                  />
                </div>
                <div className="mt-2 text-xs text-gray-700 dark:text-gray-300 text-center">
                  {item.label}
                </div>
                <div className="mt-1 text-xs font-medium text-gray-900 dark:text-white">
                  {item.value.toFixed(1)}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

