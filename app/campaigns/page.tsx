'use client'

import { useState } from 'react'
import CampaignBuilder from '@/components/CampaignBuilder'
import PublishPreview from '@/components/PublishPreview'

export default function Campaigns() {
  const [generatedContent, setGeneratedContent] = useState<{
    websiteSnippet?: string
    storeReply?: string
  }>({})

  const testimonials = [
    {
      id: 'testimonial-1',
      title: 'MediCare City Knee replacement',
      description: 'Never felt alone during surgery, approvals and discharge were effortless.',
    },
    {
      id: 'testimonial-2',
      title: 'Metro Care Maternity',
      description: 'Nurses and insurer support team ensured paperwork never came in the way.',
    },
    {
      id: 'testimonial-3',
      title: 'Sunrise Cardiac',
      description: 'Critical case, but claim status updates kept the family calm.',
    },
  ]

  const handleGenerate = (
    selectedIds: string[],
    channel: string,
    tone: string,
    guardrails: string
  ) => {
    // Simulate AI generation - in a real app, this would call an API
    const selectedTestimonials = testimonials.filter((t) => selectedIds.includes(t.id))
    
    // Generate content based on selected testimonials
    const hospitalNames = selectedTestimonials
      .map((t) => t.title.split(' ')[0])
      .join(' and ')

    const websiteSnippet = `See how real families experienced cashless claims with us at hospitals like ${hospitalNames}. We handle the paperwork so you can focus on getting better.`

    const storeReply =
      'Thank you for trusting us during your claim. We\'re glad the experience felt seamless. If you ever need us again, our team and hospital partners are just a tap away.'

    setGeneratedContent({
      websiteSnippet,
      storeReply,
    })
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Campaign builder
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
          Select verified testimonials, choose channels and let ClaimStory AI draft the copy for amplification.
        </p>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Panel: Campaign Builder */}
        <div>
          <CampaignBuilder testimonials={testimonials} onGenerate={handleGenerate} />
        </div>

        {/* Right Panel: Publish Preview */}
        <div>
          <PublishPreview
            websiteSnippet={generatedContent.websiteSnippet}
            storeReply={generatedContent.storeReply}
          />
        </div>
      </div>
    </div>
  )
}
