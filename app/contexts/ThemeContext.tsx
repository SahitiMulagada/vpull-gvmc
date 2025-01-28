'use client'

import React, { createContext, useContext, useState } from 'react'

type Theme = {
  name: string
  headerBg: string
  pageBg: string
  cardBg: string
}

const themes: Theme[] = [
  {
    name: 'Default',
    headerBg: 'bg-white',
    pageBg: 'bg-[rgb(253,245,230,0.5)]',
    cardBg: 'bg-white'
  },
  {
    name: 'Dark',
    headerBg: 'bg-gray-800',
    pageBg: 'bg-gray-900',
    cardBg: 'bg-gray-800'
  },
  {
    name: 'Blue',
    headerBg: 'bg-blue-600',
    pageBg: 'bg-blue-50',
    cardBg: 'bg-white'
  },
  {
    name: 'Green',
    headerBg: 'bg-emerald-600',
    pageBg: 'bg-emerald-50',
    cardBg: 'bg-white'
  }
]

type ThemeContextType = {
  currentTheme: Theme
  setTheme: (theme: Theme) => void
  themes: Theme[]
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState<Theme>(themes[0])

  return (
    <ThemeContext.Provider value={{ currentTheme, setTheme: setCurrentTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
