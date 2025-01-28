'use client'

import React, { createContext, useContext, useState } from 'react'

type FontSize = 'small' | 'normal' | 'large'

type FontSizeContextType = {
  fontSize: FontSize
  setFontSize: (size: FontSize) => void
}

const FontSizeContext = createContext<FontSizeContextType | undefined>(undefined)

export function FontSizeProvider({ children }: { children: React.ReactNode }) {
  const [fontSize, setFontSize] = useState<FontSize>('normal')

  return (
    <FontSizeContext.Provider value={{ fontSize, setFontSize }}>
      <div className={`
        ${fontSize === 'small' ? 'text-sm' : ''} 
        ${fontSize === 'normal' ? 'text-base' : ''} 
        ${fontSize === 'large' ? 'text-lg' : ''}
      `}>
        {children}
      </div>
    </FontSizeContext.Provider>
  )
}

export function useFontSize() {
  const context = useContext(FontSizeContext)
  if (context === undefined) {
    throw new Error('useFontSize must be used within a FontSizeProvider')
  }
  return context
}
