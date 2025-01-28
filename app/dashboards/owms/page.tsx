'use client'

// import PageHeader from '../../../components/common/page-header'
import { PageHeader } from '@/components/common/PageHeader'
import { Recycle } from 'lucide-react'

export default function OWMSDashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 pt-20">
      <PageHeader
        title="Online Waste Management System Dashboard"
        icon={Recycle}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Dashboards', href: '/dashboards' },
          { label: 'OWMS' }
        ]}
      />
      
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
          <div className="aspect-video w-full">
            <iframe 
              src="https://cdma.ap.gov.in/dashboard/owms" 
              className="w-full h-full border-0 rounded-lg"
              title="OWMS Dashboard"
            />
          </div>

          <div className="mt-8 space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">About This Dashboard</h2>
              <p className="text-gray-600">
                The Online Waste Management System (OWMS) Dashboard provides real-time monitoring and analytics 
                of waste management activities across all Urban Local Bodies. Track waste collection, processing, 
                and disposal activities efficiently.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Key Features</h2>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Real-time waste collection tracking</li>
                <li>Vehicle route optimization</li>
                <li>Waste segregation analytics</li>
                <li>Processing center monitoring</li>
                <li>Citizen feedback integration</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Performance Metrics</h2>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Daily collection efficiency</li>
                <li>Segregation rates</li>
                <li>Processing facility utilization</li>
                <li>Vehicle performance tracking</li>
                <li>Ward-wise collection statistics</li>
                <li>Citizen complaint resolution</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
