'use client'

import { Trophy } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'

export default function SuccessStoriesPage() {
  return (
    <div className="pt-20">
      <main className="flex-grow">
        <PageHeader
          title="Success Stories"
          icon={Trophy}
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'Projects' },
            { label: 'Success Stories' }
          ]}
        />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-white shadow-lg rounded-lg overflow-hidden">
              <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 px-6 py-4">
                <h3 className="text-xl font-semibold text-white">Smart Waste Management System</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700 mb-4">
                  Successfully implemented IoT-based waste collection system, resulting in 30% improvement in collection efficiency and 25% reduction in operational costs.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">Waste Management</span>
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">Smart City</span>
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">IoT</span>
                </div>
                <div className="text-sm text-gray-500">
                  <p>Implementation Period: 2023-2024</p>
                  <p>Impact: City-wide</p>
                </div>
              </div>
            </div>

            <div className="bg-white shadow-lg rounded-lg overflow-hidden">
              <div className="bg-gradient-to-r from-green-400 to-green-600 px-6 py-4">
                <h3 className="text-xl font-semibold text-white">Community Solar Project</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700 mb-4">
                  Launched community solar initiative enabling 1000+ households to access clean energy, reducing carbon emissions by 500 tons annually.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">Renewable Energy</span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">Community</span>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">Sustainability</span>
                </div>
                <div className="text-sm text-gray-500">
                  <p>Implementation Period: 2023-2024</p>
                  <p>Impact: 1000+ households</p>
                </div>
              </div>
            </div>

            <div className="bg-white shadow-lg rounded-lg overflow-hidden">
              <div className="bg-gradient-to-r from-blue-400 to-blue-600 px-6 py-4">
                <h3 className="text-xl font-semibold text-white">Digital Citizen Services Platform</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-700 mb-4">
                  Developed and launched integrated digital platform for citizen services, achieving 80% digital adoption rate and reducing service delivery time by 60%.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Digital Transformation</span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">E-Governance</span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Citizen Services</span>
                </div>
                <div className="text-sm text-gray-500">
                  <p>Implementation Period: 2023-2024</p>
                  <p>Impact: 100,000+ citizens</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
