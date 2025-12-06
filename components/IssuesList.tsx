import Button from './Button'

interface IssuesListProps {
  title: string
  issues: string[]
  buttonText?: string
  onButtonClick?: () => void
}

export default function IssuesList({
  title,
  issues,
  buttonText,
  onButtonClick,
}: IssuesListProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        {title}
      </h3>
      
      <ul className="space-y-3 mb-6">
        {issues.map((issue, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className="text-red-600 dark:text-red-400 mt-1">•</span>
            <span className="text-sm text-gray-700 dark:text-gray-300 flex-1">
              {issue}
            </span>
          </li>
        ))}
      </ul>
      
      {buttonText && (
        <Button variant="primary" onClick={onButtonClick} className="w-full">
          {buttonText}
        </Button>
      )}
    </div>
  )
}

