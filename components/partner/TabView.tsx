'use client'

import { usePartner } from '@/contexts/PartnerContext'
import type { PartnerSection } from '@/contexts/PartnerContext'

interface Tab {
  label: string
  value: PartnerSection
}

const tabs: Tab[] = [
  { label: 'Ideaspace', value: 'ideaspace' },
  { label: 'Campaigns', value: 'campaigns' },
  { label: 'Volunteer', value: 'volunteer' },
]

export function TabView() {
  const { activeSection, setActiveSection } = usePartner()

  return (
    <div>
      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex -mb-px space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveSection(tab.value)}
              className={`
                py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap
                ${
                  activeSection === tab.value
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="py-4">
        {activeSection === 'ideaspace' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Ideaspace</h2>
            <p className="text-gray-600 mb-6">Share your innovative ideas for improving the city.</p>
            
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium mb-2">Recent Ideas</h3>
                <p className="text-sm text-gray-500">No ideas submitted yet. Be the first to share your idea!</p>
              </div>
              
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                Submit New Idea
              </button>
            </div>
          </div>
        )}

        {activeSection === 'campaigns' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Campaigns</h2>
            <p className="text-gray-600 mb-6">Join and participate in ongoing city improvement campaigns.</p>
            
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium mb-2">Active Campaigns</h3>
                <p className="text-sm text-gray-500">No active campaigns at the moment. Check back soon!</p>
              </div>
              
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                View All Campaigns
              </button>
            </div>
          </div>
        )}

        {activeSection === 'volunteer' && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Volunteer Activities</h2>
            <p className="text-gray-600 mb-6">Find opportunities to volunteer and make a difference.</p>
            
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium mb-2">Upcoming Events</h3>
                <p className="text-sm text-gray-500">No upcoming volunteer events. New opportunities coming soon!</p>
              </div>
              
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                Register as Volunteer
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
