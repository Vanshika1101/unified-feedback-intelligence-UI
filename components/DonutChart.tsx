'use client'

interface DonutChartProps {
  title: string
  description: string
  data: Array<{
    label: string
    value: number
    color: string
  }>
  badge?: string
}

export default function DonutChart({ title, description, data, badge }: DonutChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0)
  
  // Calculate angles for SVG
  let currentAngle = -90 // Start at top
  const segments = data.map((item) => {
    const percentage = (item.value / total) * 100
    const angle = (item.value / total) * 360
    const startAngle = currentAngle
    currentAngle += angle
    
    return {
      ...item,
      percentage,
      startAngle,
      angle,
    }
  })

  // SVG path calculations for donut chart
  const radius = 60
  const innerRadius = 40
  const centerX = 80
  const centerY = 80

  const createArcPath = (startAngle: number, endAngle: number) => {
    const start = ((startAngle - 90) * Math.PI) / 180
    const end = ((endAngle - 90) * Math.PI) / 180
    
    const x1 = centerX + radius * Math.cos(start)
    const y1 = centerY + radius * Math.sin(start)
    const x2 = centerX + radius * Math.cos(end)
    const y2 = centerY + radius * Math.sin(end)
    
    const x3 = centerX + innerRadius * Math.cos(end)
    const y3 = centerY + innerRadius * Math.sin(end)
    const x4 = centerX + innerRadius * Math.cos(start)
    const y4 = centerY + innerRadius * Math.sin(start)
    
    const largeArc = end - start > Math.PI ? 1 : 0
    
    return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} L ${x3} ${y3} A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4} Z`
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 relative">
      {badge && (
        <div className="absolute top-4 right-4">
          <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
            {badge}
          </span>
        </div>
      )}
      
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
        {title}
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
        {description}
      </p>
      
      <div className="flex items-center justify-center">
        <div className="relative w-40 h-40">
          <svg width="160" height="160" viewBox="0 0 160 160" className="transform -rotate-90">
            {segments.map((segment, index) => {
              const startAngle = segment.startAngle
              const endAngle = segment.startAngle + segment.angle
              
              return (
                <path
                  key={index}
                  d={createArcPath(startAngle, endAngle)}
                  fill={segment.color}
                  stroke="white"
                  strokeWidth="2"
                />
              )
            })}
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center transform rotate-90">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {total}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Total
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-6 space-y-2">
        {segments.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {item.label}
              </span>
            </div>
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {item.percentage.toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

