'use client'

import { useEffect } from 'react'
import { DashboardLayout } from '../../../components/partner/DashboardLayout'
import { VolunteerContent } from '../../../components/partner/VolunteerContent'
import { usePartner } from '../../../contexts/PartnerContext'

export default function VolunteerPage() {
  const { setActiveSection } = usePartner()

  useEffect(() => {
    setActiveSection('volunteer')
  }, [setActiveSection])

  return (
    <DashboardLayout>
      <VolunteerContent />
    </DashboardLayout>
  )
}
