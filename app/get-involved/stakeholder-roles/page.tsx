'use client'

import { Users2 } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'

export default function StakeholderRolesPage() {
  return (
    <div className="pt-20">
      <main className="flex-grow">
        <PageHeader
          title="Roles of Stakeholders"
          icon={Users2}
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'Get Involved' },
            { label: 'Stakeholder Roles' }
          ]}
        />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 mb-8">
              V-PULL brings together diverse stakeholders, each playing a crucial role in our urban innovation ecosystem.
            </p>

            <div className="space-y-6">
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-blue-800 mb-4">Academic Institutions</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-blue-200 flex items-center justify-center text-blue-800 mr-2">•</span>
                    <span className="text-gray-700">Conduct research and provide evidence-based solutions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-blue-200 flex items-center justify-center text-blue-800 mr-2">•</span>
                    <span className="text-gray-700">Facilitate knowledge transfer and capacity building</span>
                  </li>
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-blue-200 flex items-center justify-center text-blue-800 mr-2">•</span>
                    <span className="text-gray-700">Support innovation through academic expertise</span>
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-green-800 mb-4">Government Agencies</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-green-200 flex items-center justify-center text-green-800 mr-2">•</span>
                    <span className="text-gray-700">Provide policy support and regulatory framework</span>
                  </li>
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-green-200 flex items-center justify-center text-green-800 mr-2">•</span>
                    <span className="text-gray-700">Enable resource mobilization and implementation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-green-200 flex items-center justify-center text-green-800 mr-2">•</span>
                    <span className="text-gray-700">Facilitate inter-departmental coordination</span>
                  </li>
                </ul>
              </div>

              <div className="bg-purple-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-purple-800 mb-4">Private Sector</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-purple-200 flex items-center justify-center text-purple-800 mr-2">•</span>
                    <span className="text-gray-700">Bring technical expertise and innovation capabilities</span>
                  </li>
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-purple-200 flex items-center justify-center text-purple-800 mr-2">•</span>
                    <span className="text-gray-700">Invest in scalable solutions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-purple-200 flex items-center justify-center text-purple-800 mr-2">•</span>
                    <span className="text-gray-700">Support project implementation and scaling</span>
                  </li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-orange-800 mb-4">Civil Society</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-orange-200 flex items-center justify-center text-orange-800 mr-2">•</span>
                    <span className="text-gray-700">Represent community needs and perspectives</span>
                  </li>
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-orange-200 flex items-center justify-center text-orange-800 mr-2">•</span>
                    <span className="text-gray-700">Facilitate community engagement and participation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-orange-200 flex items-center justify-center text-orange-800 mr-2">•</span>
                    <span className="text-gray-700">Monitor and provide feedback on initiatives</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
