'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Award,
  Lightbulb,
  Megaphone,
  Users,
  UsersRound,
  Building2,
  Database,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { usePartner, UserInfo } from '@/contexts/PartnerContext'
import service from '@/app/store/baseapiservice'
import { useRouter } from 'next/navigation'

interface NavItem {
  name: string
  section: string
  icon: any
  href: string
  isDirectory?: boolean
  iconColor: string
}

const navigation: NavItem[] = [
  { 
    name: 'My Contributions', 
    section: 'contributions', 
    icon: Award, 
    href: '/partners/contributions',
    iconColor: 'text-blue-500'
  },
  { 
    name: 'Ideaspace', 
    section: 'ideaspace', 
    icon: Lightbulb, 
    href: '/partners/ideaspace',
    iconColor: 'text-yellow-500'
  },
  { 
    name: 'Campaigns', 
    section: 'campaigns', 
    icon: Megaphone, 
    href: '/partners/campaigns',
    iconColor: 'text-purple-500'
  },
  { 
    name: 'Volunteer Options', 
    section: 'volunteer', 
    icon: Users, 
    href: '/partners/volunteer-options',
    iconColor: 'text-green-500'
  },
  { 
    name: 'Volunteer Directory', 
    section: 'directory1', 
    icon: UsersRound, 
    href: '/partners/volunteer-directory', 
    isDirectory: true,
    iconColor: 'text-cyan-500'
  },
  { 
    name: 'Partner Directory', 
    section: 'directory2', 
    icon: Building2, 
    href: '/partners/partner-directory', 
    isDirectory: true,
    iconColor: 'text-indigo-500'
  },
  { 
    name: 'Data Directory', 
    section: 'directory3', 
    icon: Database, 
    href: '/partners/data-directory', 
    isDirectory: true,
    iconColor: 'text-fuchsia-500'
  },
]

interface Props {
  className?: string
  onMinimize: (minimized: boolean) => void
  userInfo: UserInfo
}

export function PartnerSidebar({ className, onMinimize, userInfo }: Props) {
  const pathname = usePathname()
  const router = useRouter()
  const [isMinimized, setIsMinimized] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [isOpen, setIsOpen] = useState(true)
  const [userDetails, setUserDetails] = useState(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
      setIsOpen(window.innerWidth >= 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    try {
      const usrDtls = localStorage.getItem('userData');
      const gglUsrDtls = localStorage.getItem('gglUsrDtls');
      // console.log('Raw userData from localStorage:', gglUsrDtls);
      if (gglUsrDtls) {
        setUserDetails(JSON.parse(atob(gglUsrDtls)));
      }
    } catch (error) {
      console.error('Error parsing user details:', error);
    }
  }, []);

  const isActive = (item: NavItem) => {
    if (item.isDirectory) {
      return pathname === item.href
    }
    return pathname.startsWith(item.href)
  }

  const toggleSidebar = () => {
    const newMinimizedState = !isMinimized
    setIsMinimized(newMinimizedState)
    onMinimize(newMinimizedState)
  }

  const logout = async () => {
    try {
      await service.get('auth2/ss/logout')
      console.log('Logout API call successful')
    } catch (error) {
      console.error('Error calling logout API:', error)
    } finally {
      localStorage.removeItem('gglUsrDtls')
      localStorage.removeItem('UsrDtls')
      localStorage.removeItem('userData')
      localStorage.removeItem('x-access-token')
      
      router.push('/auth/login')
    }
  }

  if (!isOpen && isMobile) {
    return (
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 p-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
      >
        <ChevronRight className="w-6 h-6 text-gray-600" />
      </button>
    )
  }

  return (
    <div 
      className={cn(
        "fixed left-0 top-0 h-full bg-white shadow-lg flex flex-col transition-all duration-300 pt-64",
        isMinimized ? "w-20" : "w-64",
        isMobile ? "z-50" : "z-30",
        className
      )}
    >
      {/* Logo */}
      <div className={cn(
        "p-6 transition-all duration-300",
        isMinimized ? "p-4" : "p-6"
      )}>
        <Link 
          href="/partners/dashboard" 
          className={cn(
            "block text-center transition-all duration-300",
            isMinimized ? "text-xl" : "text-2xl"
          )}
        >
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-transparent bg-clip-text font-bold">
            {isMinimized ? "VP" : "V-PULL"}
          </div>
          {!isMinimized && (
            <div className="text-sm text-gray-500 mt-1">
              Urban Living Lab
            </div>
          )}
        </Link>
      </div>

      {/* Toggle Button */}
      <button
        onClick={toggleSidebar}
        className={cn(
          "absolute -right-3 top-8 p-1.5 bg-white rounded-full shadow-md hover:shadow-lg transition-all duration-300",
          "border border-gray-200"
        )}
      >
        {isMinimized ? (
          <ChevronRight className="w-4 h-4 text-gray-600" />
        ) : (
          <ChevronLeft className="w-4 h-4 text-gray-600" />
        )}
      </button>

      {/* Navigation */}
      <nav className="flex-1 px-4 pb-4 overflow-y-auto">
        <ul className="space-y-1">
          {navigation.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-md transition-all duration-300",
                  isActive(item)
                    ? "bg-gray-300 border-pink-500"
                    : "hover:bg-gray-300 border-pink-500"
                )}
              >
                <item.icon className={cn(
                  "h-5 w-5 transition-transform duration-300",
                  item.iconColor,
                  isActive(item) ? "scale-110" : "group-hover:scale-110"
                )} />
                {!isMinimized && (
                  <span className={cn(
                    "transition-colors duration-300",
                    isActive(item) ? "text-gray-900" : "text-gray-600"
                  )}>
                    {item.name}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* User Section */}
      <div className={cn(
        "p-4 border-t transition-all duration-300",
        isMinimized ? "items-center" : ""
      )}>

        {!isMinimized && (
          <div className="mt-2 space-y-1">
            <Link
              href="/partners/profile"
              className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 rounded-md hover:text-blue-700 hover:bg-gray-50"
            >
                       <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
            <span className="text-sm font-medium text-white">
              {userDetails && userDetails.user_name?.[0] || 'P'}
            </span>
          </div>
              Profile
            </Link>
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-2 text-sm font-medium text-gray-700 rounded-md hover:text-blue-700 hover:bg-gray-50"
            >
              <LogOut className="h-5 w-5" />
              Log out
            </button>
          </div>
        )}
      </div>
    </div>
  )
}