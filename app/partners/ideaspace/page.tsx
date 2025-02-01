'use client'

import { useEffect } from 'react'
import { PartnerPageLayout } from '../../../components/partner/PartnerPageLayout'
import { usePartner } from '../../../contexts/PartnerContext'

export default function IdeaspacePage() {
  const { setActiveSection } = usePartner()

  useEffect(() => {
    setActiveSection('ideaspace')
  }, [setActiveSection])

  return (
    <PartnerPageLayout userInfo={{ firstName: 'John', lastName: 'Doe' }}>
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Ideaspace</h1>
        {/* Add ideaspace content here */}
      </div>
    </PartnerPageLayout>
  )
}
