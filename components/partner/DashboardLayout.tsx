'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { PartnerPageLayout } from './PartnerPageLayout'
import { QuickActionCards } from './QuickActionCards'
import { PartnerSidebar } from './PartnerSidebar'
import { usePartner } from '@/contexts/PartnerContext'
import { cn } from '@/lib/utils'

interface DashboardLayoutProps {
  children: React.ReactNode
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname()
  const { setActiveSection } = usePartner()
  const [isSidebarMinimized, setIsSidebarMinimized] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Set active section based on URL path
  useEffect(() => {
    const section = pathname.split('/').pop()
    if (section) {
      setActiveSection(section as any)
    }
  }, [pathname, setActiveSection])

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <PartnerSidebar 
        onMinimize={(minimized: boolean) => setIsSidebarMinimized(minimized)}
      />
      <PartnerPageLayout userInfo={{ firstName: 'John', lastName: 'Doe' }}>
        <main className={cn(
          'min-h-screen transition-all duration-300',
          isMobile ? 'pl-0' : (
            isSidebarMinimized
              ? 'pl-20'
              : 'pl-64'
          )
        )}>
          <div className="px-6">
            <div className="mb-8 py-4 border-b border-gray-200">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-transparent bg-clip-text">
                Partner Dashboard
              </h1>
              <p className="mt-2 text-gray-600">
                Manage your contributions and engage with the community
              </p>
            </div>
            
            {/* Quick Action Cards - always visible */}
            <div className="mb-8">
              <QuickActionCards />
            </div>

            {/* Main Content Area */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-8 animate-fadeIn">
              {children}
            </div>
          </div>
        </main>
      </PartnerPageLayout>
    </div>
  )
}
