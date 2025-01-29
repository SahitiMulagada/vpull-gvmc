'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, ChevronDown, MapPin, Clock, Users, Image as ImageIcon } from 'lucide-react'
import { useState } from 'react'
import { PageHeader } from '@/components/common/PageHeader'
import Image from 'next/image'

const events = [
  {
    id: 1,
    title: 'Research Journey Talk at GITAM School of Architecture',
    date: 'January 20, 2025',
    time: '9:00 AM - 11:00 AM',
    location: 'B R Ambedkar Audi | Cotton Bhavan, GITAM Visakhapatnam',
    summary: 'An explorative talk on "My Research Journey" by Dr. Badrinarayanan Srinivasan, featuring insights from his four decades of expertise in design pedagogy and academic leadership.',
    description: `GITAM School of Architecture hosts an explorative talk on "My Research Journey" by Dr. Badrinarayanan Srinivasan, an architect and academic. With over four decades of expertise in design pedagogy, academic leadership, and research, Dr. Srinivasan will highlight the importance of critical thinking in architecture education, encouraging analytical thinking, interdisciplinary approaches, and creative solutions.

This inspiring talk will provide valuable insights into research methodologies, academic excellence, and the evolution of architectural education. Students and faculty members will have the opportunity to learn from Dr. Srinivasan's vast experience and understand how to enhance their own research journey.

Join us for this enlightening session and discover new perspectives on architectural research and education.`,
    images: ['/assets/gallery/research-talk.jpg'],
    color: 'from-orange-500 to-red-600'
  },
  {
    id: 2,
    title: 'V-PULL Meeting at GITAM School of Architecture',
    date: 'December 11, 2024',
    time: '11:00 AM - 3:00 PM',
    location: 'GITAM University, Visakhapatnam campus',
    summary: 'GITAM School of Architecture hosted the V-PULL meeting to discuss community engagement activities and climate-resilient solutions.',
    description: `GITAM School of Architecture (GSA) hosted the Vizag- Prajamukhi Urban Living Lab (V-PULL) meeting on 11th December, 2024 from 11.00 am to 3.00pm at GITAM University, Visakhapatnam campus. GITAM is part of the advisory board (margadarshak team) of V-PULL and participated in the meeting for sharing ideas and outcomes from community engagement activities to co-create climate- resilient solutions in collaboration with local communities in Visakhapatnam, as part of the Transformative Climate Action using Participatory data-driven decision-making platforms (T-CAP) initiative with GVMC Support. The meeting was attended by key stakeholders from GITAM, AU, RWAs, NGOs, businesses & community to discuss and address urban flooding challenges. GSA received a formal letter of recommendation from GVMC Commissioner to join and collaborate with V-PULL as a key academic stakeholder.`,
    images: ['/assets/gallery/vpull-meeting.jpg', '/assets/gallery/vpull-meeting-2.jpg'],
    color: 'from-emerald-500 to-teal-600'
  },
  {
    id: 3,
    title: 'Launch of Visakhapatnam Urban Living Lab',
    date: 'May 17, 2023',
    location: 'Visakhapatnam, Andhra Pradesh',
    summary: 'Launch of V-PULL by TERI, UNU-EHS, and NIUA with the presence of Hon\'ble mayor and commissioner of GVMC.',
    description: `To facilitate this, The Energy and Resources Institute along with the United Nations University- Institute for Environment and Human Security (UNU-EHS), Bonn, Germany; and National Institute of Urban Affairs (NIUA) launched the Visakhapatnam Urban Living Lab on May 17, 2023 in Visakhapatnam, Andhra Pradesh, after conducting multiple phases of needs assessment as a part of the project Transformative Climate Action using participatory data driven decision making platforms (T-CAP).

The event was marked by the presence of Hon'ble mayor of Visakhapatnam, Smt. G. Hari Venkata Kumari and Hon'ble commissioner of Greater Visakhapatnam Municipal Corporation (GVMC), Shri. C.M Saikanth Varma, IAS, along with other distinguished stakeholders.`,
    color: 'from-blue-500 to-indigo-600'
  },
  {
    id: 4,
    title: 'U20 Mayoral Summit',
    date: 'July 7-8, 2023',
    location: 'Ahmedabad',
    summary: 'TERI participated in the U20 Mayoral Summit, contributing to research papers and meeting with the Mayor of Visakhapatnam.',
    description: `Urban 20 is a city diplomacy initiative that brings together cities from G20 member states under a common framework to discuss global economic, climate and development issues. The U20 initiative is permanently convened by C40 Cities and United Cities and Local Governments, under the leadership of a chair city that changes each year. Prior U20 cycles were chaired by Buenos Aires and Paris (2018), Tokyo (2019), Riyadh (2020), Rome and Milan (2021) as well as Jakarta and West Java (2022). The city of Ahmedabad chaired Urban 20 (U20) 2023, following a handover from Jakarta, the U20 2022 chair. Through the U20, cities from G20 member states engage with the G20 and commit to working together with national governments to move from intention to action and draft a roadmap for global change that will be driven together with cities, closing the gap between policy and practice at all levels of governance.

TERI as a knowledge partner participated in the U20 Mayoral Summit held in Ahmedabad from July 7-8, 2023. The summit was attended by Ms Rhea Srivastava, Associate Fellow, Transport and Urban Governance Division; Ms Anushree Harde, Research Associate, Transport and Urban Governance Division; Ms Himanshi Sharma, Research Associate, Transport and Urban Governance Division, and Mr Emmanuel Neelgiri, Consultant, Transport and Urban Governance Division.

TERI experts contributed to developing background research papers on two of the areas of U20- 'Encouraging Environmentally Responsible Behaviours' and 'Ensuring Water Security', which laid foundation for meaningful discussions. The team also met with the Mayor of Visakhapatnam, Smt G Hari Venkata Kumari, to discuss ongoing efforts under the project- 'Transformative Climate Action using Participatory data driven decision making platforms (T-CAP)' in Visakhapatnam.`,
    color: 'from-purple-500 to-pink-600'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4
    }
  }
}

