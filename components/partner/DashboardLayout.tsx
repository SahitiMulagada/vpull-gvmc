'use client'

import { PartnerPageLayout } from './PartnerPageLayout'
import { QuickActionCards } from './QuickActionCards'

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <PartnerPageLayout userInfo={{ firstName: 'John', lastName: 'Doe' }}>
      <div className="px-6">
        <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-transparent bg-clip-text">
          Partner Dashboard
        </h1>
        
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
