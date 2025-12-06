import VerticalBarChart from '@/components/VerticalBarChart'
import HorizontalBarChart from '@/components/HorizontalBarChart'
import StoryList from '@/components/StoryList'
import IssuesList from '@/components/IssuesList'

export default function Insights() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          AI insights reports
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
          Simple, hackathon-ready views that show where stories shine and where claim journeys need work.
        </p>
      </div>

      {/* Row 1: Sentiment by hospital and Common claim issues */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <VerticalBarChart
          title="Sentiment by hospital"
          subtitle="Average experience score across top claim hospitals."
          data={[
            { label: 'MediCare City', value: 4.6 },
            { label: 'Sunrise', value: 3.7 },
            { label: 'Metro Care', value: 4.2 },
            { label: 'CityHealth', value: 3.9 },
          ]}
          maxValue={5}
          minValue={3}
          badge="AI-generated"
          barColor="#9333ea"
        />

        <HorizontalBarChart
          title="Common claim issues"
          subtitle="Clustered topics from negative and mixed reviews."
          data={[
            { label: 'Pre-auth delay', value: 85 },
            { label: 'Discharge billing', value: 62 },
            { label: 'Documentation', value: 48 },
            { label: 'Communication gaps', value: 35 },
          ]}
          maxValue={100}
          badge="AI-clustered"
          barColor="#10b981"
        />
      </div>

      {/* Row 2: Disease-wise, Top stories, and Top issues */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <VerticalBarChart
          title="Disease-wise experience distribution"
          subtitle=""
          data={[
            { label: 'Cardiac', value: 3.9 },
            { label: 'Knee replacement', value: 4.4 },
            { label: 'Maternity', value: 4.2 },
            { label: 'Oncology', value: 3.6 },
          ]}
          maxValue={5}
          minValue={3}
          barColor="#a78bfa"
        />

        <StoryList
          title="Top stories to feature this month"
          stories={[
            'MediCare City Knee replacement: seamless approvals and discharge.',
            'Metro Care Maternity: staff went beyond to simplify paperwork.',
            'Sunrise Cardiac: critical case handled with regular status updates.',
          ]}
          badge="AI-suggested"
        />

        <IssuesList
          title="Top issues to fix"
          issues={[
            'Clarify pre-auth documentation upfront to reduce back-and-forth.',
            'Standardise discharge billing templates across top 10 hospitals.',
            'Tighten SLA around first response on low-star reviews.',
          ]}
          buttonText="AI-playbook draft"
        />
      </div>
    </div>
  )
}
