'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, X, Upload, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'
import { sectionConfigs } from '@/lib/partner-sections'

interface Idea {
  id: string
  title: string
  status: 'under_review' | 'published' | 'rejected'
  description: string
  impact: string
  dependencies: string
  submittedDate: string
  author: {
    name: string
    role: string
  }
  isMyIdea?: boolean
}

const mockIdeas: Idea[] = [
  {
    id: '1',
    title: 'Smart Street Lighting System',
    status: 'published',
    description: 'Implement IoT-based smart street lighting that adjusts based on time and movement',
    impact: 'Reduced energy consumption and improved safety',
    dependencies: 'IoT infrastructure, GVMC approval',
    submittedDate: '2024-01-15',
    author: {
      name: 'Priya Sharma',
      role: 'Urban Planning Expert'
    }
  },
  {
    id: '2',
    title: 'Community Recycling Centers',
    status: 'under_review',
    description: 'Set up neighborhood recycling centers with sorting facilities',
    impact: 'Better waste management and environmental sustainability',
    dependencies: 'Land allocation, Waste management system integration',
    submittedDate: '2024-01-20',
    author: {
      name: 'John Doe',
      role: 'Environmental Consultant'
    },
    isMyIdea: true
  },
  {
    id: '3',
    title: 'Urban Farming Initiative',
    status: 'published',
    description: 'Convert unused urban spaces into community gardens',
    impact: 'Food security and community engagement',
    dependencies: 'Land permits, Water supply',
    submittedDate: '2024-01-18',
    author: {
      name: 'Sarah Chen',
      role: 'Community Leader'
    }
  },
  {
    id: '4',
    title: 'Digital Citizen Services Kiosks',
    status: 'under_review',
    description: 'Install self-service kiosks for common municipal services',
    impact: 'Improved accessibility to government services',
    dependencies: 'Hardware procurement, Software development',
    submittedDate: '2024-01-22',
    author: {
      name: 'John Doe',
      role: 'Environmental Consultant'
    },
    isMyIdea: true
  },
]

export function IdeaspaceContent() {
  const router = useRouter()
  const [showNewIdeaPanel, setShowNewIdeaPanel] = useState(false)
  const [showMyIdeas, setShowMyIdeas] = useState(false)
  const config = sectionConfigs.ideaspace
  const Icon = config.icon

  const filteredIdeas = showMyIdeas
    ? mockIdeas.filter(idea => idea.isMyIdea && ['under_review', 'published'].includes(idea.status))
    : mockIdeas.filter(idea => idea.status === 'published')

  const handleIdeaClick = (id: string) => {
    router.push(`/partners/ideaspace/${id}`)
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <div className={cn(
          'p-3 rounded-lg',
          config.colors.bg,
          config.colors.border,
          'border-2'
        )}>
          <Icon className={cn('w-6 h-6', config.colors.icon)} />
        </div>
        <div>
          <h2 className={cn(
            'text-2xl font-bold',
            config.colors.text
          )}>
            {config.title}
          </h2>
          <p className="text-gray-600">
            {config.description}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex gap-4">
            <button
              onClick={() => setShowMyIdeas(!showMyIdeas)}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-md",
                showMyIdeas
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50"
              )}
            >
              My Ideas
            </button>
            <button
              onClick={() => setShowNewIdeaPanel(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              <Plus className="w-4 h-4" />
              Submit New Idea
            </button>
          </div>
        </div>

        {/* Ideas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredIdeas.map((idea) => (
            <div
              key={idea.id}
              onClick={() => handleIdeaClick(idea.id)}
              className="p-6 bg-white rounded-lg border border-gray-200 hover:border-blue-200 transition-colors cursor-pointer"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-medium text-gray-900">{idea.title}</h3>
                <span className={cn(
                  "px-2 py-1 text-xs font-medium rounded-full",
                  idea.status === 'published' ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                )}>
                  {idea.status.replace('_', ' ')}
                </span>
              </div>
              <p className="text-gray-600 mb-4">{idea.description}</p>
              <div className="flex justify-between items-end">
                <div className="space-y-1 text-sm text-gray-500">
                  <p><strong>By:</strong> {idea.author.name}</p>
                  <p><strong>Submitted:</strong> {idea.submittedDate}</p>
                </div>
                {idea.isMyIdea && (
                  <span className="text-sm text-blue-600">Your idea</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* New Idea Panel */}
        <div
          className={cn(
            "fixed inset-y-0 right-0 w-[600px] bg-white shadow-xl transform transition-transform duration-300 ease-in-out pt-20",
            showNewIdeaPanel ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="h-full flex flex-col">
            {/* Fixed Header */}
            <div className="fixed top-0 right-0 w-[600px] bg-white z-10 pt-20 px-6 pb-4 border-b">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold">Submit New Idea</h3>
                <button
                  onClick={() => setShowNewIdeaPanel(false)}
                  className="p-2 hover:bg-gray-100 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto pt-36 px-6 pb-6">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Title
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Enter your idea title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="Describe your idea in detail"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Impact on Visakhapatnam
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="How will this idea benefit the city?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Dependencies
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    placeholder="What resources or approvals are needed?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Attachments
                  </label>
                  <div className="space-y-2">
                    <button
                      type="button"
                      className="w-full px-4 py-4 border-2 border-dashed border-gray-300 rounded-md hover:border-gray-400 flex items-center justify-center gap-2"
                    >
                      <Upload className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-600">Upload files</span>
                    </button>
                    <p className="text-xs text-gray-500">
                      Attach presentations, documents, or images (max 10MB each)
                    </p>
                  </div>
                </div>
              </form>
            </div>

            {/* Fixed Footer */}
            <div className="fixed bottom-0 right-0 w-[600px] bg-white border-t px-6 py-4">
              <div className="flex justify-end gap-4">
                <button
                  type="button"
                  onClick={() => setShowNewIdeaPanel(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700"
                >
                  Submit Idea
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
