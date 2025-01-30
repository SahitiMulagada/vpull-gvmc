'use client'

import { useEffect, useRef } from 'react'
import type { Map as LeafletMap } from 'leaflet'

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

        // If map is already initialized, return
        if (mapInstanceRef.current) return

        // Initialize the map
        const map = L.map(mapRef.current).setView([17.6868, 83.2185], 12)

        // Add the OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: ' OpenStreetMap contributors'
        }).addTo(map)

        // Store the map instance
        mapInstanceRef.current = map

        // Fix marker icon issues
        L.Icon.Default.imagePath = '/leaflet/'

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
