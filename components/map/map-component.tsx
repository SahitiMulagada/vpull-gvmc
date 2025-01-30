'use client'

import { useEffect, useRef } from 'react'
import type { Map as LeafletMap, GeoJSON as LeafletGeoJSON } from 'leaflet'
import { geoLayers } from '@/data/geoLayers'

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
  }
}

interface MapComponentProps {
  selectedLayers: string[]
}

const MapComponent = ({ selectedLayers }: MapComponentProps) => {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<LeafletMap | null>(null)
  const geoJsonLayersRef = useRef<Record<string, LeafletGeoJSON>>({})

  // Function to create popup content
  const createPopupContent = (properties: any) => {
    const name = properties.name || properties.Name || properties.NAME
    const nameTe = properties.name_te || properties.Name_te || properties.NAME_TE
    
    return `
      <div class="p-2">
        ${name ? `<div><strong>Name:</strong> ${name}</div>` : ''}
        ${nameTe ? `<div><strong>తెలుగు పేరు:</strong> ${nameTe}</div>` : ''}
      </div>
    `
  }

  // Effect to initialize map
  useEffect(() => {
    if (typeof window === 'undefined' || !mapRef.current) return

    const initMap = async () => {
      try {
        // Import Leaflet and plugins
        const L = await import('leaflet')
        await import('leaflet/dist/leaflet.css')
        await import('leaflet-fullscreen')
        await import('leaflet-fullscreen/dist/leaflet.fullscreen.css')

        // If map is already initialized, return
        if (mapInstanceRef.current) return

        // Initialize the map
        const map = L.map(mapRef.current, {
          fullscreenControl: true,
          fullscreenControlOptions: {
            position: 'topleft'
          }
        }).setView([17.6868, 83.2185], 10)

        // Create base layers
        const baseMaps = Object.entries(baseLayers).reduce((acc, [key, config]) => {
          acc[config.name] = L.tileLayer(config.url, {
            attribution: config.attribution,
            maxZoom: 19
          })
          return acc
        }, {} as Record<string, L.TileLayer>)

        // Add the default layer (OpenStreetMap)
        baseMaps[baseLayers.OpenStreetMap.name].addTo(map)

        // Add base layer control
        L.control.layers(baseMaps, {}, { 
          position: 'topright'
        }).addTo(map)

        // Fix marker icon issues
        L.Icon.Default.imagePath = '/leaflet/'

        // Store the map instance
        mapInstanceRef.current = map

        // Load all GeoJSON layers
        await Promise.all(
          Object.entries(geoLayers).map(async ([key, layer]) => {
            try {
              const response = await fetch(layer.path)
              if (!response.ok) {
                throw new Error(`Failed to load ${key}: ${response.statusText}`)
              }
              const geoJson = await response.json()

              const geoJsonLayer = L.geoJSON(geoJson, {
                style: layer.style,
                onEachFeature: (feature, layer) => {
                  if (feature.properties) {
                    const popupContent = createPopupContent(feature.properties)
                    layer.bindPopup(popupContent)
                  }
                }
              })

              // Store the layer reference
              geoJsonLayersRef.current[key] = geoJsonLayer

              // If this is GVMC and it's in selectedLayers, add it to the map
              if (key === 'GVMC' && selectedLayers.includes('GVMC')) {
                geoJsonLayer.addTo(map)
              }
            } catch (error) {
              console.error(`Error loading GeoJSON layer ${key}:`, error)
            }
          })
        )

        return () => {
          map.remove()
          mapInstanceRef.current = null
          geoJsonLayersRef.current = {}
        }
      } catch (error) {
        console.error('Error initializing map:', error)
      }
    }

    initMap()
  }, [selectedLayers]) // Added selectedLayers to dependencies

  // Effect to handle layer visibility
  useEffect(() => {
    const map = mapInstanceRef.current
    if (!map) return

    // Update layer visibility based on selection
    Object.entries(geoJsonLayersRef.current).forEach(([layerId, layer]) => {
      if (selectedLayers.includes(layerId)) {
        if (!map.hasLayer(layer)) {
          layer.addTo(map)
        }
      } else {
        if (map.hasLayer(layer)) {
          map.removeLayer(layer)
        }
      }
    })
  }, [selectedLayers])

  return (
    <div 
      ref={mapRef} 
      style={{ width: '100%', height: '100%' }}
      className="leaflet-container"
    />
  )
}

export default MapComponent
