'use client'

import { useLayoutEffect } from 'react'
import { cn } from '@/lib/utils'

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  useLayoutEffect(() => {
    const updateHeaderHeight = () => {
      const header = document.querySelector('header')
      if (header) {
        document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`)
      }
    }

    updateHeaderHeight()
    window.addEventListener('resize', updateHeaderHeight)

    const observer = new MutationObserver(updateHeaderHeight)
    const header = document.querySelector('header')
    
    if (header) {
      observer.observe(header, {
        subtree: true,
        childList: true,
        attributes: true
      })
    }

    return () => {
      window.removeEventListener('resize', updateHeaderHeight)
      observer.disconnect()
    }
  }, [])

  return (
    <div className={cn(
      "min-h-screen",
      "flex flex-col",
      "overflow-x-hidden"
    )}>
      <main 
        style={{ paddingTop: 'calc(var(--header-height) - 1px)' }}
        className={cn(
          "flex-grow flex flex-col",
          "transform-none"
        )}
      >
        {children}
      </main>
    </div>
  )
} 