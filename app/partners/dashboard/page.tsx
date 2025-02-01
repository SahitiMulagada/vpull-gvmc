'use client'

import { useEffect } from 'react'
import { usePartner } from '../../../contexts/PartnerContext'
import { IdeaspaceContent } from '../../../components/partner/IdeaspaceContent'
import { CampaignsContent } from '../../../components/partner/CampaignsContent'
import { VolunteerContent } from '../../../components/partner/VolunteerContent'
import { MyContributionsContent } from '../../../components/partner/MyContributionsContent'
import type { PartnerSection } from '../../../contexts/PartnerContext'

const SectionComponents = {
  'ideaspace': IdeaspaceContent,
  'campaigns': CampaignsContent,
  'volunteer': VolunteerContent,
  'contributions': MyContributionsContent,
} as const

export default function PartnerDashboard() {
  const { activeSection, setActiveSection } = usePartner()

  // Set initial section
  useEffect(() => {
    console.log('Dashboard: Component mounted')
    setActiveSection('ideaspace')
  }, [])

  const CurrentComponent = SectionComponents[activeSection as keyof typeof SectionComponents] || SectionComponents.ideaspace

  return <CurrentComponent />
}