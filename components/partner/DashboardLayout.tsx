'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { PartnerPageLayout } from './PartnerPageLayout'
import { QuickActionCards } from './QuickActionCards'
import { usePartner } from '@/contexts/PartnerContext'

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname()
  const { setActiveSection } = usePartner()

  // Set active section based on URL path
  useEffect(() => {
    const section = pathname.split('/').pop()
    if (section && section !== 'dashboard' && section !== 'profile') {
      setActiveSection(section as any)
    }
  }, [pathname, setActiveSection])

  return (
    <PartnerPageLayout userInfo={{ firstName: 'John', lastName: 'Doe' }}>
      <div className="px-6">
        <div className="mb-8 py-4 border-b border-gray-200">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-transparent bg-clip-text">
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
