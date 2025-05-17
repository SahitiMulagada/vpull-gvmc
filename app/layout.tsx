'use client'

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '../contexts/LanguageContext'
import { ThemeProvider } from '../contexts/ThemeContext'
import { FontSizeProvider } from '../contexts/FontSizeContext'
import RootLayoutClient from './RootLayoutClient'
import { ScrollToTop } from '../components/common/scroll-to-top'
import 'react-toastify/dist/ReactToastify.css'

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
  return (
    <html lang="en">
      <body suppressHydrationWarning={true} className={`${inter.className} antialiased`}>
        <LanguageProvider>
          <ThemeProvider>
            <FontSizeProvider>
              <RootLayoutClient>
                {children}
                <ScrollToTop />
              </RootLayoutClient>
            </FontSizeProvider>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
