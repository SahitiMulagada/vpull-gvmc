'use client'

import { useEffect } from 'react'
import { GrievanceTable } from '@/components/citizen/tables/GrievanceTable'
import { useCitizen } from '@/contexts/CitizenContext'
import { CitizenPageLayout } from '@/components/citizen/CitizenPageLayout'

export default function GrievancesPage() {
  const { setActiveSection } = useCitizen()

  useEffect(() => {
    setActiveSection('grievances')
  }, [setActiveSection])

  return (
    <CitizenPageLayout defaultSection="grievances">
      <GrievanceTable />
    </CitizenPageLayout>
  )
}
