'use client'

import { useState } from 'react'
import { Star, Award, Calendar, Users, Lightbulb } from 'lucide-react'
import { sectionConfigs } from '@/lib/partner-sections'
import { cn } from '@/lib/utils'

interface Contribution {
  id: string
  type: 'idea' | 'campaign' | 'volunteer'
  title: string
  description: string
  date: string
  status: string
  impact: number
  category: string
}

const mockContributions: Contribution[] = [
  {
    id: '1',
    type: 'idea',
    title: 'Smart Street Lighting System',
    description: 'IoT-based smart street lighting that adjusts based on time and movement',
    date: 'Jan 15, 2025',
    status: 'Implemented',
    impact: 1200,
    category: 'Infrastructure'
  },
  {
    id: '2',
    type: 'campaign',
    title: 'Beach Cleanup Drive',
    description: 'Led a team of 45 volunteers in cleaning RK Beach',
    date: 'Jan 20, 2025',
    status: 'Completed',
    impact: 45,
    category: 'Environment'
  },
  {
    id: '3',
    type: 'volunteer',
    title: 'Digital Literacy Workshop',
    description: 'Taught basic computer skills to senior citizens',
    date: 'Jan 25, 2025',
    status: 'Active',
    impact: 25,
    category: 'Education'
  }
]

const categories = ['All', 'Ideas', 'Campaigns', 'Volunteer']

export function MyContributionsContent() {
  const config = sectionConfigs.contributions
  const Icon = config.icon
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredContributions = selectedCategory === 'All'
    ? mockContributions
    : mockContributions.filter(contribution => 
        contribution.type === selectedCategory.toLowerCase().slice(0, -1)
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

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'implemented':
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'active':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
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
            { 'text-blue-700': config.colors.bg.includes('blue'),
              'text-green-700': config.colors.bg.includes('green'),
              'text-yellow-700': config.colors.bg.includes('yellow'),
              'text-purple-700': config.colors.bg.includes('purple') }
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
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                  selectedCategory === category
                    ? 'bg-blue-50 text-blue-700 shadow-sm'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          {filteredContributions.map((contribution) => (
            <div
              key={contribution.id}
              className="p-6 bg-white border border-gray-200 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg ${
                    contribution.type === 'idea' ? 'bg-purple-50 text-purple-600' :
                    contribution.type === 'campaign' ? 'bg-blue-50 text-blue-600' :
                    'bg-green-50 text-green-600'
                  }`}>
                    {getTypeIcon(contribution.type)}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {contribution.title}
                    </h3>
                    <p className="text-gray-600">{contribution.description}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(contribution.status)}`}>
                  {contribution.status}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {contribution.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    {contribution.impact} {contribution.type === 'idea' ? 'beneficiaries' : 'participants'}
                  </div>
                </div>
                <span className="text-sm font-medium text-gray-500">
                  {contribution.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
