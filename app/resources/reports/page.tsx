'use client'

import { FileText } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { useState } from 'react'
import Image from 'next/image'

const reports = [
  {
    title: 'U20 Mayoral Summit Report',
    subtitle: 'Ahmedabad 7-8, 2023',
    pdfUrl: '/assets/reports/Mayoral Summit Report.pdf',
    previewImage: '/assets/reports/Mayoral Summit Report.png',
    description: 'Comprehensive report from the U20 Mayoral Summit held in Ahmedabad, discussing urban development and sustainability initiatives.'
  },
  {
    title: 'Vizag Prajamukhi Urban Living Lab',
    subtitle: 'CHAPTER Report',
    pdfUrl: '/assets/reports/Vizag_Prajamukhi_Urban_Living_Lab.pdf',
    previewImage: '/assets/reports/Vizag_Prajamukhi_Urban_Living_Lab.png',
    description: 'Detailed report on the Vizag Prajamukhi Urban Living Lab initiative, its objectives, and achievements.'
  }
]

export default function ReportsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="relative pt-20">
        <PageHeader
          title="Reports & Publications"
          subtitle="Access our latest reports and publications"
          icon={FileText}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {reports.map((report, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300"
              >
                {/* Preview Image */}
                <div className="relative h-[400px] bg-gray-100">
                  <Image
                    src={report.previewImage}
                    alt={`Preview of ${report.title}`}
                    fill
                    className="object-contain"
                  />
                </div>

                {/* Report Info */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {report.title}
                  </h3>
                  <p className="text-sm font-medium text-blue-600 mb-3">
                    {report.subtitle}
                  </p>
                  <p className="text-gray-600 mb-6">
                    {report.description}
                  </p>
                  
                  {/* Download Button */}
                  <div className="flex justify-between items-center">
                    <a
                      href={report.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      Download PDF
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
