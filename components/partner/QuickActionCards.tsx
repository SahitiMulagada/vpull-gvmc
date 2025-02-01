'use client'

import { useCallback } from 'react'
import { usePartner } from '@/contexts/PartnerContext'
import type { PartnerSection } from '@/contexts/PartnerContext'
import { Lightbulb, Megaphone, Users, Award } from 'lucide-react'
import { cn } from '@/lib/utils'

interface QuickActionCard {
  title: string
  description: string
  section: PartnerSection
  icon: any
  gradient: string
  hoverGradient: string
  iconBg: string
}

const quickActions: QuickActionCard[] = [
  {
    title: 'Submit an Idea',
    description: 'Share your ideas for improving the city',
    section: 'ideaspace',
    icon: Lightbulb,
    gradient: 'from-purple-50 to-pink-50',
    hoverGradient: 'from-purple-100 to-pink-100',
    iconBg: 'bg-purple-500'
  },
  {
    title: 'Join a Campaign',
    description: 'Participate in ongoing campaigns',
    section: 'campaigns',
    icon: Megaphone,
    gradient: 'from-blue-50 to-cyan-50',
    hoverGradient: 'from-blue-100 to-cyan-100',
    iconBg: 'bg-blue-500'
  },
  {
    title: 'Volunteer',
    description: 'Sign up for volunteer activities',
    section: 'volunteer',
    icon: Users,
    gradient: 'from-green-50 to-emerald-50',
    hoverGradient: 'from-green-100 to-emerald-100',
    iconBg: 'bg-green-500'
  },
  {
    title: 'My Contributions',
    description: 'View your ideas, campaigns & activities',
    section: 'contributions',
    icon: Award,
    gradient: 'from-amber-50 to-yellow-50',
    hoverGradient: 'from-amber-100 to-yellow-100',
    iconBg: 'bg-amber-500'
  }
]

export function QuickActionCards() {
  const { activeSection, setActiveSection } = usePartner()

  const handleClick = useCallback((section: PartnerSection) => {
    console.log('QuickActionCards: Switching from', activeSection, 'to', section)
    setActiveSection(section)
  }, [setActiveSection]) // Remove activeSection from deps

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-10">
      {quickActions.map((action) => {
        const Icon = action.icon
        const isActive = activeSection === action.section

        return (
          <button
            key={action.section}
            onClick={() => handleClick(action.section)}
            className={cn(
              "w-full p-6 rounded-xl transition-all duration-300 transform",
              "bg-gradient-to-br shadow-sm",
              isActive 
                ? cn(action.hoverGradient, "scale-105 shadow-lg")
                : cn(action.gradient, "hover:scale-105 hover:shadow-md"),
            )}
          >
            <div className="flex flex-col items-start space-y-4">
              <div className={cn(
                "p-3 rounded-lg text-white",
                action.iconBg,
                "transform transition-transform duration-300",
                isActive ? "scale-110" : "group-hover:scale-110"
              )}>
                <Icon className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className={cn(
                  "text-lg font-semibold transition-colors duration-300",
                  isActive ? "text-gray-900" : "text-gray-800"
                )}>
                  {action.title}
                </h3>
                <p className={cn(
                  "text-sm transition-colors duration-300",
                  isActive ? "text-gray-700" : "text-gray-600"
                )}>
                  {action.description}
                </p>
              </div>
            </div>
          </button>
        )
      })}
    </div>
  )
}