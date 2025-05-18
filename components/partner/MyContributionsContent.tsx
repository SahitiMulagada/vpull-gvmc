'use client'

import { useState } from 'react'
import { Star, Award, Calendar, Users, Lightbulb } from 'lucide-react'

type Contribution = {
  id: string
  title: string
  status: 'published' | 'draft' | 'completed' | 'active'
  description: string
  impact: string
  dependencies?: string
  submittedDate: string
  author: {
    name: string
    role: string
    avatar?: string
  }
  likes: number
  comments: number
  hasLiked?: boolean
  location?: string
  attachments?: Array<{
    name: string
    url: string
    type: 'image' | 'document'
  }>
  type: 'idea' | 'campaign' | 'volunteer'
  category: string
}

const mockContributions: Contribution[] = [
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
      role: 'Urban Planning Expert',
      avatar: '/assets/avatars/avatar1.jpg'
    },
    likes: 24,
    comments: 5,
    hasLiked: false,
    location: 'Visakhapatnam, Zone 1',
    attachments: [
      {
        name: 'Project Diagram',
        url: '/assets/ideas/smart-lighting-diagram.jpg',
        type: 'image'
      }
    ],
    type: 'idea',
    category: 'Infrastructure'
  }
]

export default function MyContributionsContent() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'ideas' | 'campaigns' | 'volunteer'>('all')

  const filteredContributions = selectedFilter === 'all'
    ? mockContributions
    : mockContributions.filter(contribution => 
        contribution.type === selectedFilter.slice(0, -1)
      )

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'idea':
        return <Lightbulb className="w-5 h-5" />
      case 'campaign':
        return <Users className="w-5 h-5" />
      case 'volunteer':
        return <Star className="w-5 h-5" />
      default:
        return null
    }
  }

  const getEmptyStateMessage = (filter: typeof selectedFilter) => {
    switch(filter) {
      case 'ideas':
        return {
          title: 'No Ideas Submitted Yet',
          message: 'You haven\'t submitted any ideas yet. Visit the Ideas tab to share your innovative solutions for the city.'
        }
      case 'campaigns':
        return {
          title: 'No Campaign Participation Yet',
          message: 'You are not part of any campaigns yet. Please go to Campaigns tab and join any active campaigns.'
        }
      case 'volunteer':
        return {
          title: 'No Volunteer Activities Yet',
          message: 'You haven\'t participated in any volunteer activities yet. Check out the Volunteer tab for available opportunities.'
        }
      default:
        return {
          title: 'No Contributions Yet',
          message: 'You haven\'t made any contributions yet. Get started by exploring ideas, campaigns, or volunteer opportunities.'
        }
    }
  }

  return (
    <main>
      <div className="w-full bg-white border-b mb-6">
        <div className="max-w-4xl mx-auto py-6 px-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-50 border-2 border-blue-100 rounded-lg">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-blue-700">My Contributions</h2>
              <p className="text-gray-600">Track your impact in the community</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-6">
          <div className="flex gap-2">
            {['all', 'ideas', 'campaigns', 'volunteer'].map(filter => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter as typeof selectedFilter)}
                className={`px-4 py-2 rounded-lg font-medium text-sm ${
                  selectedFilter === filter
                    ? 'bg-blue-100 text-blue-800'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredContributions.length === 0 ? (
            <div className="mt-12 flex flex-col items-center justify-center text-center p-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <div className="w-16 h-16 mb-4 text-gray-400">
                {selectedFilter === 'ideas' ? (
                  <Lightbulb className="w-full h-full" />
                ) : selectedFilter === 'campaigns' ? (
                  <Users className="w-full h-full" />
                ) : selectedFilter === 'volunteer' ? (
                  <Star className="w-full h-full" />
                ) : (
                  <Award className="w-full h-full" />
                )}
              </div>
              {(() => {
                const emptyState = getEmptyStateMessage(selectedFilter)
                return (
                  <>
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">{emptyState.title}</h3>
                    <p className="text-gray-500 max-w-sm">{emptyState.message}</p>
                  </>
                )
              })()}
            </div>
          ) : (
            filteredContributions.map((contribution) => (
              <div
                key={contribution.id}
                className="p-6 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {getTypeIcon(contribution.type)}
                      <span className="text-sm font-medium text-gray-600 capitalize">
                        {contribution.type}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        contribution.status === 'published' ? 'bg-green-100 text-green-800' :
                        contribution.status === 'active' ? 'bg-blue-100 text-blue-800' :
                        contribution.status === 'completed' ? 'bg-purple-100 text-purple-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {contribution.status.charAt(0).toUpperCase() + contribution.status.slice(1)}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {contribution.title}
                    </h3>
                    <p className="text-gray-600 mt-1">{contribution.description}</p>
                  </div>
                  <div className="flex items-start gap-4 ml-4">
                    <div className="flex items-center gap-1 text-gray-500">
                      <Star className="w-4 h-4" />
                      <span className="text-sm">{contribution.likes}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{contribution.comments}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    <span>{contribution.impact}</span>
                  </div>
                  {contribution.location && (
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>{contribution.location}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{contribution.submittedDate}</span>
                  </div>
                </div>

                {contribution.author && (
                  <div className="mt-4 flex items-center gap-3 pt-4 border-t">
                    {contribution.author.avatar ? (
                      <img
                        src={contribution.author.avatar}
                        alt={contribution.author.name}
                        className="w-8 h-8 rounded-full"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                        <span className="text-sm text-gray-600">
                          {contribution.author.name.charAt(0)}
                        </span>
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-medium text-gray-900">{contribution.author.name}</p>
                      <p className="text-xs text-gray-500">{contribution.author.role}</p>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  )
}
