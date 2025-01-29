'use client'

import { PageHeader } from '@/components/common/PageHeader'
import { Users, Building2, Users2, Landmark, GraduationCap, Heart } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
}

// Sample data - replace with actual data from your backend
const partners = {
  'Business/Private Sector': [
    { 
      prtnr_id: 'prtnr_001',
      partnerNo: 'BPS001',
      name: 'Tech Innovations Ltd', 
      description: 'Leading technology solutions provider', 
      logo: '/logos/tech-innovations.png',
      enabled: true
    },
    { 
      prtnr_id: 'prtnr_002',
      partnerNo: 'BPS002',
      name: 'DREAMSTEP Software Innovations Pvt. Ltd.', 
      description: 'A data engineering company', 
      logo: '/logos/green-build.png',
      enabled: true
    },
  ],
  'NGOs': [
    { 
      prtnr_id: 'prtnr_003',
      partnerNo: 'NGO001',
      name: 'Urban Development Forum', 
      description: 'Promoting sustainable urban growth', 
      logo: '/logos/udf.png',
      enabled: false
    },
    { 
      prtnr_id: 'prtnr_004',
      partnerNo: 'NGO002',
      name: 'Green City Initiative', 
      description: 'Environmental conservation group', 
      logo: '/logos/gci.png',
      enabled: false
    },
  ],
  'Government': [
    { 
      prtnr_id: 'prtnr_005',
      partnerNo: 'GOV001',
      name: 'GVMC', 
      description: 'Greater Visakhapatnam Municipal Corporation', 
      logo: '/assets/logos/gvmc.png',
      enabled: true
    }
  ],
  'Academic Institutions': [
    { 
      prtnr_id: 'prtnr_006',
      partnerNo: 'ACA001',
      name: 'Andhra University', 
      description: 'Research and education partner', 
      logo: '/logos/au.png',
      enabled: false
    },
    { 
      prtnr_id: 'prtnr_007',
      partnerNo: 'ACA002',
      name: 'GITAM University', 
      description: 'Technical education partner', 
      logo: '/logos/gitam.png',
      enabled: false
    },
  ],
  'Civil Society': [
    { 
      prtnr_id: 'prtnr_008',
      partnerNo: 'CS001',
      name: 'Citizens Forum', 
      description: 'Community engagement group', 
      logo: '/logos/cf.png',
      enabled: false
    },
    { 
      prtnr_id: 'prtnr_009',
      partnerNo: 'CS002',
      name: 'Vizag First', 
      description: 'City development advocacy group', 
      logo: '/logos/vf.png',
      enabled: false
    },
  ]
}

const categoryIcons = {
  'Business/Private Sector': Building2,
  'NGOs': Users2,
  'Government': Landmark,
  'Academic Institutions': GraduationCap,
  'Civil Society': Heart
}

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative pt-20">
        <PageHeader
          title="Our Partners"
          subtitle="Meet the organizations working together to transform Visakhapatnam"
          icon={Users}
        />

        <div className="py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="space-y-16"
            >
              {Object.entries(partners).map(([category, categoryPartners]) => {
                const Icon = categoryIcons[category]
                return (
                  <motion.div key={category} variants={item}>
                    <div className="flex items-center gap-3 mb-6">
                      <Icon className="w-6 h-6 text-blue-600" />
                      <h2 className="text-2xl font-bold text-gray-900">{category}</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {categoryPartners.map((partner, index) => (
                        <motion.div
                          key={index}
                          variants={item}
                          className={`bg-white rounded-xl shadow-sm transition-shadow duration-200 ${
                            partner.enabled ? 'hover:shadow-md cursor-pointer' : 'opacity-50'
                          }`}
                        >
                          {partner.enabled ? (
                            <Link href={`/get-involved/partners/profile/${partner.prtnr_id}`}>
                              <div className="p-6">
                                <div className="flex items-center gap-4">
                                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                                    {/* Replace with actual logo */}
                                    <span className="text-xl font-bold text-gray-400">
                                      {partner.name.charAt(0)}
                                    </span>
                                  </div>
                                  <div>
                                    <h3 className="text-lg font-semibold text-gray-900">
                                      {partner.name}
                                    </h3>
                                    <p className="text-sm text-gray-500">
                                      {partner.partnerNo}
                                    </p>
                                    <p className="text-sm text-gray-600">
                                      {partner.description}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </Link>
                          ) : (
                            <div className="p-6">
                              <div className="flex items-center gap-4">
                                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                                  <span className="text-xl font-bold text-gray-400">
                                    {partner.name.charAt(0)}
                                  </span>
                                </div>
                                <div>
                                  <h3 className="text-lg font-semibold text-gray-900">
                                    {partner.name}
                                  </h3>
                                  <p className="text-sm text-gray-500">
                                    {partner.partnerNo}
                                  </p>
                                  <p className="text-sm text-gray-600">
                                    {partner.description}
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-16 text-center"
            >
              <p className="text-gray-600">
                Want to become a partner?{' '}
                <a
                  href="/get-involved/why-join"
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Learn more about joining VPULL
                </a>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
