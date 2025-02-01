'use client'

import { useEffect, useState } from 'react'
import { PartnerPageLayout } from '../../../components/partner/PartnerPageLayout'
import { usePartner } from '../../../contexts/PartnerContext'
import { QuickActionCards } from '../../../components/partner/QuickActionCards'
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
  const [currentSection, setCurrentSection] = useState<PartnerSection>(activeSection)

  // Set initial section
  useEffect(() => {
    console.log('Dashboard: Component mounted')
    setActiveSection('ideaspace')
  }, [])

  // Update local state when context changes
  useEffect(() => {
    console.log('Dashboard: Active section changed to:', activeSection)
    setCurrentSection(activeSection)
  }, [activeSection])

  const CurrentComponent = SectionComponents[currentSection] || SectionComponents.ideaspace

  return (
    <PartnerPageLayout userInfo={{ firstName: 'John', lastName: 'Doe' }}>
      <div className="pt-20 px-6">
        <h1 className="text-2xl font-bold mb-6">Partner Dashboard</h1>
        
        {/* Quick Action Cards */}
        <div className="mb-8">
          <QuickActionCards />
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <CurrentComponent />
        </div>
      </div>
    </PartnerPageLayout>
  )
}