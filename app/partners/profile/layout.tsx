'use client'

import { useEffect } from 'react'
import { usePartner } from '@/contexts/PartnerContext'

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { setActiveSection } = usePartner()

  useEffect(() => {
    setActiveSection('profile')
  }, [setActiveSection])

  return <>{children}</>
}