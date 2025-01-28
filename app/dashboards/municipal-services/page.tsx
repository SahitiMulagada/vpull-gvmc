'use client'

// import PageHeader from '../../../components/common/page-header'
import { PageHeader } from '@/components/common/PageHeader'
import { Building2 } from 'lucide-react'

export default function MunicipalServicesDashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 pt-20">
      <PageHeader
        title="Municipal Services Dashboard"
        icon={Building2}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Dashboards', href: '/dashboards' },
          { label: 'Municipal Services' }
        ]}
      />
      
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
          <div className="aspect-video w-full">
            <iframe 
              src="https://cdma.ap.gov.in/dashboard/municipal-services" 
              className="w-full h-full border-0 rounded-lg"
              title="Municipal Services Dashboard"
            />
          </div>

          <div className="mt-8 space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">About This Dashboard</h2>
              <p className="text-gray-600">
                The Municipal Services Dashboard provides real-time monitoring and analytics of various 
                municipal services across all ULBs. Track service delivery performance, citizen satisfaction, 
                and operational efficiency of municipal services.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Services Monitored</h2>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Water Supply Management</li>
                <li>Sanitation Services</li>
                <li>Building Permissions</li>
                <li>Trade Licenses</li>
                <li>Grievance Redressal</li>
                <li>Public Health Services</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Key Performance Indicators</h2>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Service delivery efficiency</li>
                <li>Response time analysis</li>
                <li>Citizen satisfaction metrics</li>
                <li>Service coverage statistics</li>
                <li>Resource utilization tracking</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
