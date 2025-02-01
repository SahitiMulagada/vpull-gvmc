'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LogOut, 
  User, 
  Lightbulb, 
  Users, 
  Award,
  LayoutDashboard 
} from 'lucide-react'
import { usePartner } from '../../contexts/PartnerContext'
import { cn } from '@/lib/utils'

interface MenuItem {
  name: string;
  href: string;
  icon: typeof User;
  section?: string;
}

const menuItems: MenuItem[] = [
  // {
  //   name: 'Dashboard',
  //   href: '/partners/dashboard',
  //   icon: LayoutDashboard,
  // },
  {
    name: 'Ideaspace',
    href: '/partners/ideaspace',
    icon: Lightbulb,
    section: 'ideaspace'
  },
  {
    name: 'Campaigns',
    href: '/partners/campaigns',
    icon: Users,
    section: 'campaigns'
  },
  {
    name: 'Volunteer Activities',
    href: '/partners/volunteer',
    icon: Users,
    section: 'volunteer'
  },
  {
    name: 'My Contributions',
    href: '/partners/dashboard',
    icon: Award,
    section: 'contributions'
  }
]

interface UserInfo {
  firstName: string;
  lastName: string;
}

export function PartnerSidebar({ userInfo }: { userInfo: UserInfo }) {
  const pathname = usePathname()
  const { activeSection, setActiveSection } = usePartner()

  const handleNavigation = (section?: string) => {
    if (section) {
      setActiveSection(section)
    }
  }

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg flex flex-col pt-20">
      {/* Logo */}
      <div className="p-6 pt-20">
        <Link href="/partners/dashboard" className="text-2xl font-bold text-gray-900">
          VIPULL
        </Link>
      </div>

      {/* User Info */}
      <div className="px-4 mb-6">
        <div className="flex flex-col items-center border-b border-gray-200 pb-6">
          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-3">
            <User className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800">
            {userInfo.firstName} {userInfo.lastName}
          </h3>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = item.section 
            ? activeSection === item.section
            : pathname === item.href

          const IconComponent = item.icon

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => handleNavigation(item.section)}
              className={cn(
                "flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors",
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <IconComponent className="w-5 h-5 mr-3" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t mt-auto">
        <Link
          href="/partners/profile"
          className={cn(
            "flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors",
            pathname === '/partners/profile'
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