'use client'

import { Map } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import InteractiveMap from '../../../components/map/interactive-map'

export default function MapPage() {
  return (
    <div className="">
      <main className="flex-grow pt-20">
        <PageHeader
          title="Interactive Map"
          icon={Map}
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'Resources' },
            { label: 'Map' }
          ]}
        />
        <div className="container mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-6">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Visakhapatnam City Map</h3>
                <p className="text-gray-600">
                  Explore Visakhapatnam using our interactive map. Toggle between different map layers using the controls in the top right corner.
                </p>
              </div>
              <div className="rounded-lg overflow-hidden border border-gray-200">
                <InteractiveMap />
              </div>
              <div className="mt-4 text-sm text-gray-500">
                <p>Map data sources:</p>
                <ul className="list-disc list-inside">
                  <li>OpenStreetMap - Street view</li>
                  <li>ESRI - Satellite imagery</li>
                  <li>OpenTopoMap - Terrain view</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
