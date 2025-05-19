  'use client'

  import { useState, useEffect } from 'react'
  import { usePathname } from 'next/navigation'
  import { PartnerPageLayout } from './PartnerPageLayout'
  import { QuickActionCards } from './QuickActionCards'
  import { PartnerSidebar } from './PartnerSidebar'
  import { usePartner } from '@/contexts/PartnerContext'
  import { cn } from '@/lib/utils'
  import { useRouter } from 'next/navigation'

  interface DashboardLayoutProps {
    children: React.ReactNode
  }

  export function DashboardLayout({ children }: DashboardLayoutProps) {
    const pathname = usePathname()
    const { setActiveSection } = usePartner()
    const [isSidebarMinimized, setIsSidebarMinimized] = useState(false)
    const [isMobile, setIsMobile] = useState(false)
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const router = useRouter()
    // Create a mock userInfo if needed
    const mockUserInfo = {
      name: "John Partner",
      role: "Community Partner",
      avatar: "/assets/avatars/partner1.jpg"
    }
    useEffect(() => {
      // This runs only on the client
      if (typeof window !== "undefined") {
        const user = localStorage.getItem("userData");
        const token = localStorage.getItem("x-access-token");
        if (user && token) {
          setIsLoggedIn(true);
        }
      }
    }, []);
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
      isLoggedIn ? (
        <div>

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
      </div>
    ) : (
      <div className="mt-12 flex flex-col items-center justify-center text-center p-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300" style={{marginTop: '300px'}}>
      <div className="w-16 h-16 mb-4">
        <svg
          className="w-full h-full text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
          />
        </svg>
      </div>
      <h3 className="text-xl font-semibold text-gray-700 mb-2">Login to view ideas</h3>
      <button className="bg-blue-500 text-white px-4 py-2 rounded-md" onClick={() => router.push('/auth/login')}>Login</button>

    </div>
    )
  )
  }
