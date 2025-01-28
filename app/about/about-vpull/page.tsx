'use client'

import { Info } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'

export default function AboutVPULLPage() {
  return (
    <div className="pt-20">
      <main className="flex-grow">
        <PageHeader
          title="About Vizag Prajamukhi Urban Living Lab (V-PULL)"
          icon={Info}
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'About' },
            { label: 'About Vizag Prajamukhi Urban Living Lab (V-PULL)' }
          ]}
        />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 mb-6">
              Vizag Prajamukhi Urban Living Lab (V-PULL) is an innovative platform that brings together diverse stakeholders to co-create solutions for urban challenges in Visakhapatnam.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              Through collaborative experimentation and citizen engagement, V-PULL aims to develop and test sustainable solutions that can be scaled across the city.
            </p>
            <div className="bg-blue-50 rounded-lg p-6 mb-6">
              <h3 className="text-xl font-semibold text-blue-800 mb-3">Our Approach</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Co-creation with stakeholders</li>
                <li>Real-world experimentation</li>
                <li>Evidence-based decision making</li>
                <li>Scalable solutions</li>
                <li>Citizen-centric innovation</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
