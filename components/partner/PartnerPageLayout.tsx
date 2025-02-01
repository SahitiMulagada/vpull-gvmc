'use client'

import { PartnerProvider } from '@/contexts/PartnerContext'
import { PartnerSidebar } from './PartnerSidebar'
import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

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
  const [isSidebarMinimized, setIsSidebarMinimized] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  return (
    <PartnerProvider>
      <div className="min-h-screen">
        {/* Header - white background */}
        <header className="fixed top-0 left-0 right-0 bg-white border-b z-40">
          <div className="px-6">
            <div className="mb-8 py-4">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-transparent bg-clip-text">
                Partner Dashboard
              </h1>
            </div>
          </div>
        </header>

        {/* Sidebar - white background */}
        <PartnerSidebar 
          onMinimize={(minimized: boolean) => setIsSidebarMinimized(minimized)}
          className="bg-white"
          userInfo={userInfo}
        />

        {/* Main Content - cream background */}
        <main className={cn(
          'pt-10 min-h-screen bg-[#fdf6e7]',
          isMobile ? 'pl-0' : (
            isSidebarMinimized
              ? 'pl-20'
              : 'pl-64'
          )
        )}>
          <div className="container mx-auto px-4 py-8">
            {children}
          </div>
        </main>
      </div>
    </PartnerProvider>
  )
}
