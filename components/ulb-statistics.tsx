'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'
import { cn } from '../lib/utils'
import AnimatedShapes from './animated-shapes'
import { Building2, Crown, Star, Award, CircleDot, CircleDotDashed, HomeIcon, ChevronRight } from 'lucide-react'
import { useRouter } from 'next/navigation'

const ulbCategories = [
  {
    title: 'Municipal Corporations',
    count: 17,
    icon: Building2,
    color: 'bg-blue-500',
    description: 'Major urban centers with extensive infrastructure',
    items: [
      'Greater Visakhapatnam',
      'Vijayawada',
      'Guntur',
      'Tirupati',
      'Nellore',
      'Kurnool',
      'Kakinada',
      'Kadapa',
      'Anantapur',
      'Eluru',
      'Ongole',
      'Chittoor',
      'Vizianagaram',
      'Proddatur',
      'Hindupur',
      'Machilipatnam',
      'Adoni'
    ]
  },
  {
    title: 'Selection Grade',
    count: 7,
    icon: Crown,
    color: 'bg-purple-500',
    description: 'Advanced municipalities with superior facilities',
    items: Array(7).fill('Municipality')
  },
  {
    title: 'Special Grade',
    count: 7,
    icon: Star,
    color: 'bg-yellow-500',
    description: 'Specialized municipalities with unique features',
    items: Array(7).fill('Municipality')
  },
  {
    title: 'First Grade',
    count: 15,
    icon: Award,
    color: 'bg-green-500',
    description: 'Well-developed urban local bodies',
    items: Array(15).fill('Municipality')
  },
  {
    title: 'Second Grade',
    count: 35,
    icon: CircleDot,
    color: 'bg-red-500',
    description: 'Growing urban areas with developing infrastructure',
    items: Array(35).fill('Municipality')
  },
  {
    title: 'Third Grade',
    count: 18,
    icon: CircleDotDashed,
    color: 'bg-orange-500',
    description: 'Emerging urban localities',
    items: Array(18).fill('Municipality')
  },
  {
    title: 'Nagarpanchayats',
    count: 24,
    icon: HomeIcon,
    color: 'bg-teal-500',
    description: 'Transitioning rural-urban areas',
    items: Array(24).fill('Nagarpanchayat')
  }
]

const totalULBs = ulbCategories.reduce((acc, cat) => acc + cat.count, 0)

const levitateAnimation = {
  initial: { y: 0 },
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
}

