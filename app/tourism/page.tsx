'use client'

import { useParams } from 'next/navigation'
import TourismSection from '@/components/ulb-sections/tourism'

export default function TourismPage() {
  const params = useParams()
  const ulbName = "Greater Visakhapatnam Municipal Corporation" // Default ULB

  return (
    <div className="container mx-auto px-4 py-8">
      <TourismSection ulbName={ulbName} />
    </div>
  )
} 