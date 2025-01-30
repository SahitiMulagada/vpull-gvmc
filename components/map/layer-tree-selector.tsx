'use client'

import { ChevronDown, ChevronRight, Check } from 'lucide-react'
import { useState } from 'react'
import { GeoFeature } from '@/app/api/geo/actions'

interface LayerTreeItem {
  id: string
  name: string
  style: {
    color: string
  }
  features: GeoFeature[]
}

interface LayerTreeSelectorProps {
  layers: LayerTreeItem[]
  selectedItems: string[]
  onItemToggle: (itemId: string) => void
}

export const LayerTreeSelector = ({ 
  layers, 
  selectedItems, 
  onItemToggle 
}: LayerTreeSelectorProps) => {
  const [expandedItems, setExpandedItems] = useState<string[]>(['GVMC'])

  const toggleExpand = (layerId: string) => {
    setExpandedItems(prev => 
      prev.includes(layerId)
        ? prev.filter(id => id !== layerId)
        : [...prev, layerId]
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 mb-4">
      <h3 className="text-lg font-semibold mb-3">Geographic Layers</h3>
      <div className="space-y-2">
        {layers.map(layer => (
          <div key={layer.id} className="space-y-1">
            {/* Parent Layer */}
            <button
              onClick={() => {
                onItemToggle(layer.id)
                // Only toggle expand if there are multiple features
                if (layer.features.length > 1) {
                  toggleExpand(layer.id)
                }
              }}
              className={`w-full flex items-center justify-between p-2 rounded ${
                selectedItems.includes(layer.id)
                  ? 'bg-blue-50 text-blue-700'
                  : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center">
                {layer.features.length > 1 && (
                  <span className="mr-1">
                    {expandedItems.includes(layer.id) ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </span>
                )}
                <div
                  className="w-3 h-3 rounded-full mr-2"
                  style={{ backgroundColor: layer.style.color }}
                />
                <span>{layer.name}</span>
              </div>
              {selectedItems.includes(layer.id) && (
                <Check className="w-4 h-4" />
              )}
            </button>

            {/* Features - Only show if there are multiple features */}
            {expandedItems.includes(layer.id) && layer.features.length > 1 && (
              <div className="ml-6 pl-2 border-l border-gray-200 space-y-1">
                {layer.features.map(feature => (
                  <button
                    key={feature.id}
                    onClick={() => onItemToggle(`${layer.id}_${feature.id}`)}
                    className={`w-full flex items-center justify-between p-2 rounded ${
                      selectedItems.includes(`${layer.id}_${feature.id}`)
                        ? 'bg-blue-50 text-blue-700'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center">
                      <div
                        className="w-2 h-2 rounded-full mr-2"
                        style={{ backgroundColor: layer.style.color }}
                      />
                      <span>{feature.name}</span>
                      {feature.nameTe && (
                        <span className="ml-2 text-sm text-gray-500">
                          ({feature.nameTe})
                        </span>
                      )}
                    </div>
                    {selectedItems.includes(`${layer.id}_${feature.id}`) && (
                      <Check className="w-4 h-4" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
