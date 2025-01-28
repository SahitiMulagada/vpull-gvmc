'use client'

import { useTheme } from '../contexts/ThemeContext'

export function ThemeSelector() {
  const { currentTheme, setTheme, themes } = useTheme()

  return (
    <div className="flex items-center space-x-4">
      {themes.map((theme) => (
        <button
          key={theme.name}
          onClick={() => setTheme(theme)}
          className={`px-3 py-1 rounded-md text-sm transition-colors ${
            currentTheme.name === theme.name
              ? 'bg-gray-200 text-gray-800'
              : 'hover:bg-gray-100 text-gray-600'
          }`}
        >
          {theme.name}
        </button>
      ))}
    </div>
  )
}
