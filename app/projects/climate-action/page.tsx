'use client'

import { Leaf } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'

export default function ClimateActionPage() {
  return (
    <div className="pt-20">
      <main className="flex-grow">
        <PageHeader
          title="Climate Action"
          icon={Leaf}
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'Projects' },
            { label: 'Climate Action' }
          ]}
        />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="prose max-w-none">
              <p className="text-lg text-gray-700 mb-6">
                V-PULL is committed to addressing climate change through innovative urban solutions and community engagement.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-green-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-green-800 mb-3">Key Focus Areas</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Carbon footprint reduction</li>
                    <li>Green infrastructure development</li>
                    <li>Renewable energy adoption</li>
                    <li>Sustainable urban planning</li>
                  </ul>
                </div>

                <div className="bg-blue-50 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-blue-800 mb-3">Current Projects</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    <li>Urban forest development</li>
                    <li>Solar city initiative</li>
                    <li>Electric mobility promotion</li>
                    <li>Waste-to-energy projects</li>
                  </ul>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Approach</h3>
              <div className="space-y-4">
                <div className="bg-white shadow rounded-lg p-6">
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Assessment</h4>
                  <p className="text-gray-700">
                    Conducting comprehensive climate vulnerability assessments and identifying key areas for intervention.
                  </p>
                </div>

                <div className="bg-white shadow rounded-lg p-6">
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Implementation</h4>
                  <p className="text-gray-700">
                    Developing and implementing climate action projects with measurable impact indicators.
                  </p>
                </div>

                <div className="bg-white shadow rounded-lg p-6">
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">Monitoring</h4>
                  <p className="text-gray-700">
                    Regular monitoring and evaluation of project outcomes to ensure effectiveness and sustainability.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