export default function EventsPage() {
  const [expandedEvent, setExpandedEvent] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 opacity-50" />
        
        <div className="relative pt-20">
          <PageHeader
            title="Events"
            subtitle="Key events and milestones in our journey"
            icon={Calendar}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-8"
            >
              {events.map((event) => (
                <motion.div
                  key={event.id}
                  variants={itemVariants}
                  className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-xl border border-gray-100/50"
                >
                  <div 
                    className={`bg-gradient-to-r ${event.color} p-1`}
                  >
                    <div 
                      className="bg-white cursor-pointer transition-colors duration-200"
                      onClick={() => setExpandedEvent(expandedEvent === event.id ? null : event.id)}
                    >
                      <div className="p-6">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                              {event.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed mb-6">
                              {event.summary}
                            </p>
                          </div>
                          <motion.div
                            animate={{ rotate: expandedEvent === event.id ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                            className="ml-4 flex items-center justify-center w-10 h-10 rounded-full bg-gray-100"
                          >
                            <ChevronDown className="w-6 h-6 text-gray-500" />
                          </motion.div>
                        </div>
                      </div>

                      <div className="bg-gray-50 px-6 py-4 border-t border-b border-gray-100/50">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-lg bg-gradient-to-r ${event.color}`}>
                              <Calendar className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <div className="text-sm text-gray-500">Date</div>
                              <div className="font-medium text-gray-900">{event.date}</div>
                            </div>
                            {event.time && (
                              <div className="flex items-center space-x-3 ml-6">
                                <div className={`p-2 rounded-lg bg-gradient-to-r ${event.color}`}>
                                  <Clock className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                  <div className="text-sm text-gray-500">Time</div>
                                  <div className="font-medium text-gray-900">{event.time}</div>
                                </div>
                              </div>
                            )}
                          </div>
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-lg bg-gradient-to-r ${event.color}`}>
                              <MapPin className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <div className="text-sm text-gray-500">Location</div>
                              <div className="font-medium text-gray-900">{event.location}</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <AnimatePresence>
                    {expandedEvent === event.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="p-8 bg-gradient-to-b from-gray-50 to-white">
                          <div className="max-w-4xl mx-auto">
                            {event.description.split('\n\n').map((paragraph, idx) => (
                              <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="mb-8"
                              >
                                <div className="flex items-start space-x-4">
                                  <div 
                                    className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 bg-gradient-to-r ${event.color}`}
                                  />
                                  <p className="text-gray-600 leading-relaxed">
                                    {paragraph}
                                  </p>
                                </div>
                              </motion.div>
                            ))}
                            
                            {event.images && event.images.length > 0 && (
                              <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="mt-8"
                              >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                  {event.images.map((image, idx) => (
                                    <div key={idx} className="relative aspect-video rounded-lg overflow-hidden shadow-lg">
                                      <Image
                                        src={image}
                                        alt={`Event image ${idx + 1}`}
                                        fill
                                        className="object-cover"
                                      />
                                    </div>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  )
}
