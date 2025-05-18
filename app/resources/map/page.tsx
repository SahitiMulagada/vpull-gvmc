'use client'

import { PageHeader } from '@/components/common/PageHeader'
import { Map } from 'lucide-react'
import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import { LayerTreeSelector } from '@/components/map/layer-tree-selector'
// import { geoLayers } from '@/data/geoLayers'
import { geoLayers } from '../../../data/geoLayers'
import { loadGeoJsonFeatures, type GeoFeature } from '@/app/api/geo/actions'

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

interface LayerWithFeatures {
  id: string
  name: string
  style: {
    color: string
  }
  features: GeoFeature[]
  expandable: boolean
}

export default function MapPage() {
  const [layers, setLayers] = useState<LayerWithFeatures[]>([])
  const [selectedLayers, setSelectedLayers] = useState<string[]>(['GVMC'])

  // Load GeoJSON features
  useEffect(() => {
    const loadLayers = async () => {
      const layerPromises = Object.entries(geoLayers).map(async ([id, layer]) => {
        const features = await loadGeoJsonFeatures(layer.path)
        return {
          id,
          name: layer.name,
          style: layer.style,
          color: layer.style.color,
          features,
          expandable: features.length > 0
        }
      })
      
      const layersWithFeatures = await Promise.all(layerPromises)
      setLayers(layersWithFeatures)

      // Add GVMC layer features to selectedLayers
      const gvmcLayer = layersWithFeatures.find(layer => layer.id === 'GVMC')
      if (gvmcLayer && gvmcLayer.features) {
        const gvmcFeatureIds = gvmcLayer.features.map((_, index) => `GVMC_${index}`)
        setSelectedLayers(prev => Array.from(new Set([...prev, ...gvmcFeatureIds])))
      }
    }

    loadLayers()
  }, [])

  const handleLayerToggle = (layerId: string) => {
    setSelectedLayers(prev => 
      prev.includes(layerId)
        ? prev.filter(id => id !== layerId)
        : [...prev, layerId]
    )
  }

  return (
    <div className="flex flex-col h-screen" style={{marginTop: '8rem'}}>
      {/* <PageHeader 
        title="Map Visualization" 
        icon={Map}
        subtitle="Explore Vizag's urban landscape through interactive map layers"
        videoSrc="/assets/01 Municipal Corporation.MP4" 
      /> */}
      
      <div className="flex flex-1 overflow-hidden">
        <div className="w-80 p-4 bg-white border-r overflow-y-auto">
          <LayerTreeSelector
            layers={layers}
            selectedItems={selectedLayers}
            onItemToggle={handleLayerToggle}
          />
        </div>
        
        <div className="flex-1 relative">
          <MapComponent
            layers={layers}
            selectedLayers={selectedLayers}
          />
        </div>
      </div>
    </div>
  )
}
