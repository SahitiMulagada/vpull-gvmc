'use client'

import { useState } from 'react'
import { QuickActionCards } from './QuickActionCards'
import { TabView } from './TabView'
import type { CitizenSection } from '@/contexts/CitizenContext'

interface CitizenPageLayoutProps {
  children: React.ReactNode
  defaultSection: CitizenSection
}

export function CitizenPageLayout({ children, defaultSection }: CitizenPageLayoutProps) {
  const [selectedCard, setSelectedCard] = useState<CitizenSection>(defaultSection)

  return (
    <div className="p-8">
      <div className="mb-8">
        <QuickActionCards selectedCard={selectedCard} onCardSelect={setSelectedCard} />
      </div>
      <TabView>{children}</TabView>
    </div>
  )
}
