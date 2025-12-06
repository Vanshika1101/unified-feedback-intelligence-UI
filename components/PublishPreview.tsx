interface PublishPreviewProps {
  websiteSnippet?: string
  storeReply?: string
}

export default function PublishPreview({
  websiteSnippet,
  storeReply,
}: PublishPreviewProps) {
  const defaultWebsiteSnippet =
    'See how real families experienced cashless claims with us at hospitals like MediCare City and Metro Care. We handle the paperwork so you can focus on getting better.'

  const defaultStoreReply =
    'Thank you for trusting us during your claim. We\'re glad the experience felt seamless. If you ever need us again, our team and hospital partners are just a tap away.'

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Publish preview
        </h2>
        <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
          AI-generated
        </span>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Website widget snippet
          </h3>
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-700 dark:text-gray-300">
              {websiteSnippet || defaultWebsiteSnippet}
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Store reply template
          </h3>
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-700 dark:text-gray-300">
              {storeReply || defaultStoreReply}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          In a real integration, this preview would sync to your CRM, martech or app store console.
        </p>
      </div>
    </div>
  )
}

