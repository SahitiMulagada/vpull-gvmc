'use client'

import { useState } from 'react'
import { Users, Calendar, MapPin } from 'lucide-react'
import { sectionConfigs } from '@/lib/partner-sections'
import { cn } from '@/lib/utils'

interface Campaign {
  id: string
  title: string
  description: string
  location: string
  date: string
  participants: number
  status: 'active' | 'upcoming'
}

const mockCampaigns: Campaign[] = [
  {
    id: '1',
    title: 'Beach Cleanup Drive',
    description: 'Join us in cleaning up RK Beach and promoting environmental awareness.',
    location: 'RK Beach',
    date: 'Feb 15, 2025',
    participants: 45,
    status: 'active'
  },
  {
    id: '2',
    title: 'Tree Plantation Initiative',
    description: 'Help us make Vizag greener by planting trees in urban areas.',
    location: 'GVMC Park',
    date: 'Feb 20, 2025',
    participants: 30,
    status: 'upcoming'
  },
  {
    id: '3',
    title: 'Smart City Awareness Program',
    description: 'Educate citizens about smart city initiatives and digital services.',
    location: 'Various Locations',
    date: 'Feb 25, 2025',
    participants: 25,
    status: 'upcoming'
  }
]

export function CampaignsContent() {
  const config = sectionConfigs.campaigns
  const Icon = config.icon
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'active' | 'upcoming'>('all')

  const filteredCampaigns = selectedStatus === 'all' 
    ? mockCampaigns 
    : mockCampaigns.filter(campaign => campaign.status === selectedStatus)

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
            <button
              onClick={() => setSelectedStatus('all')}
              className={`px-4 py-2 text-sm font-medium rounded-md ${
                selectedStatus === 'all'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setSelectedStatus('active')}
              className={`px-4 py-2 text-sm font-medium rounded-md ${
                selectedStatus === 'active'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setSelectedStatus('upcoming')}
              className={`px-4 py-2 text-sm font-medium rounded-md ${
                selectedStatus === 'upcoming'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Upcoming
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {filteredCampaigns.map((campaign) => (
            <div
              key={campaign.id}
              className="p-6 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {campaign.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{campaign.description}</p>
                </div>
                <span
                  className={`px-3 py-1 text-sm font-medium rounded-full ${
                    campaign.status === 'active'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                </span>
              </div>

              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {campaign.location}
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {campaign.date}
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  {campaign.participants} participants
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <button
                  className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700"
                >
                  Join Campaign
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
