'use client'

import { PageHeader } from '@/components/common/PageHeader'
import { useTheme } from '@/contexts/ThemeContext'
import { FileText } from 'lucide-react'

export default function GovernmentOrdersPage() {
  const { colors } = useTheme()
  
  const governmentOrders = [
    {
      number: "MS No. 123",
      date: "2024-01-05",
      subject: "Implementation of New Waste Management Guidelines",
      department: "MA & UD",
      downloadLink: "#"
    },
    {
      number: "GO RT No. 456",
      date: "2023-12-28",
      subject: "Property Tax Assessment Procedures",
      department: "MA & UD",
      downloadLink: "#"
    },
    // Add more GOs as needed
  ]

  return (
    <div className="min-h-screen pt-24">
      <PageHeader
        title="Government Orders"
        icon={FileText}
        subtitle="Latest Government Orders"
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Resources', href: '/resources' },
          { label: "G.O's" }
        ]}
      />
      
      <div className={`${colors.pageContent} relative`}>
        {/* Background Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Top right circle */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-100 rounded-full opacity-20" />
          {/* Bottom left circle */}
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-blue-100 rounded-full opacity-20" />
          {/* Center decorative element */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-80 h-80 border-2 border-blue-100 rounded-full opacity-10" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 border-2 border-blue-100 rounded-full opacity-10" />
          </div>
          {/* Right side backdrop */}
          <div 
            className="absolute"
            style={{
              backgroundImage: 'url(/assets/backdrops/12.png)',
              backgroundSize: 'contain',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              width: '400px',
              height: '400px',
              right: '50px',
              top: '20%',
              opacity: 0.15
            }}
          />
        </div>

        <div className="container mx-auto px-4 py-8 relative z-10">
          <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      GO Number
                    </th>
                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Subject
                    </th>
                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Department
                    </th>
                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Download
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {governmentOrders.map((go, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {go.number}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {go.date}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {go.subject}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {go.department}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <a
                          href={go.downloadLink}
                          className="text-blue-600 hover:text-blue-900"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Download PDF
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
