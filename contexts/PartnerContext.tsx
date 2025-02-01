'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

export type PartnerSection = 'profile' | 'ideaspace' | 'campaigns' | 'volunteer' | 'contributions' | 'volunteer-directory' | 'partner-directory' | 'data-directory'

interface PartnerContextType {
  activeSection: PartnerSection
  setActiveSection: (section: PartnerSection) => void
}

const defaultSection: PartnerSection = 'profile'

const PartnerContext = createContext<PartnerContextType>({
  activeSection: defaultSection,
  setActiveSection: () => {},
})

export function PartnerProvider({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSection] = useState<PartnerSection>(defaultSection)

  console.log('PartnerContext: Current section:', activeSection)

  return (
    <PartnerContext.Provider value={{ activeSection, setActiveSection }}>
      {children}
    </PartnerContext.Provider>
  )
}

export function usePartner() {
  const context = useContext(PartnerContext)
  if (!context) {
    throw new Error('usePartner must be used within a PartnerProvider')
  }
  return context
}