'use client'

import { ChevronDown, ChevronRight, Check, Minus } from 'lucide-react'
import { useState } from 'react'
import { GeoFeature } from '@/app/api/geo/actions'

interface LayerTreeItem {
  id: string
  name: string
  expandable: boolean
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

  const handleLayerClick = (layerId: string, features: GeoFeature[]) => {
    const featureIds = features.map(f => `${layerId}_${f.id}`)
    const allFeatureIdsSelected = featureIds.every(id => selectedItems.includes(id))
    const someFeatureIdsSelected = featureIds.some(id => selectedItems.includes(id))

    // If all features are selected, deselect all
    // If some or none are selected, select all
    featureIds.forEach(id => {
      if (allFeatureIdsSelected) {
        if (selectedItems.includes(id)) {
          onItemToggle(id)
        }
      } else {
        if (!selectedItems.includes(id)) {
          onItemToggle(id)
        }
      }
    })
  }

  const getLayerSelectionState = (layerId: string, features: GeoFeature[]) => {
    const featureIds = features.map(f => `${layerId}_${f.id}`)
    const allSelected = featureIds.every(id => selectedItems.includes(id))
    const someSelected = featureIds.some(id => selectedItems.includes(id))
    
    return {
      allSelected,
      someSelected
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 mb-4">
      <h3 className="text-lg font-semibold mb-3">Geographic Layers</h3>
      <div className="space-y-2">
        {layers.map(layer => {
          const { allSelected, someSelected } = getLayerSelectionState(layer.id, layer.features)
          
          return (
            <div key={layer.id} className="space-y-1">
              {/* Parent Layer */}
              <button
                onClick={() => {
                  handleLayerClick(layer.id, layer.features)
                  if (layer.features.length > 1 && (layer.expandable != false)) {
                    toggleExpand(layer.id)
                  }
                }}
                className={`w-full flex items-center justify-between p-2 rounded ${
                  allSelected || someSelected
                    ? 'bg-blue-50 text-blue-700'
                    : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center">
                  {layer.features.length > 1 && (layer.expandable != false) && (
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
                {(allSelected || someSelected) && (
                  someSelected && !allSelected ? (
                    <Minus className="w-4 h-4" />
                  ) : (
                    <Check className="w-4 h-4" />
                  )
                )}
              </button>

              {/* Features - Only show if layer is expandable and has multiple features */}
              {expandedItems.includes(layer.id) && (layer.expandable == true) && layer.features.length > 1 && (
                <div className="ml-6 pl-2 border-l border-gray-200 space-y-1">
                  {layer.features.map((feature, index) => {
                    const featureId = `${layer.id}_${feature.id}`
                    const featureColor = `hsl(${(parseInt(layer.style.color.match(/\d+/g)?.[0] || '0') + (index * 30)) % 360}, ${layer.style.color.match(/\d+/g)?.[1]}%, ${layer.style.color.match(/\d+/g)?.[2]}%)`
                    
                    return (
                      <button
                        key={feature.id}
                        onClick={() => onItemToggle(featureId)}
                        className={`w-full flex items-center justify-between p-2 rounded ${
                          selectedItems.includes(featureId)
                            ? 'bg-blue-50 text-blue-700'
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center">
                          <div
                            className="w-2 h-2 rounded-full mr-2"
                            style={{ backgroundColor: featureColor }}
                          />
                          <span>({feature.properties?.name || feature.name || `Hotspot ${index+1}`})</span>
                          {feature.properties?.nameTe && (
                            <span className="ml-2 text-sm text-gray-500">
                              ({feature.properties.nameTe})
                            </span>
                          )}
                        </div>
                        {selectedItems.includes(featureId) && (
                          <Check className="w-4 h-4" />
                        )}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
