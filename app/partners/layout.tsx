'use client'

import { PartnerProvider } from '@/contexts/PartnerContext'

export default function PartnerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <PartnerProvider>
      <div className="min-h-screen bg-gray-50">
        {children}
      </div>
    </PartnerProvider>
  )
}