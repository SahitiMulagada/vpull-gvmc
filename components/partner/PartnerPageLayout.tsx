'use client'

import { PartnerProvider } from '@/contexts/PartnerContext'
import { PartnerSidebar } from './PartnerSidebar'

interface UserInfo {
  firstName: string;
  lastName: string;
}

export function PartnerPageLayout({
  children,
  userInfo
}: {
  children: React.ReactNode
  userInfo: UserInfo
}) {
  return (
    <PartnerProvider>
      <div className="min-h-screen bg-gray-50 pt-20">
        <PartnerSidebar userInfo={userInfo} />
        <main className="pl-64">
          {children}
        </main>
      </div>
    </PartnerProvider>
  )
}
