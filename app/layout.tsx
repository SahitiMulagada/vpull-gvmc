'use client'

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '../contexts/LanguageContext'
import { ThemeProvider } from '../contexts/ThemeContext'
import { FontSizeProvider } from '../contexts/FontSizeContext'
import RootLayoutClient from './RootLayoutClient'
import { ScrollToTop } from '../components/common/scroll-to-top'
import { useState, useEffect } from 'react'
import LaunchScreen from '../components/LaunchScreen'

const inter = Inter({ subsets: ['latin'] })

// export const metadata: Metadata = {
//   title: 'Commissioner & Director of Municipal Administration',
//   description: 'Official website of CDMA - Commissioner & Director of Municipal Administration, Government of Andhra Pradesh',
// }

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [showLaunch, setShowLaunch] = useState(true)
  
  useEffect(() => {
    // Only run this on client side
    if (typeof window !== 'undefined') {
      const hasVisited = localStorage.getItem('hasVisited')
      if (hasVisited === 'true') {
        setShowLaunch(false)
      }
    }
  }, [])
  
  const handleLaunchComplete = () => {
    setShowLaunch(false)
    if (typeof window !== 'undefined') {
      localStorage.setItem('hasVisited', 'true')
    }
  }

  return (
    <html lang="en">
      <body suppressHydrationWarning={true} className={`${inter.className} antialiased`}>
        <LanguageProvider>
          <ThemeProvider>
            <FontSizeProvider>
              {showLaunch ? (
                <LaunchScreen onComplete={handleLaunchComplete} />
              ) : (
                <RootLayoutClient>
                  {children}
                  <ScrollToTop />
                </RootLayoutClient>
              )}
            </FontSizeProvider>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
