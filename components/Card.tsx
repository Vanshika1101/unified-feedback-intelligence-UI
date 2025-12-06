import React from 'react'

interface CardProps {
  children: React.ReactNode
  title?: string
  className?: string
}

export default function Card({ children, title, className = '' }: CardProps) {
  return (
    <div className={`p-6 border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm ${className}`}>
      {title && (
        <h3 className="text-xl font-semibold mb-4">{title}</h3>
      )}
      {children}
    </div>
  )
}

