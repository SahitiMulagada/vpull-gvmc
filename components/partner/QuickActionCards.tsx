'use client'

import { useRouter } from 'next/navigation'
import { usePartner } from '../../contexts/PartnerContext'
import { cn } from '@/lib/utils'
import { Lightbulb, Users, Award, Megaphone } from 'lucide-react'
import type { PartnerSection } from '@/contexts/PartnerContext'

interface QuickActionCard {
  title: string
  description: string
  icon: any
  section: PartnerSection
  colors: {
    bg: string
    border: string
    icon: string
    activeBg: string
    activeBorder: string
  }
}

const cards: QuickActionCard[] = [
  {
    title: 'Ideaspace',
    description: 'Share and explore innovative ideas for urban development',
    icon: Lightbulb,
    section: 'ideaspace',
    colors: {
      bg: 'bg-indigo-500/10',
      border: 'border-indigo-500/20',
      icon: 'text-indigo-600',
      activeBg: 'bg-indigo-500/20',
      activeBorder: 'border-indigo-500'
    }
  },
  {
    title: 'Campaigns',
    description: 'Participate in ongoing urban improvement campaigns',
    icon: Megaphone,
    section: 'campaigns',
    colors: {
      bg: 'bg-sky-500/10',
      border: 'border-sky-500/20',
      icon: 'text-sky-600',
      activeBg: 'bg-sky-500/20',
      activeBorder: 'border-sky-500'
    }
  },
  {
    title: 'Volunteer',
    description: 'Find volunteering opportunities in your community',
    icon: Users,
    section: 'volunteer',
    colors: {
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      icon: 'text-emerald-600',
      activeBg: 'bg-emerald-500/20',
      activeBorder: 'border-emerald-500'
    }
  },
  {
    title: 'My Contributions',
    description: 'Track your contributions and impact',
    icon: Award,
    section: 'contributions',
    colors: {
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/20',
      icon: 'text-rose-600',
      activeBg: 'bg-rose-500/20',
      activeBorder: 'border-rose-500'
    }
  }
]

export function QuickActionCards() {
  const router = useRouter()
  const { activeSection, setActiveSection } = usePartner()

  const handleCardClick = async (card: QuickActionCard) => {
    // Set active section first
    setActiveSection(card.section)
    // Then navigate
    await router.push(`/partners/${card.section}`)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card) => {
        const isActive = activeSection === card.section
        
        return (
          <button
            key={card.section}
            onClick={() => handleCardClick(card)}
            className={cn(
              'relative p-6 rounded-xl transition-all duration-300 transform',
              'border-2 shadow-lg hover:shadow-xl',
              'hover:-translate-y-1 active:translate-y-0',
              'overflow-hidden group',
              isActive
                ? cn(card.colors.activeBg, card.colors.activeBorder)
                : cn(
                    card.colors.bg,
                    card.colors.border,
                    'hover:border-opacity-100'
                  )
            )}
          >
            {/* Animated highlight effect */}
            <div 
              className={cn(
                'absolute inset-0 opacity-0 group-hover:opacity-100',
                'transition-opacity duration-300 pointer-events-none',
                'bg-gradient-to-br from-white/10 to-white/5'
              )}
            />

            {/* Content */}
            <div className="relative">
              <div className="flex items-center space-x-4 mb-4">
                <div
                  className={cn(
                    'p-3 rounded-lg transition-all duration-300',
                    'bg-white/90 group-hover:scale-110',
                    'shadow-sm group-hover:shadow'
                  )}
                >
                  <card.icon
                    className={cn(
                      'w-6 h-6',
                      card.colors.icon,
                      'transform transition-transform duration-300',
                      'group-hover:scale-110'
                    )}
                  />
                </div>
                <h3
                  className={cn(
                    'font-semibold text-lg transition-colors duration-300',
                    isActive
                      ? 'text-gray-900'
                      : 'text-gray-800 group-hover:text-gray-900'
                  )}
                >
                  {card.title}
                </h3>
              </div>
              <p
                className={cn(
                  'text-sm transition-colors duration-300',
                  isActive
                    ? 'text-gray-700'
                    : 'text-gray-600 group-hover:text-gray-700'
                )}
              >
                {card.description}
              </p>
            </div>
          </button>
        )
      })}
    </div>
  )
}