'use client'

interface Review {
  reviewer: string
  rating: number
  sentiment: 'Positive' | 'Negative' | 'Neutral'
  tags: string[]
  linkStatus: 'Verified Claim' | 'Not Linked'
  source: string
}

interface ReviewTableProps {
  reviews: Review[]
}

export default function ReviewTable({ reviews }: ReviewTableProps) {
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'Positive':
        return 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
      case 'Negative':
        return 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
      case 'Neutral':
        return 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const renderStars = (rating: number) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating)
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-700">
            <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
              Reviewer
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
              Rating
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
              Sentiment
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
              Tags
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
              Link status
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-gray-700 dark:text-gray-300">
              Source
            </th>
          </tr>
        </thead>
        <tbody>
          {reviews.map((review, index) => (
            <tr
              key={index}
              className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors"
            >
              <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">
                {review.reviewer}
              </td>
              <td className="py-3 px-4 text-sm text-yellow-500">
                {renderStars(review.rating)}
              </td>
              <td className="py-3 px-4">
                <span
                  className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getSentimentColor(
                    review.sentiment
                  )}`}
                >
                  {review.sentiment}
                </span>
              </td>
              <td className="py-3 px-4">
                <div className="flex flex-wrap gap-1">
                  {review.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="inline-block px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </td>
              <td className="py-3 px-4">
                <span
                  className={`text-sm ${
                    review.linkStatus === 'Verified Claim'
                      ? 'text-purple-600 dark:text-purple-400 font-medium'
                      : 'text-gray-500 dark:text-gray-400'
                  }`}
                >
                  {review.linkStatus}
                </span>
              </td>
              <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                {review.source}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

