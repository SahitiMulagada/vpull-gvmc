'use client'

import { useEffect } from 'react'
import { ServicesTable } from '@/components/citizen/tables/ServicesTable'
import { useCitizen } from '@/contexts/CitizenContext'
import { CitizenPageLayout } from '@/components/citizen/CitizenPageLayout'

export default function ServicesPage() {
  const { setActiveSection } = useCitizen()

  useEffect(() => {
    setActiveSection('services')
  }, [setActiveSection])

  return (
    <CitizenPageLayout defaultSection="services">
      <ServicesTable />
    </CitizenPageLayout>
  )
}
