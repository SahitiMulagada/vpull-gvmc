'use client'

import { Mail } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import Image from 'next/image'

const implementingOrganizations = [
  {
    title: 'The Energy and Resources Institute (TERI)',
    details: [
      'Transport and Urban Governance Division',
      'Sustainable Habitat Programme',
      'Darbari Seth Block, IHC Complex, Lodhi Road New Delhi – 110003, India',
      'Tel.: +91-11-2468 2100, Fax: +91-11-2468 2144 or 2145',
      'Web: https://www.teriin.org/cities'
    ],
    logo: '/assets/logos/main_teri_logo.png'
  },
  
]

const auction_with = [
  {
    title: 'United Nations University - Institute for Environment and Human Security (UNU-EHS)',
    details: [
      'UN Campus, Platz der Vereinten Nationen 1, 53111, Bonn, Germany',
      'Tel.: (+49) 0228 815 229',
      'Web: https://ehs.unu.edu/'
    ],
    logo: '/assets/logos/unc.png'
  },
  {
    title: 'National Institute of Urban Affairs',
    details: [
      'Core 4B',
      'Indian Habitat Centre, Lodhi Road',
      'New Delhi – 110003, India',
      'Tel.: +91-11-24634971/+91-11-24643576',
      'Web: http://www.niua.org/'
    ],
    logo: '/assets/logos/climate_for_cities.png'
  }
]

const sections = [
  {
    title: 'In Collaboration:',
    organizations: [
      {
        name: 'Greater Visakhapatnam Municipal Corporation',
        logo: '/assets/logos/gvmc.png',
        subtitle: 'City of Destiny'
      }
    ]
  },
  {
    title: 'Supported by:',
    organizations: [
      {
        name: 'Federal Ministry for Economic Affairs and Climate Action',
        logo: '/assets/logos/fed_Ministry.png'
      },
      {
        name: 'International Climate Initiative',
        logo: '/assets/logos/ici.png',
        subtitle: 'on the basis of a decision by the German Bundestag'
      }
    ]
  },
  {
    title: 'Implemented by:',
    organizations: implementingOrganizations.map(org => ({
      name: org.title,
      logo: org.logo
    }))
  },
  {
    title: 'Project Partners:',
    organizations: auction_with.map(org => ({
      name: org.title,
      logo: org.logo
    }))
  }
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="relative pt-20">
        <PageHeader
          title="Contact Us"
          subtitle="Get in touch with us"
          icon={Mail}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Email Contact */}
          <div className="bg-white rounded-xl shadow-sm p-8 mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Email Us</h2>
            <p className="text-gray-600 mb-6">
              We are interested in hearing from you and welcome any ideas to make Visakhapatnam better. Your suggestions and feedback are valuable to us!
            </p>
            <div className="flex items-center space-x-3 text-gray-600">
              <Mail className="w-5 h-5" />
              <a href="mailto:vizag.prajamukhi.ull@gmail.com" className="text-blue-600 hover:text-blue-800">
                vizag.prajamukhi.ull@gmail.com
              </a>
            </div>
          </div>

          {/* Partnership Sections */}
          <div className="space-y-16">
            {/* First Row - Combined Collaboration and Support */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {sections.slice(0, 2).map((section, idx) => (
                <div key={idx}>
                  <div className="bg-white rounded-xl shadow-sm p-8 h-full">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-8 flex items-center">
                      <span className="mr-4">{section.title}</span>
                      <div className="flex-1 h-px bg-gray-200" />
                    </h2>
                    <div className="grid grid-cols-1 gap-12">
                      {section.organizations.map((org, orgIdx) => (
                        <div key={orgIdx} className="flex flex-col items-center text-center">
                          <div className="relative w-64 h-32 mb-4 group">
                            <Image
                              src={org.logo}
                              alt={org.name}
                              fill
                              className="object-contain transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <h3 className="text-lg font-medium text-gray-900">
                            {org.name}
                          </h3>
                          {org.subtitle && (
                            <p className="mt-2 text-sm text-gray-500 max-w-sm">
                              {org.subtitle}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Implementation Section */}
            <div>
              <div className="bg-white rounded-xl shadow-sm p-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-8 flex items-center">
                  <span className="mr-4">{sections[2].title}</span>
                  <div className="flex-1 h-px bg-gray-200" />
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                  {sections[2].organizations.map((org, orgIdx) => (
                    <div key={orgIdx} className="flex flex-col items-center text-center">
                      <div className="relative w-64 h-32 mb-4 group">
                        <Image
                          src={org.logo}
                          alt={org.name}
                          fill
                          className="object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <h3 className="text-lg font-medium text-gray-900">
                        {org.name}
                      </h3>
                      {org.subtitle && (
                        <p className="mt-2 text-sm text-gray-500 max-w-sm">
                          {org.subtitle}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

             {/* Auction Section */}
             <div>
              <div className="bg-white rounded-xl shadow-sm p-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-8 flex items-center">
                  <span className="mr-4">{sections[3].title}</span>
                  <div className="flex-1 h-px bg-gray-200" />
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                  {sections[3].organizations.map((org, orgIdx) => (
                    <div key={orgIdx} className="flex flex-col items-center text-center">
                      <div className="relative w-64 h-32 mb-4 group">
                        <Image
                          src={org.logo}
                          alt={org.name}
                          fill
                          className="object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <h3 className="text-lg font-medium text-gray-900">
                        {org.name}
                      </h3>
                      {org.subtitle && (
                        <p className="mt-2 text-sm text-gray-500 max-w-sm">
                          {org.subtitle}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Details Section */}
          <div className="mt-20">
            <div className="bg-white rounded-xl shadow-sm p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-8 flex items-center">
                <span className="mr-4">Contact Details</span>
                <div className="flex-1 h-px bg-gray-200" />
              </h2>
              <div className="grid grid-cols-1 gap-12">
                {implementingOrganizations.map((org, index) => (
                  <div 
                    key={index}
                    className="group hover:bg-gray-50 rounded-xl transition-colors duration-300 p-8"
                  >
                    <div className="flex flex-col md:flex-row md:items-start space-y-6 md:space-y-0 md:space-x-8">
                      <div className="relative w-48 h-24 flex-shrink-0">
                        <Image
                          src={org.logo}
                          alt={org.title}
                          fill
                          className="object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-4">
                          {org.title}
                        </h3>
                        <div className="space-y-2">
                          {org.details.map((detail, idx) => (
                            <p key={idx} className="text-gray-600 hover:text-gray-900 transition-colors duration-200">
                              {detail.startsWith('Web:') || detail.startsWith('Tel:') ? (
                                <span className="flex items-center">
                                  <span className="font-medium mr-2">{detail.split(':')[0]}:</span>
                                  <span>{detail.split(':').slice(1).join(':').trim()}</span>
                                </span>
                              ) : (
                                detail
                              )}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
