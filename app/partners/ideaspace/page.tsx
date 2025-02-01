'use client'

import { useEffect } from 'react'
import { DashboardLayout } from '../../../components/partner/DashboardLayout'
import { usePartner } from '../../../contexts/PartnerContext'
import { IdeaspaceContent } from '../../../components/partner/IdeaspaceContent'

export default function IdeaspacePage() {
  const { setActiveSection } = usePartner()

  useEffect(() => {
    setActiveSection('ideaspace')
  }, [setActiveSection])

  return (
    <DashboardLayout>
      <IdeaspaceContent />
    </DashboardLayout>
  )
}
