'use client'

import { useEffect, useRef, useState } from 'react'
import type { Map as LeafletMap, GeoJSON as LeafletGeoJSON } from 'leaflet'
import dynamic from 'next/dynamic'
import 'leaflet/dist/leaflet.css'
import 'leaflet-fullscreen/dist/leaflet.fullscreen.css'
import { MapPin, Droplets, Thermometer, AlertTriangle, Layers } from 'lucide-react'

// Base layer configurations
const baseLayers = {
  OpenStreetMap: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: ' OpenStreetMap contributors',
    name: 'OpenStreetMap'
  },
  Satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: ' Esri — Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
    name: 'Satellite'
  },
  Terrain: {
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: ' OpenTopoMap contributors',
    name: 'Terrain'
  },
  Dark: {
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    attribution: ' OpenStreetMap contributors  CARTO',
    name: 'Dark Mode'
  },
  EsriStreets: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: ' Esri',
    name: 'Esri Streets'
  },
  EsriTopo: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: ' Esri',
    name: 'Esri Topographic'
  }
}

interface MapComponentProps {
  layers: Array<{
    id: string
    name: string
    style: {
      color: string
    }
    features: any[]
  }>
  selectedLayers: string[]
}

// Function to generate a random color with good contrast
const getRandomColor = () => {
  // Use HSL color space for better control over color generation
  const hue = Math.floor(Math.random() * 360) // Random hue (0-360)
  const saturation = Math.floor(Math.random() * 20) + 60 // 60-80% saturation for vibrant colors
  const lightness = Math.floor(Math.random() * 20) + 35 // 35-55% lightness for good visibility
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`
}

// Function to generate consistent colors for features
const generateFeatureColors = (features: any[]) => {
  const colors: { [key: string]: string } = {}
  
  // First pass: generate random colors
  features.forEach(feature => {
    colors[feature.id] = getRandomColor()
  })
  
  // Second pass: ensure no adjacent features have similar colors
  features.forEach(feature => {
    const adjacentColors = new Set<string>()
    // If the feature has properties indicating adjacency, use them
    // For now, we'll just ensure colors are different enough
    const currentColor = colors[feature.id]
    const hue = parseInt(currentColor.match(/hsl\((\d+)/)?.[1] || '0')
    
    // If we find similar colors, generate a new one
    let attempts = 0
    while (attempts < 5) {
      let hasSimilarColor = false
      Object.values(colors).forEach(color => {
        if (color !== currentColor) {
          const otherHue = parseInt(color.match(/hsl\((\d+)/)?.[1] || '0')
          const hueDiff = Math.abs(hue - otherHue)
          if (hueDiff < 30 || hueDiff > 330) { // Too similar
            hasSimilarColor = true
          }
        }
      })
      
      if (!hasSimilarColor) break
      colors[feature.id] = getRandomColor()
      attempts++
    }
  })
  
  return colors
}

const MapComponent = ({ layers, selectedLayers }: MapComponentProps) => {
  const mapRef = useRef<LeafletMap | null>(null)
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const layersRef = useRef<{ [key: string]: LeafletGeoJSON }>({})
  const baseLayersRef = useRef<{ [key: string]: any }>({})
  const featureColorsRef = useRef<{ [key: string]: { [key: string]: string } }>({})
  const L = useRef<any>(null)

  // Add dashboard stats state
  const [dashboardStats, setDashboardStats] = useState({
    zones: 14,
    floodingAreas: 23,
    heatwaveAreas: 18,
    criticalPoints: 7,
    totalLayers: 16
  })

  // Initialize map
  useEffect(() => {
    if (typeof window === 'undefined' || !mapContainerRef.current) return

    const initMap = async () => {
      try {
        // Only initialize if map doesn't exist
        if (!mapRef.current) {
          // Dynamically import Leaflet and plugins
          const leaflet = await import('leaflet')
          const fullscreen = await import('leaflet-fullscreen')
          L.current = leaflet.default
          
          // Don't try to dynamically import CSS this way - it won't work
          // await import('leaflet/dist/leaflet.css')
          // await import('leaflet-fullscreen/dist/leaflet.fullscreen.css')

          const map = L.current.map(mapContainerRef.current, {
            fullscreenControl: true,
            fullscreenControlOptions: {
              position: 'topleft'
            },
            zoomControl: false, // We'll add it separately to have more control
            attributionControl: false // We'll add it separately
          }).setView([17.6868, 83.2185], 12)
          
          // Add zoom control to top-right
          L.current.control.zoom({
            position: 'topright'
          }).addTo(map)

          // Add scale control to bottom-right
          L.current.control.scale({
            position: 'bottomright',
            imperial: false // Only show metric scale
          }).addTo(map)

          // Add attribution control to bottom-right
          L.current.control.attribution({
            position: 'bottomright'
          }).addTo(map)
          
          // Initialize all base layers
          Object.entries(baseLayers).forEach(([key, config]) => {
            const layer = L.current.tileLayer(config.url, {
              attribution: config.attribution,
              maxZoom: 19
            })
            baseLayersRef.current[key] = layer
            
            // Add the OpenStreetMap layer by default
            if (key === 'OpenStreetMap') {
              layer.addTo(map)
            }
          })

          // Add layer control
          L.current.control.layers(
            baseLayersRef.current,
            {},
            { 
              position: 'topright',
              collapsed: false // Keep the layer control expanded by default
            }
          ).addTo(map)
          
          mapRef.current = map
        }
      } catch (error) {
        console.error('Error initializing map:', error)
      }
    }

    initMap()
    
    // Cleanup
    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, [])

  // Handle layer visibility
  useEffect(() => {
    if (!mapRef.current || !L.current || typeof window === 'undefined') return

    // Remove all existing layers first
    Object.values(layersRef.current).forEach(layer => {
      if (mapRef.current?.hasLayer(layer)) {
        layer.remove()
      }
    })
    layersRef.current = {}

    // Add selected layers
    layers.forEach(layer => {
      const hasSelectedFeatures = layer.features.some(feature => 
        selectedLayers.includes(`${layer.id}_${feature.id}`)
      )

      if (hasSelectedFeatures && layer.features.length > 0) {
        try {
          // Generate or retrieve colors for this layer's features
          if (!featureColorsRef.current[layer.id]) {
            featureColorsRef.current[layer.id] = generateFeatureColors(layer.features)
          }
          const layerColors = featureColorsRef.current[layer.id]

          const geoJsonFeatures = layer.features.map(feature => ({
            type: 'Feature',
            geometry: feature.geometry,
            properties: {
              ...feature.properties,
              id: feature.id,
              name: feature.name,
              nameTe: feature.nameTe,
              layerId: layer.id,
              featureColor: layerColors[feature.id]
            }
          }))

          const geoJsonLayer = L.current.geoJSON(
            {
              type: 'FeatureCollection',
              features: geoJsonFeatures.filter(feature => 
                selectedLayers.includes(`${layer.id}_${feature.properties.id}`)
              )
            },
            {
              style: (feature) => ({
                color: feature?.properties?.featureColor,
                weight: 2,
                opacity: 0.8,
                fillOpacity: 0.5
              }),
              onEachFeature: (feature: any, leafletLayer: any) => {
                if (feature.properties) {
                  // Create popup content
                  const name = feature.properties.name || ''
                  const nameTe = feature.properties.nameTe ? ` (${feature.properties.nameTe})` : ''
                  leafletLayer.bindPopup(
                    `<div class="p-2">
                      <div class="font-semibold">${name}</div>
                      ${nameTe ? `<div class="mt-1 text-gray-600">${nameTe}</div>` : ''}
                    </div>`,
                    { closeButton: false }
                  )

                  // Add hover effect
                  leafletLayer.on({
                    mouseover: (e: any) => {
                      const layer = e.target
                      layer.setStyle({
                        weight: 3,
                        fillOpacity: 0.6
                      })
                      layer.openPopup()
                    },
                    mouseout: (e: any) => {
                      const layer = e.target
                      geoJsonLayer.resetStyle(layer)
                      layer.closePopup()
                    }
                  })
                }
              }
            }
          )

          if (mapRef.current) {
            geoJsonLayer.addTo(mapRef.current)
            layersRef.current[layer.id] = geoJsonLayer

            // Fit bounds if this is the first layer being shown
            if (Object.keys(layersRef.current).length === 1) {
              const bounds = geoJsonLayer.getBounds()
              mapRef.current.fitBounds(bounds, { padding: [50, 50] })
            }
          }
        } catch (error) {
          console.error(`Error adding layer ${layer.id}:`, error)
        }
      }
    })
  }, [layers, selectedLayers])

  return (
    <>
      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4 p-4">
        <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl p-4 shadow-lg relative overflow-hidden">
          <div className="absolute top-2 right-2 bg-white bg-opacity-20 rounded-full p-2">
            <Layers className="w-6 h-6 text-white" />
          </div>
          <div className="pt-2">
            <h3 className="text-white text-opacity-80 text-sm font-medium">Zones</h3>
            <p className="text-white text-2xl font-bold">{dashboardStats.zones}</p>
            <p className="text-white text-opacity-70 text-xs mt-1">Geographical areas</p>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl p-4 shadow-lg relative overflow-hidden">
          <div className="absolute top-2 right-2 bg-white bg-opacity-20 rounded-full p-2">
            <Droplets className="w-6 h-6 text-white" />
          </div>
          <div className="pt-2">
            <h3 className="text-white text-opacity-80 text-sm font-medium">Flooding Areas</h3>
            <p className="text-white text-2xl font-bold">{dashboardStats.floodingAreas}</p>
            <p className="text-white text-opacity-70 text-xs mt-1">Flood-prone regions</p>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-red-500 to-amber-600 rounded-xl p-4 shadow-lg relative overflow-hidden">
          <div className="absolute top-2 right-2 bg-white bg-opacity-20 rounded-full p-2">
            <Thermometer className="w-6 h-6 text-white" />
          </div>
          <div className="pt-2">
            <h3 className="text-white text-opacity-80 text-sm font-medium">Heatwave Areas</h3>
            <p className="text-white text-2xl font-bold">{dashboardStats.heatwaveAreas}</p>
            <p className="text-white text-opacity-70 text-xs mt-1">High temperature zones</p>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-amber-500 to-red-600 rounded-xl p-4 shadow-lg relative overflow-hidden">
          <div className="absolute top-2 right-2 bg-white bg-opacity-20 rounded-full p-2">
            <AlertTriangle className="w-6 h-6 text-white" />
          </div>
          <div className="pt-2">
            <h3 className="text-white text-opacity-80 text-sm font-medium">Critical Points</h3>
            <p className="text-white text-2xl font-bold">{dashboardStats.criticalPoints}</p>
            <p className="text-white text-opacity-70 text-xs mt-1">High priority areas</p>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl p-4 shadow-lg relative overflow-hidden">
          <div className="absolute top-2 right-2 bg-white bg-opacity-20 rounded-full p-2">
            <MapPin className="w-6 h-6 text-white" />
          </div>
          <div className="pt-2">
            <h3 className="text-white text-opacity-80 text-sm font-medium">Total Layers</h3>
            <p className="text-white text-2xl font-bold">{dashboardStats.totalLayers}</p>
            <p className="text-white text-opacity-70 text-xs mt-1">Active map layers</p>
          </div>
        </div>
      </div>
      
      {/* Map Container */}
      <div 
        ref={mapContainerRef} 
        id="map" 
        className="w-full h-full relative rounded-lg shadow-lg" 
      />
    </>
  )
}

export default MapComponent
