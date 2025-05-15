'use client'

import { Building2 } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import Image from 'next/image'
import { useTheme } from '@/contexts/ThemeContext'

export default function AboutUsPage() {
  const { colors } = useTheme()
  
  return (
    <div className="min-h-screen">
      <main className="relative overflow-hidden pt-28" >


        <PageHeader
          title="About Us"
          icon={Building2}
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'About', href: '/about' },
            { label: 'About Us' }
          ]}
        />

        <div className={colors.pageContent}>
          <div className="container mx-auto px-4 py-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Content Section */}
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
                  <p className="text-gray-600">
                    The Director of Municipal Administration is committed to strengthening local governance 
                    and improving the quality of life in urban areas through effective administration, 
                    sustainable development, and citizen-centric services.
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h2>
                  <p className="text-gray-600">
                    To transform urban local bodies into efficient, transparent, and responsive institutions 
                    that deliver high-quality municipal services and promote inclusive urban development 
                    across Andhra Pradesh.
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Key Responsibilities</h2>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>Supervision and control of Municipal Administration</li>
                    <li>Implementation of urban development schemes</li>
                    <li>Technical guidance to Urban Local Bodies</li>
                    <li>Capacity building of municipal staff</li>
                    <li>Monitoring municipal services and infrastructure</li>
                    <li>Promoting e-governance initiatives</li>
                  </ul>
                </div>
              </div>

              {/* Image Section */}
              <div className="space-y-6">
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="relative h-64 w-full mb-6">
                    <Image
                      src="/images/cdma-building.jpg"
                      alt="CDMA Office Building"
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    Office of the Commissioner & Director
                  </h3>
                  <p className="text-gray-600">
                    The CDMA office serves as the headquarters for municipal administration in Andhra Pradesh, 
                    coordinating with all urban local bodies to ensure effective governance and service delivery.
                  </p>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Quick Facts</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <div className="text-3xl font-bold text-blue-600">123</div>
                      <div className="text-sm text-gray-600">Urban Local Bodies</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <div className="text-3xl font-bold text-green-600">17M+</div>
                      <div className="text-sm text-gray-600">Urban Population</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <div className="text-3xl font-bold text-purple-600">50K+</div>
                      <div className="text-sm text-gray-600">Municipal Staff</div>
                    </div>
                    <div className="text-center p-4 bg-orange-50 rounded-lg">
                      <div className="text-3xl font-bold text-orange-600">1000+</div>
                      <div className="text-sm text-gray-600">Projects</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
