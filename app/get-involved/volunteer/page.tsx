'use client'

import { Heart } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'

export default function VolunteerPage() {
  return (
    <div className="pt-20">
      <main className="flex-grow">
        <PageHeader
          title="Volunteer Opportunities"
          icon={Heart}
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'Get Involved' },
            { label: 'Volunteer' }
          ]}
        />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 mb-8">
              Join our volunteer program and contribute to making Visakhapatnam a better city for everyone.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-blue-800 mb-4">Current Opportunities</h3>
                <div className="space-y-4">
                  <div className="bg-white rounded p-4 shadow-sm">
                    <h4 className="font-semibold text-gray-900">Community Outreach Volunteer</h4>
                    <p className="text-sm text-gray-600 mt-1">Help engage local communities in urban development initiatives</p>
                    <span className="inline-block mt-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">10 positions</span>
                  </div>
                  <div className="bg-white rounded p-4 shadow-sm">
                    <h4 className="font-semibold text-gray-900">Project Support Volunteer</h4>
                    <p className="text-sm text-gray-600 mt-1">Assist in coordinating and implementing urban projects</p>
                    <span className="inline-block mt-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">5 positions</span>
                  </div>
                  <div className="bg-white rounded p-4 shadow-sm">
                    <h4 className="font-semibold text-gray-900">Research Assistant</h4>
                    <p className="text-sm text-gray-600 mt-1">Support data collection and analysis for urban studies</p>
                    <span className="inline-block mt-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">3 positions</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-green-800 mb-4">Benefits of Volunteering</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-green-200 flex items-center justify-center text-green-800 mr-2">•</span>
                    <span className="text-gray-700">Gain hands-on experience in urban development</span>
                  </li>
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-green-200 flex items-center justify-center text-green-800 mr-2">•</span>
                    <span className="text-gray-700">Network with professionals and experts</span>
                  </li>
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-green-200 flex items-center justify-center text-green-800 mr-2">•</span>
                    <span className="text-gray-700">Contribute to your city's development</span>
                  </li>
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-green-200 flex items-center justify-center text-green-800 mr-2">•</span>
                    <span className="text-gray-700">Certificate of participation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="h-6 w-6 rounded-full bg-green-200 flex items-center justify-center text-green-800 mr-2">•</span>
                    <span className="text-gray-700">Learning and development opportunities</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-white shadow-lg rounded-lg overflow-hidden">
              <div className="bg-gradient-to-r from-purple-600 to-purple-800 px-6 py-4">
                <h3 className="text-xl font-semibold text-white">Apply to Volunteer</h3>
              </div>
              <div className="p-6">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="position" className="block text-sm font-medium text-gray-700">
                      Preferred Position
                    </label>
                    <select
                      id="position"
                      name="position"
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
                    >
                      <option>Community Outreach Volunteer</option>
                      <option>Project Support Volunteer</option>
                      <option>Research Assistant</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="availability" className="block text-sm font-medium text-gray-700">
                      Availability
                    </label>
                    <textarea
                      id="availability"
                      name="availability"
                      rows={2}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
                      placeholder="Please indicate your availability (days/hours per week)"
                    />
                  </div>

                  <div>
                    <label htmlFor="motivation" className="block text-sm font-medium text-gray-700">
                      Motivation
                    </label>
                    <textarea
                      id="motivation"
                      name="motivation"
                      rows={3}
                      className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
                      placeholder="Tell us why you want to volunteer with V-PULL"
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                    >
                      Submit Application
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
