'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { usePartner } from '@/contexts/PartnerContext'
import { cn } from '@/lib/utils'
import {
  Home,
  Lightbulb,
  Megaphone,
  Users,
  Award,
  Settings,
  LogOut,
  User
} from 'lucide-react'
import type { PartnerSection } from '@/contexts/PartnerContext'

interface UserInfo {
  firstName: string
  lastName: string
}

interface NavItem {
  name: string
  section: PartnerSection
  icon: any
  href?: string
}

const navigation: NavItem[] = [
  { name: 'Profile', section: 'profile', icon: User, href: '/partners/profile' },
  { name: 'Ideaspace', section: 'ideaspace', icon: Lightbulb, href: '/partners/ideaspace' },
  { name: 'Campaigns', section: 'campaigns', icon: Megaphone, href: '/partners/campaigns' },
  { name: 'Volunteer', section: 'volunteer', icon: Users, href: '/partners/volunteer' },
  { name: 'My Contributions', section: 'contributions', icon: Award, href: '/partners/contributions' },
]

interface Props {
  userInfo: UserInfo
}

export function PartnerSidebar({ userInfo }: Props) {
  const router = useRouter()
  const pathname = usePathname()
  const { activeSection, setActiveSection } = usePartner()

  // Set active section based on URL path
  useEffect(() => {
    const section = pathname.split('/').pop()
    if (section && section !== 'dashboard') {
      setActiveSection(section as any)
    }
  }, [pathname, setActiveSection])

  const handleNavClick = (item: NavItem) => {
    if (item.href) {
      setActiveSection(item.section)
      router.push(item.href)
    }
  }

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg flex flex-col pt-20">
      {/* Logo */}
      <div className="p-6">
        <Link href="/partners/dashboard" className="text-2xl font-bold text-gray-900">
          VIPULL
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 pb-4">
        <div className="space-y-1">
          {navigation.map((item) => {
            const isActive = item.href === '/partners/profile'
              ? pathname === item.href
              : activeSection === item.section

            return (
              <button
                key={item.section}
                onClick={() => handleNavClick(item)}
                className={cn(
                  'group flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200',
                  isActive
                    ? 'bg-gray-100 text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                )}
              >
                <item.icon
                  className={cn(
                    'mr-3 h-5 w-5 flex-shrink-0 transition-colors duration-200',
                    isActive
                      ? 'text-gray-900'
                      : 'text-gray-400 group-hover:text-gray-500'
                  )}
                />
                {item.name}
              </button>
            )
          })}
        </div>
      </nav>

      {/* User Info */}
      <div className="px-4 py-4 border-t border-gray-200">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center">
              <span className="text-sm font-medium text-gray-600">
                {userInfo.firstName[0]}
                {userInfo.lastName[0]}
              </span>
            </div>
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-900">
              {userInfo.firstName} {userInfo.lastName}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="p-4 border-t mt-auto">
        <Link
          href="/partners/profile"
          className={cn(
            "flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors",
            '/partners/profile'
              ? "bg-blue-50 text-blue-700"
              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          )}
        >
          <User className="w-5 h-5 mr-3" />
          Profile
        </Link>
        <Link
          href="/auth/login"
          className="flex items-center px-4 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-50 hover:text-gray-900 mt-2"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Sign out
        </Link>
      </div>
    </div>
  )
}