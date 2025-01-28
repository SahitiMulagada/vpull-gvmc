'use client'
// import PageHeader from '../../../components/common/page-header'
import { PageHeader } from '@/components/common/PageHeader'
import { Construction } from 'lucide-react'

export default function EWorksDashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 pt-20">
      <PageHeader
        title="eWorks Dashboard"
        icon={Construction}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Dashboards', href: '/dashboards' },
          { label: 'eWorks' }
        ]}
      />
      
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
          <div className="aspect-video w-full">
            <iframe 
              src="https://cdma.ap.gov.in/dashboard/eworks" 
              className="w-full h-full border-0 rounded-lg"
              title="eWorks Dashboard"
            />
          </div>

          <div className="mt-8 space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">About This Dashboard</h2>
              <p className="text-gray-600">
                The eWorks Dashboard provides comprehensive monitoring and management of all municipal works 
                and infrastructure projects. Track project progress, fund utilization, and contractor 
                performance in real-time.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Project Categories</h2>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Road Works</li>
                <li>Water Supply Projects</li>
                <li>Underground Drainage</li>
                <li>Building Construction</li>
                <li>Parks and Playgrounds</li>
                <li>Street Lighting</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Monitoring Parameters</h2>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Physical Progress</li>
                <li>Financial Progress</li>
                <li>Quality Control Reports</li>
                <li>Timeline Adherence</li>
                <li>Contractor Performance</li>
                <li>Fund Utilization</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
