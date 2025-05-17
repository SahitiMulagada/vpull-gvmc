'use client'

import { useState } from 'react'
import { useTheme } from '@/contexts/ThemeContext'
import { Header } from '@/components/common/header'
import { Footer } from '@/components/common/footer'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

export default function RootLayoutClient({
  children,
}: {
  children: React.ReactNode
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { colors = { pageContent: 'bg-[#fffbf5]' } } = useTheme()
  const pathname = usePathname()
  const isHomePage = pathname === '/'

  return (
    <div className={cn(
      'min-h-screen w-full',
      colors?.pageContent || 'bg-[#fffbf5]'
    )}>
      <div className="flex flex-col min-h-screen">
        <Header 
          theme="ocean" 
          onMobileMenuToggle={setIsMobileMenuOpen} 
          isMobileMenuOpen={isMobileMenuOpen} 
        />
        
        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setIsMobileMenuOpen(false)} />
        )}

        <main className="flex-grow pt-28" >
          {children}
        </main>

        <Footer />
      </div>
      <ToastContainer 
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  )
}
