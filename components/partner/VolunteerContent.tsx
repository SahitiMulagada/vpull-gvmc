'use client'

import { useState } from 'react'
import { Users, Calendar, MapPin, Building } from 'lucide-react'
import { sectionConfigs } from '@/lib/partner-sections'
import { cn } from '@/lib/utils'

interface VolunteerActivity {
  id: string
  title: string
  description: string
  organization: string
  location: string
  date: string
  requiredVolunteers: number
  currentVolunteers: number
  category: 'education' | 'environment' | 'community' | 'health'
}

const mockActivities: VolunteerActivity[] = [
  {
    id: '1',
    title: 'Digital Literacy Workshop',
    description: 'Help senior citizens learn basic computer and smartphone skills.',
    organization: 'Tech for All NGO',
    location: 'Community Center',
    date: 'Feb 18, 2025',
    requiredVolunteers: 10,
    currentVolunteers: 4,
    category: 'education'
  },
  {
    id: '2',
    title: 'Community Garden Project',
    description: 'Create and maintain community gardens in urban areas.',
    organization: 'Green Vizag Initiative',
    location: 'Multiple Locations',
    date: 'Feb 22, 2025',
    requiredVolunteers: 15,
    currentVolunteers: 8,
    category: 'environment'
  },
  {
    id: '3',
    title: 'Health Awareness Camp',
    description: 'Assist in organizing health checkups and awareness sessions.',
    organization: 'Health First Foundation',
    location: 'City Hospital',
    date: 'Mar 1, 2025',
    requiredVolunteers: 12,
    currentVolunteers: 5,
    category: 'health'
  }
]

const categories = [
  { id: 'all', label: 'All Categories' },
  { id: 'education', label: 'Education' },
  { id: 'environment', label: 'Environment' },
  { id: 'community', label: 'Community' },
  { id: 'health', label: 'Health' }
]

export function VolunteerContent() {
  const config = sectionConfigs.volunteer
  const Icon = config.icon
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredActivities = selectedCategory === 'all'
    ? mockActivities
    : mockActivities.filter(activity => activity.category === selectedCategory)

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
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 text-sm font-medium rounded-md ${
                  selectedCategory === category.id
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredActivities.map((activity) => (
            <div
              key={activity.id}
              className="p-6 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {activity.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{activity.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">
                    {activity.currentVolunteers}/{activity.requiredVolunteers} volunteers
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4" />
                  {activity.organization}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {activity.location}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {activity.date}
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700"
                >
                  Volunteer Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
