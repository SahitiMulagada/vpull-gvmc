'use client'

import { useState, useEffect } from 'react'
// import PageHeader from '../../../components/common/page-header'
import { PageHeader } from '@/components/common/PageHeader'
import { GraduationCap, FileText, Download, BookOpen, Files, Presentation, MoreHorizontal } from 'lucide-react'
import { getTrainingMaterials, TrainingMaterial } from '../../../services/training-materials'

export default function TrainingMaterialsPage() {
  const [activeTab, setActiveTab] = useState('presentations')
  const [materials, setMaterials] = useState<Awaited<ReturnType<typeof getTrainingMaterials>> | null>(null)

  // Fetch materials on component mount
  useEffect(() => {
    getTrainingMaterials().then(setMaterials)
  }, [])

  const tabs = [
    { id: 'presentations', label: 'Presentations', icon: Presentation },
    { id: 'manuals', label: 'Manuals', icon: BookOpen },
    { id: 'guidelines', label: 'Guidelines', icon: Files },
    { id: 'others', label: 'Others', icon: MoreHorizontal },
  ]

  const renderMaterialList = (items: TrainingMaterial[] = []) => (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div 
          key={index}
          className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-100 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center space-x-4">
            <FileText className="w-5 h-5 text-blue-500" />
            <div>
              <h3 className="text-lg font-medium text-gray-900">
                {item.title}
              </h3>
              <div className="flex items-center space-x-4 mt-1">
                <span className="text-sm text-gray-500">
                  {item.date}
                </span>
                {item.size && (
                  <span className="text-sm text-gray-500">
                    {item.size}
                  </span>
                )}
              </div>
            </div>
          </div>
          
          <a
            href={item.downloadUrl}
            className="flex items-center px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            <Download className="w-4 h-4 mr-2" />
            Download
          </a>
        </div>
      ))}
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 pt-20">
      <PageHeader
        title="Training Manuals & Presentations"
        icon={GraduationCap}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Resources', href: '/resources' },
          { label: 'Training Materials' }
        ]}
      />
      
      <div className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors
                  ${activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                  }`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Content */}
        <div className="bg-gray-50 rounded-xl p-6">
          {materials && (
            <>
              {activeTab === 'presentations' && renderMaterialList(materials.presentations)}
              {activeTab === 'manuals' && renderMaterialList(materials.manuals)}
              {activeTab === 'guidelines' && renderMaterialList(materials.guidelines)}
              {activeTab === 'others' && renderMaterialList(materials.others)}
            </>
          )}
          
          {!materials && (
            <div className="text-center py-8 text-gray-500">
              Loading materials...
            </div>
          )}
        </div>

        {/* Help Box */}
        <div className="mt-8 bg-blue-50 rounded-xl p-6 border border-blue-100">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            Need Help?
          </h3>
          <p className="text-blue-700">
            If you need assistance or have questions about any of the materials, please contact the Training Division at training@cdma.ap.gov.in
          </p>
        </div>
      </div>
    </div>
  )
}
