'use client'

import { useEffect } from 'react'
import { PaymentsTable } from '@/components/citizen/tables/PaymentsTable'
import { useCitizen } from '@/contexts/CitizenContext'
import { CitizenPageLayout } from '@/components/citizen/CitizenPageLayout'

export default function PaymentsPage() {
  const { setActiveSection } = useCitizen()

  useEffect(() => {
    setActiveSection('payments')
  }, [setActiveSection])

  return (
    <CitizenPageLayout defaultSection="payments">
      <PaymentsTable />
    </CitizenPageLayout>
  )
}
