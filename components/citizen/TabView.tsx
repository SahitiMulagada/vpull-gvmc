'use client'

import { useCitizen } from '@/contexts/CitizenContext'
import type { CitizenSection } from '@/contexts/CitizenContext'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'

interface TabViewProps {
  children: React.ReactNode
}

export function TabView({ children }: TabViewProps) {
  const router = useRouter()
  const { activeSection, setActiveSection } = useCitizen()

  const tabs: { label: string; value: CitizenSection }[] = [
    { label: 'Grievances', value: 'grievances' },
    { label: 'Services', value: 'services' },
    { label: 'Payments', value: 'payments' },
  ]

  const handleTabClick = (section: CitizenSection) => {
    setActiveSection(section)
    router.push(`/citizen/${section}`)
  }

  return (
    <>
     <div className="w-full">
      {/* <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => handleTabClick(tab.value)}
              className={cn(
                'py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap',
                activeSection === tab.value
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              )}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div> */}
      <div className="mt-4">{children}</div>
    </div>
    
    </>
   
  )
}
