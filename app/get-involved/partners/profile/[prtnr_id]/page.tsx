'use client'

import { PageHeader } from '@/components/common/PageHeader'
import { Building2, Users2, Landmark, GraduationCap, Heart, Globe, Mail, Phone, MapPin, ArrowLeft } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useParams } from 'next/navigation'

// Sample partner profiles - replace with actual data from your backend
const partnerProfiles = {
  'prtnr_001': {
    name: 'Tech Innovations Ltd',
    partnerNo: 'BPS001',
    category: 'Business/Private Sector',
    logo: '/logos/tech-innovations.png',
    description: 'Leading technology solutions provider specializing in smart city solutions and urban development technologies.',
    website: 'https://techinnovations.com',
    email: 'contact@techinnovations.com',
    phone: '+91 891 234 5678',
    address: 'Tech Hub, IT SEZ, Rushikonda, Visakhapatnam - 530045',
    projects: [
      'Smart Traffic Management System',
      'Urban Data Analytics Platform',
      'Citizen Engagement Portal'
    ],
    achievements: [
      'Best Smart City Solution Provider 2024',
      'ISO 9001:2015 Certified',
      'Successfully implemented solutions in 5 cities'
    ]
  },
  'prtnr_002': {
    name: 'DREAMSTEP Software Innovations Pvt. Ltd.',
    partnerNo: 'BPS002',
    category: 'Business/Private Sector',
    logo: '/logos/dreamstep.png',
    description: 'A data engineering company specializing in urban data analytics and smart city solutions.',
    website: 'https://dreamstep.com',
    email: 'contact@dreamstep.com',
    phone: '+91 891 234 5679',
    address: 'Dreamstep Tower, IT Park, Madhurawada, Visakhapatnam - 530048',
    projects: [
      'Urban Living Lab Data Platform',
      'City Analytics Dashboard',
      'Community Engagement Tools'
    ],
    achievements: [
      'Leading Data Engineering Company 2024',
      'ISO 27001 Certified',
      'Successfully delivered 20+ urban development projects'
    ]
  },
  'prtnr_005': {
    name: 'GVMC',
    partnerNo: 'GOV001',
    category: 'Government',
    logo: '/assets/logos/gvmc.png',
    description: 'Greater Visakhapatnam Municipal Corporation - The governing civic body of Visakhapatnam.',
    website: 'https://gvmc.gov.in',
    email: 'commissioner@gvmc.gov.in',
    phone: '+91 891 2746300',
    address: 'GVMC Building, Tenneti Park Road, Visakhapatnam - 530002',
    projects: [
      'Smart City Mission Implementation',
      'Urban Infrastructure Development',
      'Sustainable Development Goals'
    ],
    achievements: [
      'Best Municipal Corporation 2023',
      'Smart City Award 2024',
      'Excellence in Urban Governance'
    ]
  }
}

const categoryIcons = {
  'Business/Private Sector': Building2,
  'NGOs': Users2,
  'Government': Landmark,
  'Academic Institutions': GraduationCap,
  'Civil Society': Heart
}

export default function PartnerProfilePage() {
  const params = useParams()
  const prtnr_id = params.prtnr_id as string
  const partner = partnerProfiles[prtnr_id]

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

            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="p-8">
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Logo and Basic Info */}
                  <div className="lg:w-1/3">
                    <div className="bg-gray-100 rounded-xl p-6 text-center">
                      <div className="w-32 h-32 mx-auto bg-white rounded-lg flex items-center justify-center mb-4">
                        {/* Replace with actual logo */}
                        <span className="text-4xl font-bold text-gray-400">
                          {partner.name.charAt(0)}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {partner.category}
                      </h3>
                    </div>

                    {/* Contact Information */}
                    <div className="mt-6 space-y-4">
                      <a 
                        href={partner.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-gray-600 hover:text-blue-600"
                      >
                        <Globe className="w-5 h-5 mr-3" />
                        Website
                      </a>
                      <a 
                        href={`mailto:${partner.email}`}
                        className="flex items-center text-gray-600 hover:text-blue-600"
                      >
                        <Mail className="w-5 h-5 mr-3" />
                        {partner.email}
                      </a>
                      <a 
                        href={`tel:${partner.phone}`}
                        className="flex items-center text-gray-600 hover:text-blue-600"
                      >
                        <Phone className="w-5 h-5 mr-3" />
                        {partner.phone}
                      </a>
                      <div className="flex items-start text-gray-600">
                        <MapPin className="w-5 h-5 mr-3 mt-1 flex-shrink-0" />
                        <span>{partner.address}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description and Details */}
                  <div className="lg:w-2/3">
                    <div className="prose max-w-none">
                      <h2 className="text-2xl font-bold text-gray-900 mb-4">About</h2>
                      <p className="text-gray-600 mb-8">{partner.description}</p>

                      <h3 className="text-xl font-semibold text-gray-900 mb-4">Current Projects</h3>
                      <ul className="list-disc list-inside mb-8">
                        {partner.projects.map((project, index) => (
                          <li key={index} className="text-gray-600 mb-2">{project}</li>
                        ))}
                      </ul>

                      <h3 className="text-xl font-semibold text-gray-900 mb-4">Achievements</h3>
                      <ul className="list-disc list-inside">
                        {partner.achievements.map((achievement, index) => (
                          <li key={index} className="text-gray-600 mb-2">{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
