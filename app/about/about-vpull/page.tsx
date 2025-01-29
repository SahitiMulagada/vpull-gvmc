'use client'

import { Info } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { motion } from 'framer-motion'
import Image from 'next/image'

const stakeholderColors = {
  'Civil Society': {
    bg: 'bg-gradient-to-br from-orange-100 to-orange-50',
    border: 'border-orange-300',
    dot: 'bg-orange-500',
    hover: 'hover:border-orange-400',
    shadow: 'shadow-orange-200'
  },
  'Academic Institutions': {
    bg: 'bg-gradient-to-br from-purple-100 to-purple-50',
    border: 'border-purple-300',
    dot: 'bg-purple-500',
    hover: 'hover:border-purple-400',
    shadow: 'shadow-purple-200'
  },
  'Government': {
    bg: 'bg-gradient-to-br from-blue-100 to-blue-50',
    border: 'border-blue-300',
    dot: 'bg-blue-500',
    hover: 'hover:border-blue-400',
    shadow: 'shadow-blue-200'
  },
  'Business/Private Sector': {
    bg: 'bg-gradient-to-br from-green-100 to-green-50',
    border: 'border-green-300',
    dot: 'bg-green-500',
    hover: 'hover:border-green-400',
    shadow: 'shadow-green-200'
  }
}

