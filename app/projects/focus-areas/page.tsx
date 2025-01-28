'use client'

import { Target } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'

export default function FocusAreasPage() {
  return (
    <div className="">
      <main className="flex-grow pt-20">
        <PageHeader
          title="Our Focus Areas"
          icon={Target}
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'Projects' },
            { label: 'Focus Areas' }
          ]}
        />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-blue-800 mb-3">Urban Sustainability</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Climate resilience</li>
                  <li>Green infrastructure</li>
                  <li>Waste management</li>
                  <li>Energy efficiency</li>
                </ul>
              </div>
              
              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-green-800 mb-3">Smart Governance</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Digital transformation</li>
                  <li>Citizen engagement</li>
                  <li>Data-driven decision making</li>
                  <li>Service delivery</li>
                </ul>
              </div>
              
              <div className="bg-purple-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-purple-800 mb-3">Social Innovation</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Community development</li>
                  <li>Social inclusion</li>
                  <li>Public health</li>
                  <li>Education</li>
                </ul>
              </div>
              
              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-orange-800 mb-3">Urban Mobility</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Sustainable transport</li>
                  <li>Last-mile connectivity</li>
                  <li>Traffic management</li>
                  <li>Active mobility</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
