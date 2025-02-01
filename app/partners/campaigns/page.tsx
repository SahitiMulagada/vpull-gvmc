'use client'

import { useEffect } from 'react'
import { PartnerPageLayout } from '../../../components/partner/PartnerPageLayout'
import { usePartner } from '../../../contexts/PartnerContext'

export default function CampaignsPage() {
  const { setActiveSection } = usePartner()

  useEffect(() => {
    setActiveSection('campaigns')
  }, [setActiveSection])

  return (
    <PartnerPageLayout userInfo={{ firstName: 'John', lastName: 'Doe' }}>
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Campaigns</h1>
        {/* Add campaigns content here */}
      </div>
    </PartnerPageLayout>
  )
}
