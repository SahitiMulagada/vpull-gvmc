'use client'

import { useEffect, useRef } from 'react'
import type { Map as LeafletMap, GeoJSON as LeafletGeoJSON } from 'leaflet'
import dynamic from 'next/dynamic'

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

const MapComponent = ({ layers, selectedLayers }: MapComponentProps) => {
  const mapRef = useRef<LeafletMap | null>(null)
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const layersRef = useRef<{ [key: string]: LeafletGeoJSON }>({})
  const baseLayersRef = useRef<{ [key: string]: any }>({})
  const L = useRef<any>(null)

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
          
          // Import CSS
          await import('leaflet/dist/leaflet.css')
          await import('leaflet-fullscreen/dist/leaflet.fullscreen.css')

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
      if (selectedLayers.includes(layer.id) && layer.features.length > 0) {
        try {
          const geoJsonFeatures = layer.features.map(feature => ({
            type: 'Feature',
            geometry: feature.geometry,
            properties: {
              ...feature.properties,
              id: feature.id,
              name: feature.name,
              nameTe: feature.nameTe
            }
          }))

          const geoJsonLayer = L.current.geoJSON(
            {
              type: 'FeatureCollection',
              features: geoJsonFeatures
            },
            {
              style: () => ({
                color: layer.style.color,
                weight: 2,
                opacity: 0.8,
                fillOpacity: 0.35
              }),
              onEachFeature: (feature: any, layer: any) => {
                if (feature.properties) {
                  const name = feature.properties.name || ''
                  const nameTe = feature.properties.nameTe ? ` (${feature.properties.nameTe})` : ''
                  layer.bindPopup(`${name}${nameTe}`)
                }
              }
            }
          )

          if (mapRef.current) {
            geoJsonLayer.addTo(mapRef.current)
            layersRef.current[layer.id] = geoJsonLayer

            // Fit bounds to the layer if it's the only one selected
            if (selectedLayers.length === 1) {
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
    <div 
      ref={mapContainerRef} 
      id="map" 
      className="w-full h-full relative rounded-lg shadow-lg" 
    />
  )
}

export default MapComponent
