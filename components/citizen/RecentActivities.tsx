'use client'

import { Search, Filter } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useCitizen } from '@/contexts/CitizenContext'
import { GrievanceTable } from './tables/GrievanceTable'
import { ServicesTable } from './tables/ServicesTable'
import { PaymentsTable } from './tables/PaymentsTable'

export function RecentActivities() {
  const { activeSection, setActiveSection } = useCitizen()

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Recent Activities</h2>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-lg">
            <Filter className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      <div className="flex border-b">
        {['Grievances', 'Services', 'Payments'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveSection(tab.toLowerCase() as 'grievances' | 'services' | 'payments')}
            className={cn(
              "px-6 py-3 text-sm font-medium",
              "border-b-2 -mb-px",
              activeSection === tab.toLowerCase()
                ? "border-blue-500 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-4">
        {activeSection === 'grievances' && <GrievanceTable />}
        {activeSection === 'services' && <ServicesTable />}
        {activeSection === 'payments' && <PaymentsTable />}
      </div>
    </div>
  )
} 