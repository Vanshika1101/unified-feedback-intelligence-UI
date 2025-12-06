import FilterBar from '@/components/FilterBar'
import ReviewTable from '@/components/ReviewTable'

export default function Reviews() {
  const sampleReviews = [
    {
      reviewer: 'A*** S.',
      rating: 5,
      sentiment: 'Positive' as const,
      tags: ['MediCare City', 'Knee replacement', 'Health', 'Family floater'],
      linkStatus: 'Verified Claim' as const,
      source: 'Google Review',
    },
    {
      reviewer: 'R*** P.',
      rating: 2,
      sentiment: 'Negative' as const,
      tags: ['Sunrise Hospital', 'Cardiac', 'Health', 'Individual'],
      linkStatus: 'Verified Claim' as const,
      source: 'Play Store',
    },
    {
      reviewer: 'M*** I.',
      rating: 4,
      sentiment: 'Neutral' as const,
      tags: ['Metro Care', 'Maternity', 'Health', 'Family floater'],
      linkStatus: 'Not Linked' as const,
      source: 'In-app NPS',
    },
    {
      reviewer: 'J*** K.',
      rating: 5,
      sentiment: 'Positive' as const,
      tags: ['City Hospital', 'General', 'Health', 'Individual'],
      linkStatus: 'Verified Claim' as const,
      source: 'Google Review',
    },
    {
      reviewer: 'S*** M.',
      rating: 1,
      sentiment: 'Negative' as const,
      tags: ['Sunrise Hospital', 'Emergency', 'Health', 'Family floater'],
      linkStatus: 'Verified Claim' as const,
      source: 'Play Store',
    },
  ]

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Review stream
            </h1>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
              All reviews and NPS verbatims in one place, with AI sentiment, tags and claim-link status.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 text-sm font-medium rounded-full">
            <span>⭐</span>
            AI-enriched
          </span>
        </div>
      </div>

      {/* Unified Inbox Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Unified inbox
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          Click any review to see reasoning, claim match and suggested actions.
        </p>
        
        <FilterBar />
        
        <ReviewTable reviews={sampleReviews} />
      </div>
    </div>
  )
}