const StakeholderRole = ({ title, responsibilities }: { title: string; responsibilities: string[] }) => {
  const colors = stakeholderColors[title as keyof typeof stakeholderColors]
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`${colors.bg} rounded-xl border-2 ${colors.border} ${colors.hover} p-8 
        shadow-lg ${colors.shadow} transition-all duration-300 
        hover:shadow-xl hover:scale-105 h-full`}
    >
      <h3 className="text-2xl font-bold text-gray-900 mb-6 relative">
        {title}
        <span className="absolute bottom-0 left-0 w-16 h-1 bg-gradient-to-r from-current to-transparent"></span>
      </h3>
      <ul className="space-y-4">
        {responsibilities.map((responsibility, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex items-start group"
          >
            <span className={`inline-block w-2 h-2 ${colors.dot} rounded-full mt-2 mr-3 flex-shrink-0
              group-hover:scale-125 transition-transform duration-300`}></span>
            <span className="text-gray-700 leading-relaxed group-hover:text-gray-900 transition-colors duration-300">
              {responsibility}
            </span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  )
}

export default function AboutVPULLPage() {
  return (
    <div className="pt-20">
      <main className="flex-grow">
        <PageHeader
          title="About Vizag Prajamukhi Urban Living Lab (V-PULL)"
          icon={Info}
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'About' },
            { label: 'About Vizag Prajamukhi Urban Living Lab (V-PULL)' }
          ]}
        />
        
        <div className="w-full px-4 py-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-16"
            >
              <div className="prose prose-lg max-w-none mb-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  <div>
                    <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                      Vizag Prajamukhi Urban Living Lab (V-PULL) is an innovative platform launched on May 17, 2023, 
                      bringing together diverse stakeholders to co-create solutions for urban challenges in Visakhapatnam. 
                      The initiative was established by The Energy and Resources Institute in collaboration with the United Nations 
                      University-Institute for Environment and Human Security (UNU-EHS) and National Institute of Urban Affairs (NIUA), 
                      following extensive needs assessment under the Transformative Climate Action using participatory data driven 
                      decision making platforms (T-CAP) project.
                    </p>

                    <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                      The lab was inaugurated in the presence of Hon'ble mayor of Visakhapatnam, Smt. G. Hari Venkata Kumari 
                      and Hon'ble commissioner of Greater Visakhapatnam Municipal Corporation (GVMC), Shri. C.M Saikanth Varma, IAS, 
                      along with other distinguished stakeholders.
                    </p>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="relative"
                  >
                    {/* Decorative Background */}
                    <div className="absolute inset-0 -right-6 -top-6 bg-gradient-to-br from-blue-100 to-purple-100 rounded-tr-[3rem] rounded-bl-[3rem] transform rotate-3"></div>
                    
                    {/* Image Container */}
                    <div className="relative overflow-hidden rounded-tr-[2rem] rounded-bl-[2rem] shadow-xl">
                      <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20"></div>
                      <Image
                        src="/assets/gallery/launch.jpg"
                        alt="V-PULL Launch Event"
                        width={600}
                        height={400}
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Caption */}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                        <p className="text-white text-sm">
                          Launch of V-PULL on May 17, 2023 in the presence of Hon'ble Mayor and Commissioner, GVMC
                        </p>
                      </div>
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-blue-50 rounded-full opacity-50 transform -rotate-12"></div>
                    <div className="absolute -top-4 -right-4 w-16 h-16 bg-purple-50 rounded-full opacity-50"></div>
                  </motion.div>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 shadow-lg mb-12">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Three Pillars of Engagement</h3>
                  <div className="grid gap-8">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5 }}
                      className="bg-white/80 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
                    >
                      <h4 className="text-xl font-semibold text-blue-900 mb-3">Climate Action</h4>
                      <p className="text-gray-700">
                        Prajamukhi explores and implements solutions to enhance climate resilience and adapt to climate change impacts 
                        specific to Visakhapatnam, such as extreme weather events and sea-level rise. Key intervention areas include 
                        transportation, energy, disaster management, waste management, and green infrastructure practices to improve 
                        the city's environmental performance and quality of life.
                      </p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="bg-white/80 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
                    >
                      <h4 className="text-xl font-semibold text-blue-900 mb-3">Governance</h4>
                      <p className="text-gray-700">
                        The lab fosters inclusive decision-making processes by engaging diverse stakeholders, including local communities, 
                        civil society organizations, government agencies, academic institutions, and businesses. This ensures that all 
                        residents' voices and concerns are heard and addressed by institutionalizing participatory decision-making within 
                        urban governance processes.
                      </p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                      className="bg-white/80 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
                    >
                      <h4 className="text-xl font-semibold text-blue-900 mb-3">Digitalization</h4>
                      <p className="text-gray-700">
                        V-PULL emphasizes the effective use of digital tools to gather insights and develop smart, inclusive solutions. 
                        This includes collecting, analyzing, and utilizing data to inform policy development, implementation, and evaluation. 
                        Integration with the City Operations Centre enables real-time decision-making and efficient urban service delivery.
                      </p>
                    </motion.div>
                  </div>
                </div>

                <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                  Through the Urban Living Lab (ULL) concept, V-PULL facilitates collaboration among a wide range of stakeholders, 
                  encouraging re-evaluation and revision of urban planning practices. It promotes participatory data-driven governance 
                  for Urban Local Bodies (ULBs) and drives systemic urban change through experimentation, testing, and scaling of 
                  innovative solutions.
                </p>

                <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                  In Visakhapatnam, the lab plays a crucial role in promoting collaborative actions towards anticipated and existing 
                  climatic challenges by utilizing real-time datasets to enhance urban development and planning. Additionally, it provides 
                  support to build capacity among officials in implementing sustainable climate action solutions while enhancing public 
                  engagement for improved decision-making.
                </p>
              </div>
            </motion.div>

            {/* Our Approach Section */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-gradient-to-br from-blue-100 via-blue-50 to-white rounded-xl p-8 shadow-lg mb-16"
            >
              <h3 className="text-2xl font-bold text-blue-900 mb-8 relative">
                Our Approach
                <span className="absolute bottom-0 left-0 w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500"></span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    title: 'Co-creation with Stakeholders',
                    description: 'Bringing together diverse perspectives to develop innovative solutions through collaborative effort.'
                  },
                  {
                    title: 'Real-world Experimentation',
                    description: 'Testing solutions in actual urban settings to ensure practical viability and effectiveness.'
                  },
                  {
                    title: 'Evidence-based Decision Making',
                    description: 'Utilizing data and research to inform policy development and implementation strategies.'
                  },
                  {
                    title: 'Scalable Solutions',
                    description: 'Developing solutions that can be effectively scaled across different urban contexts.'
                  },
                  {
                    title: 'Citizen-centric Innovation',
                    description: 'Placing community needs at the heart of urban development and solution design.'
                  },
                  {
                    title: 'Sustainable Impact',
                    description: 'Creating lasting positive change through environmentally and socially responsible solutions.'
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white/80 p-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 group"
                  >
                    <h4 className="text-lg font-semibold text-blue-900 mb-3 group-hover:text-blue-700 transition-colors duration-300">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-900 transition-colors duration-300">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Stakeholder Roles Section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-16"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center relative">
                Role of Stakeholder Groups in Prajamukhi Living Lab
                <div className="absolute left-1/2 -bottom-4 w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform -translate-x-1/2"></div>
              </h2>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <StakeholderRole
                  title="Civil Society"
                  responsibilities={[
                    "Ensure participatory decision-making",
                    "Aid in leveraging community resources",
                    "Support in ideating, co-designing and implementing solutions"
                  ]}
                />

                <StakeholderRole
                  title="Academic Institutions"
                  responsibilities={[
                    "Provide subject matter expertise",
                    "Co-host meetings and activities",
                    "Support in executing solutions"
                  ]}
                />

                <StakeholderRole
                  title="Government"
                  responsibilities={[
                    "Host Prajamukhi meetings and other activities",
                    "Provide human, technical and other resources while ensuring participation",
                    "Scale-up solutions at the city/zonal level"
                  ]}
                />

                <StakeholderRole
                  title="Business/Private Sector"
                  responsibilities={[
                    "Testing individual Products/Solutions",
                    "Technological and other support during the ideation and testing phase",
                    "Support in securing funding opportunities"
                  ]}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  )
}