const floatAnimation = {
  initial: { x: 0, y: 0 },
  animate: {
    x: [0, 20, 0],
    y: [0, -20, 0],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
}

const driftAnimation = {
  initial: { x: 0, y: 0 },
  animate: {
    x: [-30, 30, -30],
    y: [20, -20, 20],
    transition: {
      duration: 10,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
}

const spinAnimation = {
  initial: { rotate: 0 },
  animate: {
    rotate: 360,
    transition: {
      duration: 20,
      repeat: Infinity,
      ease: "linear"
    }
  }
}

const pulseAnimation = {
  initial: { scale: 1 },
  animate: {
    scale: [1, 1.1, 1],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
}

function ULBCard({ 
  category, 
  className = '', 
  large = false,
  selected = false,
  onClick 
}: { 
  category: typeof ulbCategories[0]
  className?: string
  large?: boolean
  selected?: boolean
  onClick?: () => void
}) {
  const Icon = category.icon
  const borderColor = category.color.replace('bg-', 'border-')
  
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full text-left relative group h-full",
        className
      )}
    >
      {/* Selection Border Animation */}
      <motion.div
        initial={false}
        animate={{
          opacity: selected ? 1 : 0,
          scale: selected ? 1 : 0.98,
        }}
        transition={{
          duration: 0.2,
          ease: "easeInOut"
        }}
        className={cn(
          "absolute -inset-0.5 rounded-2xl",
          borderColor,
          "border-2 z-10"
        )}
      />
      <motion.div
        initial={false}
        animate={{
          opacity: selected ? 1 : 0,
          scale: selected ? 1 : 0.99,
        }}
        transition={{
          duration: 0.2,
          delay: 0.1,
          ease: "easeInOut"
        }}
        className={cn(
          "absolute -inset-1 rounded-[1.1rem]",
          borderColor,
          "border opacity-70 z-0"
        )}
      />

      {/* Card Background Hover Effect */}
      <div className={cn(
        "absolute inset-0 rounded-2xl opacity-10 transform transition-transform group-hover:scale-105",
        category.color
      )} />

      {/* Card Content */}
      <div className={cn(
        "relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all h-full",
        "flex flex-col p-6",
        "bg-opacity-100"
      )}>
        <div className="flex items-start justify-between mb-4">
          <div className={cn(
            "p-3 rounded-xl",
            category.color,
            "bg-opacity-10"
          )}>
            <Icon className={cn(
              "w-6 h-6",
              category.color.replace('bg-', 'text-')
            )} />
          </div>
          <span className="text-3xl font-bold text-gray-900">
            {category.count}
          </span>
        </div>
        <h3 className={cn(
          "font-semibold mb-2",
          large ? "text-xl" : "text-lg",
          "text-gray-900"
        )}>
          {category.title}
        </h3>
        <p className="text-sm text-gray-600 flex-grow">
          {category.description}
        </p>
      </div>
    </button>
  )
}

function ULBList({ category }: { category: typeof ulbCategories[0] }) {
  const router = useRouter()

  const handleULBClick = (ulbName: string) => {
    const formattedName = ulbName.replace(/\s+/g, '_').toLowerCase()
    router.push(`/ulb/${formattedName}`)
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 h-[600px] flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">{category.title}</h3>
          <p className="text-sm text-gray-600 mt-1">
            {category.count} Urban Local {category.count === 1 ? 'Body' : 'Bodies'}
          </p>
        </div>
        <div className={cn(
          "p-2 rounded-lg",
          category.color,
          "bg-opacity-10"
        )}>
          <category.icon className={cn(
            "w-5 h-5",
            category.color.replace('bg-', 'text-')
          )} />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto pr-4">
        <div className="space-y-0.5">
          {category.items.map((item, index) => (
            <motion.button
              key={index}
              onClick={() => handleULBClick(item)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="w-full block"
            >
              <div className="group w-full relative px-4 py-3 transition-all duration-200 hover:bg-white/90 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-7 h-7 flex items-center justify-center bg-gray-100 group-hover:bg-emerald-100 text-gray-600 group-hover:text-emerald-700 font-medium rounded transition-colors">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <div className={cn(
                      "w-2 h-2 rounded-full",
                      category.color
                    )} />
                    <span className="text-gray-800 group-hover:text-emerald-700 font-medium text-left">
                      {item}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-emerald-500 transform group-hover:translate-x-1 transition-transform" />
                </div>
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-transparent group-hover:bg-emerald-500/20 transition-colors" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
} 

export default function ULBStatistics() {
  const [selectedCategory, setSelectedCategory] = useState(ulbCategories[0])
  
  return (
    <section className="py-20 relative" style={{ background: '#f2f0e5' }}>
      {/* AP Backdrop */}
      <div 
        className="absolute pointer-events-none"
        style={{
          backgroundImage: 'url(/assets/backdrops/ap.png)',
          backgroundSize: 'contain',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          width: '500px',
          height: '500px',
          left: '0',
          top: '20%',
          transform: 'translateY(-50%)',
          opacity: 0.1,
          zIndex: 1
        }}
      />
      <AnimatedShapes />
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="relative inline-block">
            <h2 className="text-3xl font-bold tracking-tight text-gray-800 sm:text-4xl relative z-10">
              123 Urban Local Bodies
              <div className="absolute -bottom-2 left-1/4 w-1/2 h-1 bg-emerald-600 transform -skew-x-12"></div>
              <div className="absolute -bottom-4 left-[20%] w-3/5 h-0.5 bg-emerald-400 transform -skew-x-12"></div>
            </h2>
            <div className="absolute -inset-x-6 -inset-y-4 bg-gradient-to-r from-emerald-100 via-teal-50 to-emerald-100 rounded-2xl -z-10 transform -rotate-1"></div>
            <div className="absolute -inset-x-6 -inset-y-4 bg-gradient-to-l from-emerald-50 via-teal-100 to-emerald-50 rounded-2xl -z-10 transform rotate-1 opacity-75"></div>
          </div>
          <p className="mt-6 text-lg text-gray-600">
            Know your city/Town better
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left side grid */}
          <div className="lg:col-span-3 grid gap-6">
            {/* All rows in a grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-fr gap-6">
              {/* Row 1: Municipal Corporations */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <ULBCard 
                  category={ulbCategories[0]} 
                  large 
                  selected={selectedCategory === ulbCategories[0]}
                  onClick={() => setSelectedCategory(ulbCategories[0])}
                />
              </motion.div>

              {/* Row 2: Selection Grade, Special Grade, First Grade */}
              {[1, 2, 3].map((index) => (
                <motion.div
                  key={ulbCategories[index].title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="h-full"
                >
                  <ULBCard 
                    category={ulbCategories[index]} 
                    selected={selectedCategory === ulbCategories[index]}
                    onClick={() => setSelectedCategory(ulbCategories[index])}
                  />
                </motion.div>
              ))}

              {/* Row 3: Second Grade, Third Grade, Nagarpanchayats */}
              {[4, 5, 6].map((index) => (
                <motion.div
                  key={ulbCategories[index].title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="h-full"
                >
                  <ULBCard 
                    category={ulbCategories[index]} 
                    selected={selectedCategory === ulbCategories[index]}
                    onClick={() => setSelectedCategory(ulbCategories[index])}
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right side list */}
          <motion.div
            key={selectedCategory.title}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-1"
          >
            <ULBList category={selectedCategory} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
