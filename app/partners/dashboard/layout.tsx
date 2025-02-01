'use client'

import { useEffect } from 'react'
import { PartnerPageLayout } from '../../../components/partner/PartnerPageLayout'
import { usePartner } from '../../../contexts/PartnerContext'
import { QuickActionCards } from '../../../components/partner/QuickActionCards'
import { usePathname } from 'next/navigation'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const { setActiveSection } = usePartner()

  // Set active section based on URL
  useEffect(() => {
    const section = pathname.split('/').pop() as string
    if (section && section !== 'dashboard' && section !== 'profile') {
      setActiveSection(section as any)
    }
  }, [pathname, setActiveSection])

  return (
    <PartnerPageLayout userInfo={{ firstName: 'John', lastName: 'Doe' }}>
      <div className="px-6">
        <h1 className="text-2xl font-bold mb-6">Partner Dashboard</h1>
        
        {/* Quick Action Cards */}
        <div className="mb-8">
          <QuickActionCards />
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          {children}
        </div>
      </div>
    </PartnerPageLayout>
  )
}
