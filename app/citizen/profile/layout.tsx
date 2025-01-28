'use client'

import { useEffect } from 'react'
import { useCitizen } from '@/contexts/CitizenContext'

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { setActiveSection } = useCitizen()

  useEffect(() => {
    setActiveSection('profile')
  }, [setActiveSection])

  return children
} 