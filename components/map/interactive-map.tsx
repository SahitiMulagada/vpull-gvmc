'use client'

import dynamic from 'next/dynamic'

// Visakhapatnam coordinates
const VIZAG_CENTER: [number, number] = [17.6868, 83.2185]
const DEFAULT_ZOOM = 12

// Define interface for what MapWithNoSSR expects
interface MapWithNoSSRProps {
  initialCenter: [number, number];
  initialZoom: number;
}

// Dynamically import with proper typing
const MapWithNoSSR = dynamic<MapWithNoSSRProps>(() => 
  import('./map-component').then(mod => {
    // This wrapper component adapts the props
    const WrappedMap = (props: MapWithNoSSRProps) => {
      // Use initialCenter and initialZoom instead of center and zoom
      return <mod.default 
        layers={[]} 
        selectedLayers={[]} 
        initialCenter={props.initialCenter}
        initialZoom={props.initialZoom}
      />
    }
    return WrappedMap
  }),
  { ssr: false }
)

export default function InteractiveMap() {
  return <MapWithNoSSR initialCenter={VIZAG_CENTER} initialZoom={DEFAULT_ZOOM} />
}
