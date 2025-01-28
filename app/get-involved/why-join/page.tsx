'use client'

import { Users } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'

export default function WhyJoinPage() {
  return (
    <div className="pt-20">
      <main className="flex-grow">
        <PageHeader
          title="Why Join VPULL"
          icon={Users}
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'Get Involved' },
            { label: 'Why Join' }
          ]}
        />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 mb-8">
              Join V-PULL to be part of an innovative ecosystem that's shaping the future of urban development in Visakhapatnam.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-blue-800 mb-4">Benefits</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-blue-200 flex items-center justify-center text-blue-800 mr-2">1</span>
                    <span className="text-gray-700">Access to innovation resources and expertise</span>
                  </li>
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-blue-200 flex items-center justify-center text-blue-800 mr-2">2</span>
                    <span className="text-gray-700">Collaboration with diverse stakeholders</span>
                  </li>
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-blue-200 flex items-center justify-center text-blue-800 mr-2">3</span>
                    <span className="text-gray-700">Opportunity to impact urban development</span>
                  </li>
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-blue-200 flex items-center justify-center text-blue-800 mr-2">4</span>
                    <span className="text-gray-700">Knowledge sharing and capacity building</span>
                  </li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-green-800 mb-4">Who Can Join</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-green-200 flex items-center justify-center text-green-800 mr-2">•</span>
                    <span className="text-gray-700">Academic institutions and researchers</span>
                  </li>
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-green-200 flex items-center justify-center text-green-800 mr-2">•</span>
                    <span className="text-gray-700">Government departments and agencies</span>
                  </li>
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-green-200 flex items-center justify-center text-green-800 mr-2">•</span>
                    <span className="text-gray-700">Private sector organizations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-green-200 flex items-center justify-center text-green-800 mr-2">•</span>
                    <span className="text-gray-700">Civil society organizations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-green-200 flex items-center justify-center text-green-800 mr-2">•</span>
                    <span className="text-gray-700">Individual citizens and community groups</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-purple-50 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-purple-800 mb-4">How to Get Started</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="h-8 w-8 rounded-full bg-purple-200 flex items-center justify-center text-purple-800 mr-3">1</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Register Your Interest</h4>
                    <p className="text-gray-700">Fill out our online registration form to express your interest in joining V-PULL.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="h-8 w-8 rounded-full bg-purple-200 flex items-center justify-center text-purple-800 mr-3">2</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Initial Consultation</h4>
                    <p className="text-gray-700">Our team will reach out to discuss your interests and potential areas of collaboration.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="h-8 w-8 rounded-full bg-purple-200 flex items-center justify-center text-purple-800 mr-3">3</div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Join the Network</h4>
                    <p className="text-gray-700">Become part of our growing network and start contributing to urban innovation.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
