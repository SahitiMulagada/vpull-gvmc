'use client'

import { useState } from 'react'
import { UsersRound, MapPin, Mail, Phone, Search } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Volunteer {
  id: string
  name: string
  location: string
  email: string
  phone: string
  skills: string[]
  interests: string[]
  availability: string
  experience: string
}

const mockVolunteers: Volunteer[] = [
  {
    id: '1',
    name: 'Rahul Kumar',
    location: 'Visakhapatnam',
    email: 'rahul.k@email.com',
    phone: '+91 9876543210',
    skills: ['Project Management', 'Community Outreach', 'Teaching'],
    interests: ['Education', 'Environment', 'Healthcare'],
    availability: 'Weekends',
    experience: '5+ years in community service'
  },
  {
    id: '2',
    name: 'Priya Sharma',
    location: 'Vizag',
    email: 'priya.s@email.com',
    phone: '+91 9876543211',
    skills: ['Event Planning', 'Social Media', 'First Aid'],
    interests: ['Youth Development', 'Women Empowerment', 'Education'],
    availability: 'Evenings',
    experience: '3 years in event management'
  },
  // Add more mock data as needed
]

function VolunteerDirectoryContent() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSkills, setSelectedSkills] = useState<string[]>([])

  const filteredVolunteers = mockVolunteers.filter(volunteer => {
    const matchesSearch = volunteer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      volunteer.location.toLowerCase().includes(searchTerm.toLowerCase())
    
    if (selectedSkills.length === 0) return matchesSearch
    return matchesSearch && volunteer.skills.some(skill => selectedSkills.includes(skill))
  })

  const allSkills = Array.from(new Set(mockVolunteers.flatMap(v => v.skills)))

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Search and Filter Section */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search volunteers by name or location..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {allSkills.map(skill => (
              <button
                key={skill}
                onClick={() => {
                  setSelectedSkills(prev =>
                    prev.includes(skill)
                      ? prev.filter(s => s !== skill)
                      : [...prev, skill]
                  )
                }}
                className={cn(
                  'px-3 py-1 rounded-full text-sm font-medium',
                  selectedSkills.includes(skill)
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                )}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>

        {/* Volunteers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVolunteers.map((volunteer) => (
            <div
              key={volunteer.id}
              className="bg-white rounded-lg shadow-md p-6 space-y-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{volunteer.name}</h3>
                  <div className="flex items-center text-gray-600 mt-1">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm">{volunteer.location}</span>
                  </div>
                </div>
                <UsersRound className="h-8 w-8 text-blue-500" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center text-gray-600">
                  <Mail className="h-4 w-4 mr-2" />
                  <span className="text-sm">{volunteer.email}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Phone className="h-4 w-4 mr-2" />
                  <span className="text-sm">{volunteer.phone}</span>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {volunteer.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Interests</h4>
                <div className="flex flex-wrap gap-2">
                  {volunteer.interests.map((interest, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-green-50 text-green-700 rounded-full text-xs"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Availability: {volunteer.availability}</span>
                  <span>Experience: {volunteer.experience}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default VolunteerDirectoryContent
