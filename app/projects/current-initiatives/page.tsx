'use client'

import { Activity } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'

export default function CurrentInitiativesPage() {
  return (
    <div className="pt-20">
      <main className="flex-grow">
        <PageHeader
          title="Current Initiatives"
          icon={Activity}
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'Projects' },
            { label: 'Current Initiatives' }
          ]}
        />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-white shadow-lg rounded-lg overflow-hidden">
              <div className="bg-blue-600 px-6 py-4">
                <h3 className="text-xl font-semibold text-white">Smart Waste Management</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700 mb-4">
                  Implementing IoT-based waste collection and monitoring system to optimize routes and improve efficiency.
                </p>
                <div className="flex items-center text-sm text-gray-500">
                  <span className="mr-4">Status: Active</span>
                  <span>Timeline: 2024-2025</span>
                </div>
              </div>
            </div>

            <div className="bg-white shadow-lg rounded-lg overflow-hidden">
              <div className="bg-green-600 px-6 py-4">
                <h3 className="text-xl font-semibold text-white">Urban Mobility Solutions</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700 mb-4">
                  Developing integrated last-mile connectivity solutions with focus on sustainable transport options.
                </p>
                <div className="flex items-center text-sm text-gray-500">
                  <span className="mr-4">Status: Planning</span>
                  <span>Timeline: 2024-2026</span>
                </div>
              </div>
            </div>

            <div className="bg-white shadow-lg rounded-lg overflow-hidden">
              <div className="bg-purple-600 px-6 py-4">
                <h3 className="text-xl font-semibold text-white">Digital Citizen Services</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700 mb-4">
                  Creating a unified digital platform for citizen services with enhanced accessibility and user experience.
                </p>
                <div className="flex items-center text-sm text-gray-500">
                  <span className="mr-4">Status: Development</span>
                  <span>Timeline: 2024-2025</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
