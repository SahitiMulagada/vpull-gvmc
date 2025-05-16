'use client'

import Image from 'next/image'
import { useLanguage } from '../contexts/LanguageContext'
import PersonPlaceholder from './placeholders/person-placeholder'
import AnimatedSection from './animated-section'
import { motion } from 'framer-motion'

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
  keyPeople: Person[]
}

export function LeadershipTeam({ keyPeople }: LeadershipTeamProps) {
  const { language } = useLanguage()

  return (
    <section className="relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="max-w-3xl mx-auto">
            <p className="text-gray-600 text-lg">
              {language === 'en' 
                ? 'Meet our dedicated team of leaders working towards a cleaner and greener Andhra Pradesh'
                : 'శుభ్రమైన మరియు పచ్చని ఆంధ్రప్రదేశ్ కోసం పనిచేస్తున్న మా అంకితభావం గల నాయకుల బృందాన్ని కలవండి'}
            </p>
          </div>
        </div>

        {/* Top Leadership */}
        <div className="mb-20">
          <h3 className="text-2xl font-semibold text-center mb-8">
            {language === 'en' ? 'Leadership' : 'నాయకత్వం'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {keyPeople.slice(0, 4).map((person, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden group flex flex-col h-[440px] animated-border hover:shadow-xl transition-shadow duration-300">
                <div className="p-6 flex-grow">
                  <div className="relative w-48 h-48 mx-auto mb-4">
                    {person.image ? (
                      <Image
                        src={person.image}
                        alt={person.name[language]}
                        fill
                        className="rounded-full object-cover"
                      />
                    ) : (
                      <PersonPlaceholder />
                    )}
                  </div>
                </div>
                <div className="px-6 py-4 relative bg-white min-h-[120px] text-center">
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-600 to-blue-700 transform translate-y-full transition-transform duration-300 ease-in-out group-hover:translate-y-0"></div>
                  <div className="relative z-10 transition-colors duration-300 group-hover:text-white">
                    <h3 className="text-xl font-semibold mb-2">{person.name[language]}</h3>
                    <p className="text-sm group-hover:text-blue-100">{person.title[language]}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Administrative Officers */}
        <div>
          <h3 className="text-2xl font-semibold text-center mb-8">
            {language === 'en' ? 'Administrative Officers' : 'పరిపాలనా అధికారులు'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {keyPeople.slice(4).map((person, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden group flex flex-col h-[440px] animated-border hover:shadow-xl transition-shadow duration-300">
                <div className="p-6 flex-grow">
                  <div className="relative w-48 h-48 mx-auto mb-4">
                    {person.image ? (
                      <Image
                        src={person.image}
                        alt={person.name[language]}
                        fill
                        className="rounded-full object-cover"
                      />
                    ) : (
                      <PersonPlaceholder />
                    )}
                  </div>
                </div>
                <div className="px-6 py-4 relative bg-white min-h-[120px] text-center">
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-600 to-blue-700 transform translate-y-full transition-transform duration-300 ease-in-out group-hover:translate-y-0"></div>
                  <div className="relative z-10 transition-colors duration-300 group-hover:text-white">
                    <h3 className="text-xl font-semibold mb-2">{person.name[language]}</h3>
                    <p className="text-sm group-hover:text-blue-100">{person.title[language]}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function LeadershipTeamCompact({ keyPeople }: LeadershipTeamProps) {
  const { language } = useLanguage()

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {keyPeople.map((person, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <div className="relative w-48 h-48 mx-auto mb-4">
            {person.image ? (
              <Image
                src={person.image}
                alt={person.name[language]}
                fill
                className="rounded-full object-cover"
              />
            ) : (
              <PersonPlaceholder />
            )}
          </div>
          <div className="px-6 py-4 relative bg-white min-h-[120px] text-center">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-600 to-blue-700 transform translate-y-full transition-transform duration-300 ease-in-out group-hover:translate-y-0"></div>
            <div className="relative z-10 transition-colors duration-300 group-hover:text-white">
              <h3 className="text-xl font-semibold mb-2">{person.name[language]}</h3>
              <p className="text-sm group-hover:text-blue-100">{person.title[language]}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
