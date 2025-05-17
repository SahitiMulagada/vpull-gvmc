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
    <PartnerPageLayout userInfo={{ 
      name: 'John Doe',
      role: 'Partner'
    }}>
      <div className="px-6">
        <div className="mb-2 py-2 mt-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-transparent bg-clip-text">
            Partner Dashboard
          </h1>
          <p className="mt-2 text-gray-600">
            Manage your contributions and engage with the community
          </p>
        </div>
        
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
