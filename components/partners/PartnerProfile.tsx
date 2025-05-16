'use client'

import { Building2, Users2, Landmark, GraduationCap, Heart, Globe, Mail, Phone, MapPin, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { PageHeader } from '@/components/common/PageHeader'

const categoryIcons = {
  'Business/Private Sector': Building2,
  'NGOs': Users2,
  'Government': Landmark,
  'Academic Institutions': GraduationCap,
  'Civil Society': Heart
}

export default function PartnerProfile({ partner }) {
  if (!partner) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Partner Not Found</h1>
          <Link href="/get-involved/partners" className="text-blue-600 hover:text-blue-700">
            Back to Partners
          </Link>
        </div>
      </div>
    )
  }

  const CategoryIcon = categoryIcons[partner.category]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative pt-20">
        <PageHeader
          title={partner.name}
          subtitle={`Partner No: ${partner.partnerNo}`}
          icon={CategoryIcon}
        />

        <div className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Link 
              href="/get-involved/partners"
              className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-8"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Partners
            </Link>

            {/* Rest of your component */}
            {/* ... */}
          </div>
        </div>
      </div>
    </div>
  )
} 