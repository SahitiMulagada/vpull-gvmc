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

export interface MapComponentProps {
  layers: Array<{
    id: string
    name: string
    style: {
      color: string
    }
    features: any[]
  }>
  selectedLayers: string[]
  initialCenter?: [number, number]
  initialZoom?: number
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
    zones: 7,
    floodingAreas: 23,
    heatwaveAreas: 18,
    criticalPoints: 7,
    totalLayers: 16
  })

  // Initialize map
  useEffect(() => {
    if (typeof window === 'undefined' || !mapContainerRef.current) return

    // Cleanup function to remove map on unmount
    return () => {
      if (mapRef.current) {
        mapRef.current.remove()
        mapRef.current = null
      }
    }
  }, []) // Empty dependency array means this only runs on mount/unmount

  // Initialize map
  useEffect(() => {
    if (typeof window === 'undefined' || !mapContainerRef.current) return

    const initMap = async () => {
      try {
        // Don't initialize if map already exists
        if (mapRef.current) return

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

        // Add attribution control to bottom-right
        L.current.control.attribution({
          position: 'bottomright'
        }).addTo(map)

        // Add base layers
        baseLayersRef.current.osm = L.current.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: ' OpenStreetMap contributors'
        }).addTo(map)

        baseLayersRef.current.satellite = L.current.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
          attribution: ' Esri — Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
        })

        // Add layer control
        L.current.control.layers(
          {
            'OpenStreetMap': baseLayersRef.current.osm,
            'Satellite': baseLayersRef.current.satellite
          },
          {},
          {
            position: 'topright',
            collapsed: false // Keep the layer control expanded by default
          }
        ).addTo(map)

        mapRef.current = map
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
      const isFloodHotspots = layer.id === 'FloodHotspots'

      // Handle Flood Hotspots
      if (isFloodHotspots) {
        // Check if any flood hotspot feature is selected
        const hasSelectedFloodHotspots = selectedLayers.some(id => id.startsWith('FloodHotspots_feature'));
        console.log('Has selected flood hotspots:', hasSelectedFloodHotspots);
        
        if (hasSelectedFloodHotspots) {
          console.log('Processing Flood Hotspots layer');
          try {
            // Ensure we have valid features
            if (!layer.features || !Array.isArray(layer.features)) {
              console.error('Invalid features array for Flood Hotspots')
              return
            }
            // Ensure we have valid features
            if (!layer.features || !Array.isArray(layer.features)) {
              console.error('Invalid features array for Flood Hotspots')
              return
            }
            
            console.log('Number of flood hotspot features:', layer.features.length)

            // Ensure each feature has valid GeoJSON structure
            const validFeatures = layer.features.map(feature => {
              // Ensure the feature has geometry
              if (!feature.geometry || !feature.geometry.coordinates) {
                console.error('Invalid feature geometry:', feature);
                return null;
              }

              // Ensure coordinates are in the correct format [longitude, latitude]
              const [longitude, latitude] = feature.geometry.coordinates;
              if (typeof longitude !== 'number' || typeof latitude !== 'number') {
                console.error('Invalid coordinates:', feature.geometry.coordinates);
                return null;
              }

              return {
                type: 'Feature',
                geometry: {
                  type: 'Point',
                  coordinates: [longitude, latitude]
                },
                properties: feature.properties || {}
              };
            }).filter(Boolean); // Remove any null features

            console.log('Valid features:', validFeatures.length);

            if (validFeatures.length === 0) {
              console.warn('No valid features to display');
              return;
            }

            // Create markers layer group
            const markersLayer = L.current.layerGroup();

            // Create markers for each feature
            validFeatures.forEach(feature => {
              try {
                const [lng, lat] = feature.geometry.coordinates;
                const latlng = L.current.latLng(lat, lng);

                const icon = L.current.divIcon({
                  html: `<div class="w-4 h-4 bg-red-600 rounded-full border-2 border-white shadow-lg"></div>`,
                  className: 'flood-hotspot-marker',
                  iconSize: [16, 16],
                  iconAnchor: [8, 8]
                });

                const marker = L.current.marker(latlng, { icon });
                if (feature.properties?.Name) {
                  marker.bindTooltip(feature.properties.Name, {
                    permanent: false,
                    direction: 'top'
                  });
                }

                marker.addTo(markersLayer);
              } catch (error) {
                console.error('Error creating marker:', error);
              }
            });

            // Add markers layer to map
            if (mapRef.current) {
              markersLayer.addTo(mapRef.current);
              layersRef.current[layer.id] = markersLayer;
              console.log('Markers added to map');
            }

            if (mapRef.current) {
              console.log('Adding layer to map...')
              try {
                // Create the GeoJSON layer first
                const geoJsonLayer = L.current.geoJSON(layer.features, {
                  style: {
                    color: layer.style.color || '#3388ff',
                    weight: 2,
                    opacity: 0.8,
                    fillOpacity: 0.4
                  }
                })
                
                // Then add it to the map
                geoJsonLayer.addTo(mapRef.current)
                console.log('Layer added to map successfully')
                layersRef.current[layer.id] = geoJsonLayer
              } catch (error) {
                console.error('Error adding layer to map:', error)
              }
            } else {
              console.error('Map reference is not available')
            }
          } catch (error) {
            console.error('Error adding flood hotspots:', error)
          }
        }
        return
      }

      // Handle regular layers
      const hasSelectedFeatures = layer.features.some(feature => 
        selectedLayers.includes(`${layer.id}_${feature.id}`)
      )
      if (hasSelectedFeatures) {
        try {

          // Ensure we have valid features
          if (!layer.features || !Array.isArray(layer.features)) {
            console.error('Invalid features array for Flood Hotspots')
            return
          }
          
          // Ensure each feature has the required GeoJSON structure
          const validFeatures = layer.features.map(feature => ({
            type: 'Feature',
            properties: feature.properties || {},
            geometry: feature.geometry
          }))

          const geoJsonLayer = L.current.geoJSON({
            type: 'FeatureCollection',
            features: validFeatures
          }, {
            pointToLayer: (feature, latlng) => {
              const icon = L.current.divIcon({
                html: `<div class="w-4 h-4 bg-red-600 rounded-full border-2 border-white shadow-lg"></div>`,
                className: 'flood-hotspot-marker',
                iconSize: [16, 16],
                iconAnchor: [8, 8]
              })
              return L.current.marker(latlng, { icon })
            },
            onEachFeature: (feature, leafletLayer) => {
              if (feature.properties && feature.properties.Name) {
                leafletLayer.bindTooltip(feature.properties.Name, {
                  permanent: false,
                  direction: 'top'
                })
              }
            }
          })

          if (mapRef.current) {
            geoJsonLayer.addTo(mapRef.current)
            layersRef.current[layer.id] = geoJsonLayer
          }
        } catch (error) {
          console.error('Error adding flood hotspots:', error)
        }
        return
      }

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
                      if (layer.setStyle && typeof layer.setStyle === 'function') {
                        layer.setStyle({
                          weight: 3,
                          fillOpacity: 0.6
                        })
                      }
                      // For markers and other features
                      if (feature.properties && feature.properties.name) {
                        const popup = L.current.popup()
                          .setLatLng(e.latlng)
                          .setContent(`<div class="p-2">${feature.properties.name}</div>`)
                          .openOn(mapRef.current)
                      }
                    },
                    mouseout: (e: any) => {
                      const layer = e.target
                      if (geoJsonLayer.resetStyle && typeof geoJsonLayer.resetStyle === 'function') {
                        geoJsonLayer.resetStyle(layer)
                      }
                      if (mapRef.current) {
                        mapRef.current.closePopup()
                      }
                    }
                  })
                }
              }
            }
          )

          if (mapRef.current) {
            console.log('Adding layer to map...')
            try {
              // Create the GeoJSON layer first
              const geoJsonLayer = L.current.geoJSON(layer.features, {
                style: {
                  color: layer.style.color || '#3388ff',
                  weight: 2,
                  opacity: 0.8,
                  fillOpacity: 0.4
                }
              })
              
              // Then add it to the map
              geoJsonLayer.addTo(mapRef.current)
              console.log('Layer added to map successfully')
              layersRef.current[layer.id] = geoJsonLayer
            } catch (error) {
              console.error('Error adding layer to map:', error)
            }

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
      {/* Dashboard Cards - Make them sticky with higher z-index */}
      <div className="h-screen z-10">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4 p-4 absolute w-full z-10" style={{width: '96%'}}>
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
      
      {/* Map Container - Lower z-index than cards */}
      <div 
        ref={mapContainerRef} 
        id="map" 
        className="w-full h-full relative rounded-lg shadow-lg z-0" 
      />
      </div>
      
    </>
  )
}

export default MapComponent
