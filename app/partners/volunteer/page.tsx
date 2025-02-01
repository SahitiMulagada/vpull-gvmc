'use client'

import { useEffect } from 'react'
import { PartnerPageLayout } from '../../../components/partner/PartnerPageLayout'
import { usePartner } from '../../../contexts/PartnerContext'

export default function VolunteerPage() {
  const { setActiveSection } = usePartner()

  useEffect(() => {
    setActiveSection('volunteer')
  }, [setActiveSection])

  return (
    <PartnerPageLayout userInfo={{ firstName: 'John', lastName: 'Doe' }}>
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Volunteer Activities</h1>
        {/* Add volunteer activities content here */}
      </div>
    </PartnerPageLayout>
  )
}
