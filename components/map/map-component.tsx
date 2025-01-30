'use client'

import { useEffect, useRef } from 'react'
import type { Map as LeafletMap } from 'leaflet'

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

const MapComponent = () => {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<LeafletMap | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined' || !mapRef.current) return

    const initMap = async () => {
      try {
        // Only import Leaflet on the client side
        const L = await import('leaflet')
        
        // Import CSS
        await import('leaflet/dist/leaflet.css')
        
        // Import fullscreen plugin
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
        }).setView([17.6868, 83.2185], 12)

        // Create base layers
        const layers = Object.entries(baseLayers).reduce((acc, [key, config]) => {
          acc[config.name] = L.tileLayer(config.url, {
            attribution: config.attribution,
            maxZoom: 19
          })
          return acc
        }, {} as Record<string, L.TileLayer>)

        // Add the default layer (OpenStreetMap)
        layers[baseLayers.OpenStreetMap.name].addTo(map)

        // Add layer control
        L.control.layers(layers, {}, { position: 'topright' }).addTo(map)

        // Fix marker icon issues
        L.Icon.Default.imagePath = '/leaflet/'

        // Store the map instance
        mapInstanceRef.current = map

        return () => {
          map.remove()
          mapInstanceRef.current = null
        }
      } catch (error) {
        console.error('Error initializing map:', error)
      }
    }

    initMap()
  }, [])

  return (
    <div 
      ref={mapRef} 
      style={{ width: '100%', height: '100%' }}
      className="leaflet-container"
    />
  )
}

export default MapComponent
