'use client'

import { useEffect } from 'react'
import { DashboardLayout } from '../../../components/partner/DashboardLayout'
import { IdeaspaceContent } from '../../../components/partner/IdeaspaceContent'
import { usePartner } from '../../../contexts/PartnerContext'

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
