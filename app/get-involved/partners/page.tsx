'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/common/PageHeader'
import { Search } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { partners, categories, Partner, PartnerCategory } from '@/data/partners'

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

export default function PartnersPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<PartnerCategory | null>(null)

  // Filter partners based on search and category
  const filteredPartners = partners.filter(partner => {
    const matchesSearch = 
      partner.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      partner.description.toLowerCase().includes(searchQuery.toLowerCase())
    
    if (selectedCategory) {
      return matchesSearch && partner.category === selectedCategory
    }
    return matchesSearch
  })

  // Group partners by category
  const groupedPartners = filteredPartners.reduce((acc, partner) => {
    if (!acc[partner.category]) {
      acc[partner.category] = []
    }
    acc[partner.category].push(partner)
    return acc
  }, {} as Record<PartnerCategory, Partner[]>)

  const categoryEntries = Object.entries(categories) as [PartnerCategory, typeof categories[keyof typeof categories]][]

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
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                !selectedCategory
                  ? 'bg-blue-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              All
            </button>
            {categoryEntries.map(([key, category]) => (
              <button
                key={key}
                onClick={() => setSelectedCategory(key)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === key
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Partners List */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-8"
        >
          {Object.entries(groupedPartners).map(([category, partners]) => {
            const categoryInfo = categories[category as PartnerCategory]
            const Icon = categoryInfo.icon

            return (
              <motion.div key={category} variants={item} className="space-y-4">
                <div className="flex items-center space-x-2">
                  {Icon && (
                    <Icon className="w-6 h-6 text-blue-500" />
                  )}
                  <h2 className="text-2xl font-bold text-gray-900">
                    {categoryInfo.name}
                  </h2>
                </div>
                <p className="text-gray-600">{categoryInfo.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {partners.map((partner) => (
                    <motion.div
                      key={partner.id}
                      variants={item}
                      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                    >
                      <div className="p-6">
                        {partner.logo && (
                          <div className="mb-4 relative h-20">
                            <Image
                              src={partner.logo}
                              alt={partner.name}
                              fill
                              className="object-contain"
                            />
                          </div>
                        )}
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          {partner.name}
                        </h3>
                        <p className="text-gray-600 mb-4">{partner.description}</p>
                        {partner.details && (
                          <div className="space-y-1 text-sm text-gray-500">
                            {partner.details.map((detail, index) => (
                              <p key={index}>{detail}</p>
                            ))}
                          </div>
                        )}
                        {partner.website && (
                          <Link
                            href={partner.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block mt-4 text-blue-500 hover:text-blue-600"
                          >
                            Visit Website →
                          </Link>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )
          })}

          {Object.keys(groupedPartners).length === 0 && (
            <motion.div
              variants={item}
              className="text-center py-12 text-gray-500"
            >
              No partners found matching your search criteria
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
