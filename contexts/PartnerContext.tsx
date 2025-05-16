'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

export type PartnerSection = 'profile' | 'ideaspace' | 'campaigns' | 'volunteer' | 'contributions' | 'volunteer-directory' | 'partner-directory' | 'data-directory' | 'grievances' | 'services' | 'payments'

export interface UserInfo {
  name: string;
  role: string;
  avatar?: string;
  // other user properties...
}

interface PartnerContextType {
  activeSection: PartnerSection
  setActiveSection: (section: PartnerSection) => void
  userInfo: UserInfo
}

const defaultSection: PartnerSection = 'profile'

const PartnerContext = createContext<PartnerContextType>({
  activeSection: defaultSection,
  setActiveSection: () => {},
  userInfo: {
    name: "",
    role: "",
    avatar: ""
  },
})

export function PartnerProvider({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSection] = useState<PartnerSection>(defaultSection)

  // Add mock or fetched user info
  const userInfo: UserInfo = {
    name: "John Partner",
    role: "Community Partner",
    avatar: "/assets/avatars/partner1.jpg"
  };

  console.log('PartnerContext: Current section:', activeSection)

  return (
    <PartnerContext.Provider value={{ activeSection, setActiveSection, userInfo }}>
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