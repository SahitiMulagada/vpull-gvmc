'use client'

import { MapPin, Waves, Thermometer, Users, Leaf } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { motion } from 'framer-motion'
import Image from 'next/image'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
}

const sectionIcons = {
  geography: MapPin,
  climate: Thermometer,
  demographics: Users,
  environment: Leaf
}

const gradients = {
  geography: 'from-blue-300/80 to-blue-500/80',
  climate: 'from-amber-300/80 to-amber-500/80',
  demographics: 'from-emerald-300/80 to-emerald-500/80',
  environment: 'from-cyan-300/80 to-cyan-500/80'
}

export default function GVMCProfilePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/50">
      <main className="relative pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-50 opacity-30" />
        
        <PageHeader
          title="GVMC Profile"
          subtitle="Greater Visakhapatnam Municipal Corporation"
          icon={MapPin}
        />

        <motion.div 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="space-y-6">
            {/* Overview Section */}
            <motion.section 
              variants={itemVariants}
              className="bg-white/95 backdrop-blur-sm rounded-lg p-8 shadow-sm transform hover:shadow-md transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-xl" />
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">Overview</h2>
              <div className="prose max-w-none">
                <p className="text-gray-600 leading-relaxed">
                  The Greater Visakhapatnam Municipal Corporation (GVMC) is the civic body that governs Visakhapatnam, 
                  the largest city in Andhra Pradesh. Its jurisdiction encompasses an area of 682 km², making it one of 
                  the largest municipal corporations in Andhra Pradesh.
                </p>
              </div>
            </motion.section>

            {/* Geography Section */}
            <motion.section 
              variants={itemVariants}
              className="relative overflow-hidden bg-gradient-to-br from-blue-300/80 to-blue-500/80 rounded-lg p-8 shadow-sm transform hover:shadow-md transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <MapPin className="w-8 h-8" />
                Geographical Features
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Location & Topography</h3>
                  <ul className="space-y-2">
                    {['Located between Eastern Ghats and Bay of Bengal',
                      'Coordinates: 17.7041°N, 83.2977°E',
                      'Average elevation: 45 metres',
                      'Total area: 682 km²'].map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-2"
                      >
                        <span className="w-2 h-2 bg-white rounded-full" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">Surrounding Hills</h3>
                  <ul className="space-y-2">
                    {['Simhachalam Hill Range (West)',
                      'Yarada Hills (Southeast)',
                      'Kambalakonda Wildlife Sanctuary (Northwest)',
                      'Dolphin\'s Nose Hills',
                      'Kailasagiri Hills'].map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-2"
                      >
                        <span className="w-2 h-2 bg-white rounded-full" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Climate Section */}
            <motion.section 
              variants={itemVariants}
              className="relative overflow-hidden bg-gradient-to-br from-amber-300/80 to-amber-500/80 rounded-lg p-8 shadow-sm transform hover:shadow-md transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Thermometer className="w-8 h-8" />
                Climate
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Temperature & Rainfall</h3>
                  <ul className="space-y-2">
                    {['Tropical savanna climate (Köppen: Aw)',
                      'Annual mean: 24.7–30.6°C (76–87°F)',
                      'Minimum: 17–27°C (63–81°F)',
                      'Record high: 42.0°C (107.6°F)',
                      'Record low: 10.5°C (51°F)',
                      'Annual rainfall: 1,118.8 mm'].map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-2"
                      >
                        <span className="w-2 h-2 bg-white rounded-full" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">Seasonal Patterns</h3>
                  <ul className="space-y-2">
                    {['Southwest and Northeast monsoons',
                      'Maximum temperatures in May',
                      'Minimum temperatures in January',
                      '22nd best "National Clean Air City"'].map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-2"
                      >
                        <span className="w-2 h-2 bg-white rounded-full" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Demographics Section */}
            <motion.section 
              variants={itemVariants}
              className="relative overflow-hidden bg-gradient-to-br from-emerald-300/80 to-emerald-500/80 rounded-lg p-8 shadow-sm transform hover:shadow-md transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Users className="w-8 h-8" />
                Demographics
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                <div>
                  <h3 className="text-xl font-semibold mb-4">Population Statistics</h3>
                  <ul className="space-y-2">
                    {['Total Population (2022): 2,358,412',
                      'Population Density: 18,480/km²',
                      'Sex Ratio: 978 females per 1000 males',
                      'Literacy Rate: 81.79%'].map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-2"
                      >
                        <span className="w-2 h-2 bg-white rounded-full" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">Urban Development</h3>
                  <ul className="space-y-2">
                    {['Ranked 122 among fastest-growing cities',
                      'Second largest city in Andhra Pradesh',
                      'Third largest city on India\'s east coast',
                      'Major port city and industrial center'].map((item, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-2"
                      >
                        <span className="w-2 h-2 bg-white rounded-full" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.section>

            {/* Environmental Features */}
            <motion.section 
              variants={itemVariants}
              className="relative overflow-hidden bg-gradient-to-br from-cyan-300/80 to-cyan-500/80 rounded-lg p-8 shadow-sm transform hover:shadow-md transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Leaf className="w-8 h-8" />
                Environmental Features
              </h2>
              <div className="relative z-10">
                <ul className="space-y-2">
                  {['Hills cover over 621.52 km² of the city\'s area',
                    'Rich biodiversity in Kambalakonda Wildlife Sanctuary',
                    'Coastal ecosystem with beaches and marine life',
                    'Natural harbor protected by hills'].map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-2"
                    >
                      <span className="w-2 h-2 bg-white rounded-full" />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.section>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
