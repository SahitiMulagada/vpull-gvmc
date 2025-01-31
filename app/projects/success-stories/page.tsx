'use client'

import { MapPin, Library } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import Image from 'next/image'

const successStories = [
  {
    title: 'Analysis of Flood-Prone Areas in Visakhapatnam',
    Icon: MapPin,
    image: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?q=80&w=1800',
    description: 'Comprehensive study of flood-prone zones in Visakhapatnam, identifying critical areas and developing mitigation strategies. This analysis has helped GVMC in better urban planning and disaster preparedness.',
    highlights: [
      'Mapped high-risk flood zones across the city',
      'Analyzed drainage patterns and infrastructure',
      'Developed recommendations for flood mitigation',
      'Supported GVMC in infrastructure planning'
    ],
    impact: 'The study has led to improved urban planning decisions and better preparedness for monsoon seasons, potentially benefiting over 2 million residents.',
    year: '2023',
    imageOnLeft: false
  },
  {
    title: 'Urban Heat Wave Study in Vizag',
    Icon: MapPin,
    image: 'https://images.unsplash.com/photo-1621799754526-a0d52c49fad5?q=80&w=1800',
    description: "In-depth analysis of urban heat islands and their impact on Visakhapatnam residents. The study focuses on temperature variations across different urban zones and their correlation with urban development patterns.",
    highlights: [
      'Identified urban heat island hotspots',
      'Analyzed temperature patterns across seasons',
      'Studied impact on vulnerable populations',
      'Proposed green infrastructure solutions'
    ],
    impact: 'Findings have influenced urban greening initiatives and building guidelines, helping create a more climate-resilient city.',
    year: '2024',
    imageOnLeft: true
  }
]

export default function SuccessStoriesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="relative pt-20">
        <PageHeader
          title="Success Stories"
          subtitle="Showcasing VPULL's Impact on Urban Development"
          icon={Library}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="space-y-16">
            {successStories.map((story, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 ${story.imageOnLeft ? '' : 'lg:flex-row-reverse'}`}>
                  {/* Image Section */}
                  <div className={`relative h-[400px] lg:h-full bg-gray-100 ${story.imageOnLeft ? '' : 'lg:order-2'}`}>
                    <Image
                      src={story.image}
                      alt={story.title}
                      fill
                      className="object-cover"
                      unoptimized={true}
                    />
                    <div className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                      {story.year}
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className={`p-8 ${story.imageOnLeft ? '' : 'lg:order-1'}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <story.Icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        {story.title}
                      </h3>
                    </div>

                    <p className="text-gray-600 mb-6">
                      {story.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">
                        Key Highlights
                      </h4>
                      <ul className="space-y-2">
                        {story.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-600"></span>
                            <span className="text-gray-600">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">
                        Impact
                      </h4>
                      <p className="text-gray-600">
                        {story.impact}
                      </p>
                    </div>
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
