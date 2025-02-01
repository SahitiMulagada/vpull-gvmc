'use client'

import { useEffect } from 'react'
import { DashboardLayout } from '../../../components/partner/DashboardLayout'
import { CampaignsContent } from '../../../components/partner/CampaignsContent'
import { usePartner } from '../../../contexts/PartnerContext'

export default function CampaignsPage() {
  const { setActiveSection } = usePartner()

  useEffect(() => {
    setActiveSection('campaigns')
  }, [setActiveSection])

  return (
    <DashboardLayout>
      <CampaignsContent />
    </DashboardLayout>
  )
}
