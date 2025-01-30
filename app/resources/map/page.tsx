'use client'

import { PageHeader } from '@/components/common/PageHeader'
import { Map } from 'lucide-react'
import dynamic from 'next/dynamic'

// Import map component with no SSR
const MapComponent = dynamic(
  () => import('@/components/map/map-component'),
  { 
    ssr: false,
    loading: () => (
      <div className="h-full w-full flex items-center justify-center bg-gray-50">
        <p>Loading map...</p>
      </div>
    )
  }
)

export default function MapPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative pt-20">
        <PageHeader
          title="Interactive Map"
          subtitle="Explore Visakhapatnam's urban development projects"
          icon={Map}
        />
        <div className="container mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div style={{ height: '600px', position: 'relative' }}>
              <MapComponent />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
