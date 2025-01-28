'use client'

import { CitizenProvider } from '@/contexts/CitizenContext'
import { SideMenu } from '@/components/citizen/SideMenu'

export default function CitizenLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <CitizenProvider>
      <div className="flex min-h-screen">
        <SideMenu />
        <main className="flex-1 bg-gray-50 ml-64 pt-20">{children}</main>
      </div>
    </CitizenProvider>
  )
}