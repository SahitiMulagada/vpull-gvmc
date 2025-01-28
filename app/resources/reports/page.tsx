'use client'

import { FileText, BarChart } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import Link from 'next/link'

const reports = [
  {
    title: "DPO Approval Pending Report",
    description: "Comprehensive report on pending DPO approvals and their current status",
    link: "/resources/reports/dpo-approval"
  },
  {
    title: "Asset Stage Wise Global Report",
    description: "Detailed analysis of assets across different stages globally",
    link: "/resources/reports/asset-stage"
  },
  {
    title: "Payment Pending Report",
    description: "Status report on pending payments and their processing stages",
    link: "/resources/reports/payment-pending"
  }
]

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      <PageHeader
        title="Reports & Statistics"
        icon={BarChart}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Resources', href: '/resources' },
          { label: 'Reports' }
        ]}
      />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-6">
          {reports.map((report, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-200">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <FileText className="text-blue-600" size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{report.title}</h3>
                      <p className="text-gray-600 mb-2">{report.description}</p>
                    </div>
                    <Link 
                      href={report.link}
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300"
                    >
                      <FileText size={16} />
                      View Report
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
