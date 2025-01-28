'use client'

import dynamic from 'next/dynamic'

// Visakhapatnam coordinates
const VIZAG_CENTER: [number, number] = [17.6868, 83.2185]
const DEFAULT_ZOOM = 12

// Dynamically import the map component with no SSR
const MapWithNoSSR = dynamic(() => import('./map-component'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[600px] bg-gray-100 flex items-center justify-center">
      <div className="text-gray-500">Loading map...</div>
    </div>
  ),
})

export default function InteractiveMap() {
  return <MapWithNoSSR center={VIZAG_CENTER} zoom={DEFAULT_ZOOM} />
}
