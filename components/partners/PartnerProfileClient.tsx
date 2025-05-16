'use client'

import { PageHeader } from '@/components/common/PageHeader'
import { Building2, Users2, Landmark, GraduationCap, Heart, Globe, Mail, Phone, MapPin, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

const categoryIcons = {
  'Business/Private Sector': Building2,
  'NGOs': Users2,
  'Government': Landmark,
  'Academic Institutions': GraduationCap,
  'Civil Society': Heart
}

export default function PartnerProfileClient({ partner }) {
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
      {/* All your existing JSX content */}
      <div className="relative pt-20">
        <PageHeader
          title={partner.name}
          subtitle={`Partner No: ${partner.partnerNo}`}
          icon={CategoryIcon}
        />
        {/* Rest of your component */}
      </div>
    </div>
  )
} 