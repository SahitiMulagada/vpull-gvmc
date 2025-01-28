'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

export type CitizenSection = 'grievances' | 'services' | 'payments' | 'profile'

interface CitizenContextType {
  activeSection: CitizenSection
  setActiveSection: (section: CitizenSection) => void
}

const CitizenContext = createContext<CitizenContextType | undefined>(undefined)

export function CitizenProvider({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSection] = useState<CitizenSection>('grievances')

  return (
    <CitizenContext.Provider value={{ activeSection, setActiveSection }}>
      {children}
    </CitizenContext.Provider>
  )
}

export function useCitizen() {
  const context = useContext(CitizenContext)
  if (context === undefined) {
    throw new Error('useCitizen must be used within a CitizenProvider')
  }
  return context
} 