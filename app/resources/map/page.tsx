'use client'

import { PageHeader } from '@/components/common/PageHeader'
import { Map } from 'lucide-react'
import dynamic from 'next/dynamic'
import { useState } from 'react'
import { LayerSelector } from '@/components/map/layer-selector'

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
  // Initialize with GVMC selected by default
  const [selectedLayers, setSelectedLayers] = useState<string[]>(['GVMC'])

  const handleLayerToggle = (layerId: string) => {
    setSelectedLayers(prev => {
      if (prev.includes(layerId)) {
        return prev.filter(id => id !== layerId)
      } else {
        return [...prev, layerId]
      }
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative pt-20">
        <PageHeader
          title="Interactive Map"
          subtitle="Explore Visakhapatnam's urban development projects"
          icon={Map}
        />
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Layer Selector */}
            <div className="lg:col-span-1">
              <LayerSelector
                selectedLayers={selectedLayers}
                onLayerToggle={handleLayerToggle}
              />
            </div>
            
            {/* Map Container */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div style={{ height: '600px', position: 'relative' }}>
                  <MapComponent selectedLayers={selectedLayers} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
