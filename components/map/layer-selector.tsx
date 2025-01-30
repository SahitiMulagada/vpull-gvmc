'use client'

import { geoLayers } from '@/data/geoLayers'
import { Check } from 'lucide-react'

interface LayerSelectorProps {
  selectedLayers: string[]
  onLayerToggle: (layerId: string) => void
}

export const LayerSelector = ({ selectedLayers, onLayerToggle }: LayerSelectorProps) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 mb-4">
      <h3 className="text-lg font-semibold mb-3">Geographic Layers</h3>
      <div className="space-y-2">
        {Object.entries(geoLayers).map(([id, layer]) => (
          <button
            key={id}
            onClick={() => onLayerToggle(id)}
            className={`w-full flex items-center justify-between p-2 rounded ${
              selectedLayers.includes(id)
                ? 'bg-blue-50 text-blue-700'
                : 'hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center">
              <div
                className="w-3 h-3 rounded-full mr-2"
                style={{ backgroundColor: layer.style.color }}
              />
              <span>{layer.name}</span>
            </div>
            {selectedLayers.includes(id) && (
              <Check className="w-4 h-4" />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
