import MetricCard from '@/components/MetricCard'
import BarChart from '@/components/BarChart'
import DonutChart from '@/components/DonutChart'
import Button from '@/components/Button'

export default function Dashboard() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
              High-level view of how claim experiences are being talked about across channels and which stories or issues need your attention.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
            </button>
            <Button variant="primary">
              AI-generated trends
            </Button>
          </div>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Total reviews ingested"
          value="3,240"
          trend={{ value: '+22% vs last month', isPositive: true }}
          description="From Google, stores, in-app and email feedback."
          icon="💬"
        />
        
        <MetricCard
          title="Positive testimonials"
          value="78%"
          detail="1,120 story-ready"
          description="AI-verified, claim-linked positive experiences."
          icon="⭐"
        />
        
        <MetricCard
          title="Negative cases to close"
          value="42"
          detail="18 breaching SLA"
          description="Flowing into the closure board for follow-up."
          icon="⚠️"
        />
        
        <MetricCard
          title="Trending hospitals / diseases"
          icon="📈"
          items={[
            { label: 'MediCare City Knee replacement', tag: { text: 'Story-rich', color: 'green' } },
            { label: 'Sunrise Hospital Cardiac', tag: { text: 'Needs fix', color: 'red' } },
            { label: 'Metro Care Maternity', tag: { text: 'Mixed', color: 'gray' } },
          ]}
        />
      </div>

      {/* Charts and Data Source Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <BarChart
            title="Channel mix"
            description="Where ClaimStory AI is listening today."
            data={[
              { label: 'In-app NPS', value: 1300 },
              { label: 'Email', value: 900 },
              { label: 'Twitter / X', value: 400 },
              { label: 'Google Reviews', value: 200 },
            ]}
            maxValue={1400}
          />
        </div>
        
        <div className="lg:col-span-1">
          <DonutChart
            title="Sentiment split"
            description="Aggregated across all connected sources."
            data={[
              { label: 'Positive', value: 78, color: '#10b981' },
              { label: 'Negative', value: 15, color: '#ef4444' },
              { label: 'Neutral', value: 7, color: '#6b7280' },
            ]}
            badge="AI-generated"
          />
        </div>
        
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 h-full flex flex-col">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
              Add data source
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 flex-1">
              Wire a new review or NPS channel in seconds. Connect Google Reviews, app stores, email inboxes or NPS events. ClaimStory AI will start linking and enriching them automatically.
            </p>
            <Button variant="primary" className="w-full">
              Go to data connections
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

