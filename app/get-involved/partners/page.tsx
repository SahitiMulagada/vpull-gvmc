'use client'

import { useState, useEffect } from 'react'
import { PageHeader } from '@/components/common/PageHeader'
import { Search, Building2, Users, Landmark, Heart, GraduationCap, User, Building, Users2, School, Briefcase } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import service from '@/app/store/baseapiservice'

interface Partner {
  prtnr_id: number
  prtnr_ctgry_id: number
  prtnr_ctgry_nm: string
  prtnr_nm: string
  lgo_imge_tx: string | null
  wb_url_tx: string | null
  prtnr_ctgry_icn_tx: string | null
  prtnr_ctgry_dscn_tx: string | null
}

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

interface PartnerCardProps {
  partner: Partner
}

const PartnerCard = ({ partner }: PartnerCardProps) => {
  return (
    <div className="p-6 space-y-4">
      {partner.lgo_imge_tx && (
        <div className="relative h-20">
          <Image
            src={`/assets/logos/partners/${partner.lgo_imge_tx}`}
            alt={partner.prtnr_nm}
            fill
            className="object-contain"
          />
        </div>
      )}
      <div>
        <h3 className="text-lg font-semibold text-gray-900">{partner.prtnr_nm}</h3>
      </div>
    </div>
  )
}

export default function PartnersPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [partners, setPartners] = useState<Partner[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        const response = await service.get('vpull/partnr-list')
        if (response.status === 200) {
          setPartners(response.data)
        } else {
          setError('Failed to fetch partners')
        }
      } catch (err) {
        setError('Failed to fetch partners')
      } finally {
        setLoading(false)
      }
    }

    fetchPartners()
  }, [])

  // Filter partners based on search and category
  const filteredPartners = partners.filter(partner => {
    const matchesSearch = partner.prtnr_nm.toLowerCase().includes(searchQuery.toLowerCase())
    if (selectedCategory) {
      return matchesSearch && partner.prtnr_ctgry_nm === selectedCategory
    }
    return matchesSearch
  })

  // Group partners by category
  const groupedPartners = filteredPartners.reduce((acc, partner) => {
    if (!acc[partner.prtnr_ctgry_nm]) {
      acc[partner.prtnr_ctgry_nm] = []
    }
    acc[partner.prtnr_ctgry_nm].push(partner)
    return acc
  }, {} as Record<string, Partner[]>)

  const categories = Array.from(new Set(partners.map(p => p.prtnr_ctgry_nm)))

  return (
    <div className="min-h-screen bg-gray-50">
      <PageHeader
        title="Our Partners"
        icon={Search}
        subtitle="Discover the organizations working together to create a better urban future"
      />

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search partners..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 pl-10 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                !selectedCategory
                  ? 'bg-blue-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-8">Loading partners...</div>
        ) : error ? (
          <div className="text-center py-8 text-red-500">{error}</div>
        ) : (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-12"
          >
            {Object.entries(groupedPartners).map(([category, categoryPartners]) => {
              const firstPartner = categoryPartners[0]
              return (
                <div key={category} className="space-y-6">
                  <div className="border-b pb-4">
                    <div className="flex items-center gap-2">
                      {firstPartner.prtnr_ctgry_icn_tx && (
                        <div className="text-blue-500">
                          {{
                            'Building2': <Building2 size={24} />,
                            'Users': <Users size={24} />,
                            'Landmark': <Landmark size={24} />,
                            'Heart': <Heart size={24} />,
                            'GraduationCap': <GraduationCap size={24} />,
                            'User': <User size={24} />,
                            'Building': <Building size={24} />,
                            'Users2': <Users2 size={24} />,
                            'School': <School size={24} />,
                            'Briefcase': <Briefcase size={24} />
                          }[firstPartner.prtnr_ctgry_icn_tx]}
                        </div>
                      )}
                      <h2 className="text-2xl font-bold text-gray-900">{category}</h2>
                    </div>
                    {firstPartner.prtnr_ctgry_dscn_tx && (
                      <p className="text-gray-600 mt-2">{firstPartner.prtnr_ctgry_dscn_tx}</p>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categoryPartners.map((partner) => (
                      <motion.div
                        key={partner.prtnr_id}
                        variants={item}
                        className="bg-white rounded-lg shadow-md overflow-hidden"
                      >
                        {partner.wb_url_tx ? (
                          <Link href={partner.wb_url_tx} target="_blank" rel="noopener noreferrer">
                            <PartnerCard partner={partner} />
                          </Link>
                        ) : (
                          <PartnerCard partner={partner} />
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
              )
            })}
          </motion.div>
        )}

        {!loading && !error && Object.keys(groupedPartners).length === 0 && (
          <motion.div
            variants={item}
            className="text-center py-12 text-gray-500"
          >
            No partners found matching your search criteria
          </motion.div>
        )}
      </div>
    </div>
  )
}
