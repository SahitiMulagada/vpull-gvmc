'use client'

import { useState, useEffect } from 'react'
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
  
  // Create a mock userInfo if needed
  const mockUserInfo = {
    name: "John Partner",
    role: "Community Partner",
    avatar: "/assets/avatars/partner1.jpg"
  }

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
    <PartnerPageLayout userInfo={mockUserInfo}>
      {/* Header - white background */}
      {/* <header className="fixed top-0 left-0 right-0 bg-white border-b z-40">
        <div className="px-6">
          <div className="mb-8 py-4">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-transparent bg-clip-text">
              Partner Dashboard
            </h1>
          </div>
        </div>
      </header> */}

      {/* Sidebar - white background */}
      <PartnerSidebar 
        onMinimize={(minimized: boolean) => setIsSidebarMinimized(minimized)}
        className="bg-white"
        userInfo={mockUserInfo}
      />

      {/* Main Content - cream background */}
      <main className={cn(
        ' min-h-screen bg-[#fdf6e7]',
        isMobile ? 'pl-0' : (
          isSidebarMinimized
            ? 'pl-20'
            : 'pl-0'
        )
      )}>
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            {/* Quick Action Cards - always visible */}
            <QuickActionCards />
          </div>

          {/* Main Content Area */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8 animate-fadeIn">
            {children}
          </div>
        </div>
      </main>
    </PartnerPageLayout>
  )
}
