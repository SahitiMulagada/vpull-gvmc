'use client'

import Image from 'next/image'
import { useLanguage } from '../contexts/LanguageContext'
import PersonPlaceholder from './placeholders/person-placeholder'
import AnimatedSection from './animated-section'

interface Person {
  name: {
    en: string
    te: string
  }
  title: {
    en: string
    te: string
  }
  image: string
}

interface LeadershipTeamProps {
  people: Person[]
}

export default function LeadershipTeamCompact({ people }: LeadershipTeamProps) {
  const { language } = useLanguage()
  
  // Filter out Sri Neerabh Kumar Prasad's card
  const filteredPeople = people.filter(person => 
    !person.name.en.includes('Neerabh Kumar Prasad')
  )

  return (
    <div className="relative">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M0 40V0h40" fill="none" stroke="black" strokeWidth="0.5" />
            </pattern>
            <pattern id="circles" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="2" fill="black" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <rect width="100%" height="100%" fill="url(#circles)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Top Leadership */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            {filteredPeople.slice(0, 4).map((person, index) => (
              <div key={index} className="flex flex-col h-full group">
                <div className="bg-white shadow-lg hover:shadow-xl rounded-lg overflow-hidden relative transition-all duration-300 h-full">
                  {/* Animated border */}
                  <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-blue-500 transition-colors duration-300"></div>
                  {/* Card content */}
                  <div className="relative">
                    <div className="aspect-[4/5] relative">
                      {person.image ? (
                        <Image
                          src={person.image}
                          alt={person.name[language]}
                          fill
                          className="object-cover transform group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <PersonPlaceholder />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                    </div>
                    <div className="p-2 text-gray-800 text-center bg-white/90">
                      <h3 className="text-sm font-semibold leading-tight">
                        {person.name[language]}
                      </h3>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {person.title[language]}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Administrative Officers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {filteredPeople.slice(4).map((person, index) => (
              <div key={index} className="flex flex-col h-full group">
                <div className="bg-white shadow-md hover:shadow-lg rounded-lg overflow-hidden relative transition-all duration-300 h-full">
                  {/* Animated border */}
                  <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-blue-500 transition-colors duration-300"></div>
                  {/* Card content */}
                  <div className="relative">
                    <div className="flex items-center">
                      <div className="relative w-20 h-20 flex-shrink-0">
                        {person.image ? (
                          <Image
                            src={person.image}
                            alt={person.name[language]}
                            fill
                            className="object-cover transform group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <PersonPlaceholder />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20"></div>
                      </div>
                      <div className="flex-grow p-2 text-gray-800">
                        <h3 className="text-xs font-semibold leading-tight mb-0.5">
                          {person.name[language]}
                        </h3>
                        <p className="text-[10px] text-gray-600 leading-relaxed">
                          {person.title[language]}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
