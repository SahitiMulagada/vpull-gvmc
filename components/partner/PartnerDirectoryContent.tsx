'use client'

import { useState } from 'react'
import { Building2, MapPin, Mail, Phone, Search, Globe, Users } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Partner {
  id: string
  name: string
  type: string
  location: string
  email: string
  phone: string
  website: string
  focusAreas: string[]
  projectCount: number
  description: string
  teamSize: string
}

const mockPartners: Partner[] = [
  {
    id: '1',
    name: 'Green Earth Foundation',
    type: 'NGO',
    location: 'Visakhapatnam',
    email: 'contact@greenearthfoundation.org',
    phone: '+91 9876543210',
    website: 'www.greenearthfoundation.org',
    focusAreas: ['Environmental Conservation', 'Sustainable Development', 'Community Education'],
    projectCount: 12,
    description: 'Working towards environmental sustainability and community development in Vizag.',
    teamSize: '50-100'
  },
  {
    id: '2',
    name: 'Tech4Change',
    type: 'Social Enterprise',
    location: 'Vizag',
    email: 'info@tech4change.in',
    phone: '+91 9876543211',
    website: 'www.tech4change.in',
    focusAreas: ['Digital Literacy', 'Smart City Solutions', 'Youth Empowerment'],
    projectCount: 8,
    description: 'Leveraging technology for social impact and urban development.',
    teamSize: '20-50'
  },
  // Add more mock data as needed
]

export default function PartnerDirectoryContent() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])

  const filteredPartners = mockPartners.filter(partner => {
    const matchesSearch = partner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      partner.location.toLowerCase().includes(searchTerm.toLowerCase())
    
    if (selectedTypes.length === 0) return matchesSearch
    return matchesSearch && selectedTypes.includes(partner.type)
  })

  const partnerTypes = Array.from(new Set(mockPartners.map(p => p.type)))

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Search and Filter Section */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search partners by name or location..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {partnerTypes.map(type => (
              <button
                key={type}
                onClick={() => {
                  setSelectedTypes(prev =>
                    prev.includes(type)
                      ? prev.filter(t => t !== type)
                      : [...prev, type]
                  )
                }}
                className={cn(
                  'px-3 py-1 rounded-full text-sm font-medium',
                  selectedTypes.includes(type)
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                )}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPartners.map((partner) => (
            <div
              key={partner.id}
              className="bg-white rounded-lg shadow-md p-6 space-y-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{partner.name}</h3>
                  <span className="inline-block px-2 py-1 bg-blue-50 text-blue-700 text-sm rounded-full mt-1">
                    {partner.type}
                  </span>
                </div>
                <Building2 className="h-8 w-8 text-blue-500" />
              </div>

              <p className="text-gray-600 text-sm">{partner.description}</p>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span className="text-sm">{partner.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Mail className="h-4 w-4 mr-2" />
                    <span className="text-sm">{partner.email}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <Phone className="h-4 w-4 mr-2" />
                    <span className="text-sm">{partner.phone}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Globe className="h-4 w-4 mr-2" />
                    <span className="text-sm">{partner.website}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Focus Areas</h4>
                <div className="flex flex-wrap gap-2">
                  {partner.focusAreas.map((area, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-green-50 text-green-700 rounded-full text-xs"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="flex justify-between text-sm text-gray-600">
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    <span>Team Size: {partner.teamSize}</span>
                  </div>
                  <span>Projects: {partner.projectCount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
