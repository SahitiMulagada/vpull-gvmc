'use client'

import { Newspaper } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { motion } from 'framer-motion'
import { useTheme } from '@/contexts/ThemeContext'

const pressReleases = [
  {
    title: 'CDMA Launches New Online Service Portal',
    date: '2024-01-15',
    category: 'Announcements',
    summary: 'The Commissioner & Director of Municipal Administration announces the launch of a new online service portal to enhance citizen services.',
    link: '#'
  },
  {
    title: 'Urban Local Bodies Achievement Report 2023',
    date: '2024-01-10',
    category: 'Reports',
    summary: 'Annual report highlighting the achievements and progress of Urban Local Bodies in Andhra Pradesh during 2023.',
    link: '#'
  },
  {
    title: 'Smart City Projects Progress Update',
    date: '2024-01-05',
    category: 'Updates',
    summary: 'Quarterly update on the progress of various Smart City projects being implemented across municipalities.',
    link: '#'
  },
  {
    title: 'Municipal Administration Department Receives Excellence Award',
    date: '2024-01-01',
    category: 'Awards',
    summary: 'The department has been recognized for its outstanding performance in urban governance and citizen service delivery.',
    link: '#'
  }
]

export default function PressReleasesPage() {
  const { colors } = useTheme()
  
  return (
    <div className="min-h-screen">
      <main className="relative overflow-hidden pt-28" >
        <PageHeader
          title="Press Releases"
          icon={Newspaper}
          subtitle="Latest news and announcements from CDMA"
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'Updates', href: '/updates' },
            { label: 'Press Releases' }
          ]}
        />
        
        <div className={colors.pageContent}>
          <div className="container mx-auto px-4 py-8">
            <div className="space-y-6">
              {pressReleases.map((release, index) => (
                <motion.div
                  key={release.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                        {release.category}
                      </span>
                      <time className="text-sm text-gray-500 ml-4">
                        {release.date}
                      </time>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {release.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {release.summary}
                  </p>
                  <a
                    href={release.link}
                    className="inline-flex items-center text-blue-600 hover:text-blue-700"
                  >
                    Read More
                    <svg
                      className="w-4 h-4 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </a>
                </motion.div>
              ))}
            </div>

            {/* Archive Section */}
            <div className="mt-12 bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Press Release Archive
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {['2023', '2022', '2021', '2020'].map((year) => (
                  <a
                    key={year}
                    href={`#${year}`}
                    className="block text-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <span className="text-lg font-semibold text-gray-900">
                      {year}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
