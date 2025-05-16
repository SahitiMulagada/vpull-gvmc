'use client'

import React, { createContext, useContext, useState } from 'react'

interface ThemeColors {
  topBar: string
  pageHeader: string
  pageContent: string
  tableHeader: string
  card: string
}

export type ThemeId = 'default' | 'nature' | 'ocean' | 'lighter' | 'tdp' | 'bjp' | 'janasena'

interface ThemeContextType {
  theme: ThemeId
  setTheme: (theme: ThemeId) => void
  colors: ThemeColors
}

const themes: Record<ThemeId, ThemeColors> = {
  default: {
    topBar: 'bg-amber-50',
    pageHeader: 'bg-yellow-300',
    pageContent: 'bg-[#fffbf5]',
    tableHeader: 'bg-amber-50',
    card: 'bg-amber-50'
  },
  lighter: {
    topBar: 'bg-gray-50',
    pageHeader: 'bg-white',
    pageContent: 'bg-[#fffbf5]',
    tableHeader: 'bg-amber-50',
    card: 'bg-amber-50'
  },
  nature: {
    topBar: 'bg-emerald-600',
    pageHeader: 'bg-emerald-500',
    pageContent: 'bg-[#fffbf5]',
    tableHeader: 'bg-emerald-50',
    card: 'bg-emerald-50'
  },
  ocean: {
    topBar: 'bg-blue-600',
    pageHeader: 'bg-blue-500',
    pageContent: 'bg-[#fffbf5]',
    tableHeader: 'bg-blue-50',
    card: 'bg-blue-50'
  },
  tdp: {
    topBar: 'bg-yellow-400',
    pageHeader: 'bg-yellow-300',
    pageContent: 'bg-[#fffbf5]',
    tableHeader: 'bg-amber-50',
    card: 'bg-amber-50'
  },
  bjp: {
    topBar: 'bg-orange-400',
    pageHeader: 'bg-orange-300',
    pageContent: 'bg-[#fffbf5]',
    tableHeader: 'bg-amber-50',
    card: 'bg-amber-50'
  },
  janasena: {
    topBar: 'bg-red-500',
    pageHeader: 'bg-red-400',
    pageContent: 'bg-[#fffbf5]',
    tableHeader: 'bg-amber-50',
    card: 'bg-amber-50'
  }
}

const defaultTheme: ThemeId = 'ocean'

const ThemeContext = createContext<ThemeContextType>({
  theme: defaultTheme,
  setTheme: () => {},
  colors: themes[defaultTheme]
})

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeId>(defaultTheme)

  return (
    <ThemeContext.Provider value={{ 
      theme, 
      setTheme,
      colors: themes[theme]
    }}>
      <div data-theme={theme}>
        {children}
      </div>
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
