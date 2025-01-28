'use client'

// import PageHeader from '../../../components/common/page-header'
import { PageHeader } from '@/components/common/PageHeader'
import { Home } from 'lucide-react'

export default function PropertyTaxDashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 pt-20">
      <PageHeader
        title="Property Tax Dashboard"
        icon={Home}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Dashboards', href: '/dashboards' },
          { label: 'Property Tax' }
        ]}
      />
      
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
          <div className="aspect-video w-full">
            <iframe 
              src="https://cdma.ap.gov.in/dashboard/property-tax" 
              className="w-full h-full border-0 rounded-lg"
              title="Property Tax Dashboard"
            />
          </div>

          <div className="mt-8 space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">About This Dashboard</h2>
              <p className="text-gray-600">
                The Property Tax Dashboard provides comprehensive analytics and insights into property tax 
                collection across all Urban Local Bodies in Andhra Pradesh. Monitor collection efficiency, 
                track defaulters, and analyze trends in real-time.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Key Metrics</h2>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Total tax collection vs. target</li>
                <li>ULB-wise collection statistics</li>
                <li>Collection efficiency trends</li>
                <li>Defaulter analysis</li>
                <li>Ward-wise collection reports</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
