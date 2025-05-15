'use client'

import React, { useState, useEffect } from 'react'

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  
  const toggleCursor = () => {
    setEnabled(!enabled)
    
    if (!enabled) {
      document.body.classList.add('custom-cursor')
    } else {
      document.body.classList.remove('custom-cursor')
    }
  }

  useEffect(() => {
    return () => {
      document.body.classList.remove('custom-cursor')
    }
  }, [])

  return (
    <button 
      onClick={toggleCursor}
      className="cursor-toggle-btn flex items-center"
      aria-label={enabled ? "Disable custom cursor" : "Enable custom cursor"}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"></path>
      </svg>
    </button>
  )
} 