'use client'

import { useEffect } from 'react'
import { DashboardLayout } from '../../../components/partner/DashboardLayout'
import { MyContributionsContent } from '../../../components/partner/MyContributionsContent'
import { usePartner } from '../../../contexts/PartnerContext'

export default function ContributionsPage() {
  const { setActiveSection } = usePartner()

  useEffect(() => {
    setActiveSection('contributions')
  }, [setActiveSection])

  return (
    <DashboardLayout>
      <MyContributionsContent />
    </DashboardLayout>
  )
}
