'use client'

import { useState } from 'react'
import Button from './Button'

interface Testimonial {
  id: string
  title: string
  description: string
}

interface CampaignBuilderProps {
  testimonials: Testimonial[]
  onGenerate: (selectedIds: string[], channel: string, tone: string, guardrails: string) => void
}

export default function CampaignBuilder({ testimonials, onGenerate }: CampaignBuilderProps) {
  const [selectedTestimonials, setSelectedTestimonials] = useState<string[]>(['testimonial-1'])
  const [channel, setChannel] = useState('')
  const [tone, setTone] = useState('Balanced & warm')
  const [guardrails, setGuardrails] = useState('')

  const handleTestimonialToggle = (id: string) => {
    setSelectedTestimonials((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    )
  }

  const handleGenerate = () => {
    onGenerate(selectedTestimonials, channel, tone, guardrails)
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        Select testimonials
      </h2>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
        Pick a few stories you want to highlight this week.
      </p>

      <div className="space-y-3 mb-6">
        {testimonials.map((testimonial) => (
          <label
            key={testimonial.id}
            className="flex items-start gap-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <input
              type="checkbox"
              checked={selectedTestimonials.includes(testimonial.id)}
              onChange={() => handleTestimonialToggle(testimonial.id)}
              className="mt-1 w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
            />
            <div className="flex-1">
              <div className="font-medium text-sm text-gray-900 dark:text-white mb-1">
                {testimonial.title}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {testimonial.description}
              </div>
            </div>
          </label>
        ))}
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Channel
          </label>
          <select
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="">Choose channel</option>
            <option value="website">Website</option>
            <option value="app-store">App Store</option>
            <option value="google-play">Google Play</option>
            <option value="social-media">Social Media</option>
            <option value="email">Email</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Tone
          </label>
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="Balanced & warm">Balanced & warm</option>
            <option value="Professional">Professional</option>
            <option value="Friendly & casual">Friendly & casual</option>
            <option value="Empathetic">Empathetic</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Guardrails
          </label>
          <textarea
            value={guardrails}
            onChange={(e) => setGuardrails(e.target.value)}
            placeholder="E.g. keep PHI masked, avoid promising guaranteed approvals, follow IRDAI guidelines."
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
          />
        </div>
      </div>

      <Button
        variant="primary"
        onClick={handleGenerate}
        className="w-full flex items-center justify-center gap-2"
      >
        <span>✨</span>
        Generate AI copy
      </Button>
    </div>
  )
}

