import Link from 'next/link'
import { 
  FileText, 
  Building2, 
  CreditCard, 
  User, 
  LogOut
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useCitizen } from '@/contexts/CitizenContext'
import type { CitizenSection } from '@/contexts/CitizenContext'

const sidebarItems = [
  { icon: FileText, label: 'Grievances', href: '/citizen/grievances', section: 'grievances' as CitizenSection },
  { icon: Building2, label: 'Online Services', href: '/citizen/services', section: 'services' as CitizenSection },
  { icon: CreditCard, label: 'Online Payments', href: '/citizen/payments', section: 'payments' as CitizenSection },
  { icon: User, label: 'Profile', href: '/citizen/profile', section: 'profile' as CitizenSection },
]

interface UserInfo {
  firstName: string;
  lastName: string;
}

export function SideMenu() {
  // This would come from your auth context in a real app
  const userInfo = {
    firstName: 'John',
    lastName: 'Doe'
  }
  const { activeSection, setActiveSection } = useCitizen()

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-white shadow-lg pt-20 flex flex-col">
      <div className="px-4 pt-8 pb-6">
        <div className="flex flex-col items-center mb-6 border-b border-gray-200 pb-6">
          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-3">
            <User className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800">
            {userInfo.firstName} {userInfo.lastName}
          </h3>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-2">
        {sidebarItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "group flex items-center w-full px-4 py-3 text-sm font-medium rounded-md",
              "transition-colors duration-200 whitespace-nowrap overflow-hidden text-ellipsis",
              activeSection === item.section && "bg-blue-50 text-blue-600",
              activeSection !== item.section && "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            )}
            onClick={() => setActiveSection(item.section)}
          >
            <item.icon className={cn(
              "flex-shrink-0 w-5 h-5 mr-3",
              activeSection === item.section
                ? "text-blue-600" 
                : "text-gray-400 group-hover:text-gray-500"
            )} />
            {item.label}
          </Link>
        ))}

        <button 
          className={cn(
            "flex items-center w-full px-4 py-3 mt-4 text-sm font-medium text-gray-600",
            "rounded-md hover:bg-red-50 hover:text-red-600 transition-colors duration-200",
            "group whitespace-nowrap overflow-hidden text-ellipsis"
          )}
          onClick={() => {/* Add logout logic */}}
        >
          <LogOut className="flex-shrink-0 w-5 h-5 mr-3 text-gray-400 group-hover:text-red-500" />
          Logout
        </button>
      </nav>

      <div className="h-8" />
    </div>
  )
} 