'use client'

import { Target, BookOpen, Wrench, Lightbulb, BarChart3, Megaphone, ScrollText, Users, Check } from 'lucide-react'
import PageHeader from "../../../components/common/page-header"
import '../../../styles/objectives-animation.css'
import '../../../styles/section-animations.css'

const topRowObjectives = [
  {
    title: "Infrastructure Development",
    description: "Developing and maintaining state-of-the-art waste management infrastructure across urban areas.",
    icon: <Wrench className="w-8 h-8 text-blue-600" />
  },
  {
    title: "Technology Integration",
    description: "Implementing smart solutions and digital technologies for efficient waste management.",
    icon: <Lightbulb className="w-8 h-8 text-green-600" />
  },
  {
    title: "Monitoring & Evaluation",
    description: "Regular assessment and tracking of cleanliness initiatives and their impact.",
    icon: <BarChart3 className="w-8 h-8 text-purple-600" />
  }
]

const middleRowObjectives = [
  {
    title: "Public Awareness",
    description: "Conducting awareness campaigns and educational programs for community engagement.",
    icon: <Megaphone className="w-8 h-8 text-orange-600" />
  },
  {
    title: "Policy Implementation",
    description: "Ensuring effective implementation of waste management policies and guidelines.",
    icon: <ScrollText className="w-8 h-8 text-red-600" />
  }
]

const bottomRowObjectives = [
  {
    title: "Capacity Building",
    description: "Training and development programs for sanitation workers and staff.",
    icon: <Users className="w-8 h-8 text-indigo-600" />
  },
  {
    title: "Research & Innovation",
    description: "Promoting innovative solutions and best practices in waste management.",
    icon: <BookOpen className="w-8 h-8 text-teal-600" />
  },
  {
    title: "Sustainable Development",
    description: "Implementing eco-friendly practices for long-term environmental sustainability.",
    icon: <Target className="w-8 h-8 text-emerald-600" />
  }
]

const missionPoints = [
  "Establish a robust waste management system",
  "Promote sustainable sanitation practices",
  "Ensure clean and healthy environment",
  "Encourage community participation",
  "Implement innovative solutions"
]

const visionPoints = [
  "Zero waste cities across Andhra Pradesh",
  "100% scientific waste processing",
  "Complete sanitation coverage",
  "Citizen-centric waste management",
  "Environmental sustainability"
]

export default function ObjectivesPage() {
  return (
    <div className="min-h-screen">
      <main className="flex-grow">
        <PageHeader
          title="Our Objectives"
          icon={Target}
          breadcrumbItems={[
            { label: 'Home' },
            { label: 'About' },
            { label: 'Objectives' }
          ]}
        />

        {/* Vision and Mission Section with professional background pattern */}
        <div className="w-full relative py-12 mt-0 transition-all duration-500 ease-in-out transform opacity-0 translate-y-4 animate-fadeIn overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 z-0">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M0 40V0h40" fill="none" stroke="#4B5563" strokeOpacity="0.1" strokeWidth="1" />
                </pattern>
                <pattern id="circles" width="60" height="60" patternUnits="userSpaceOnUse">
                  <circle cx="30" cy="30" r="1.5" fill="#3B82F6" fillOpacity="0.1" />
                </pattern>
                <linearGradient id="fade" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#EFF6FF', stopOpacity: 0.9 }} />
                  <stop offset="100%" style={{ stopColor: '#F3F4F6', stopOpacity: 0.9 }} />
                </linearGradient>
              </defs>
              <rect width="100%" height="100%" fill="url(#fade)" />
              <rect width="100%" height="100%" fill="url(#grid)" />
              <rect width="100%" height="100%" fill="url(#circles)" />
            </svg>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {/* Vision Card */}
              <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 relative overflow-hidden group">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-400/10 transform rotate-12 translate-x-8 -translate-y-8 transition-transform duration-300 group-hover:rotate-45"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-green-400/10 transform -rotate-12 -translate-x-8 translate-y-8 transition-transform duration-300 group-hover:-rotate-45"></div>
                <div className="relative z-10">
                  <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                    <span className="bg-blue-100 p-2 rounded-lg mr-3">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </span>
                    Our Vision
                  </h2>
                  <p className="text-gray-600 mb-6">
                    To transform Andhra Pradesh into a model state for sustainable waste management and sanitation, 
                    setting new standards in cleanliness and environmental stewardship.
                  </p>
                  <ul className="space-y-3">
                    {visionPoints.map((point, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Mission Card */}
              <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 relative overflow-hidden group">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-green-400/10 transform rotate-12 translate-x-8 -translate-y-8 transition-transform duration-300 group-hover:rotate-45"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-400/10 transform -rotate-12 -translate-x-8 translate-y-8 transition-transform duration-300 group-hover:-rotate-45"></div>
                <div className="relative z-10">
                  <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                    <span className="bg-green-100 p-2 rounded-lg mr-3">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2v16z" />
                      </svg>
                    </span>
                    Our Mission
                  </h2>
                  <p className="text-gray-600 mb-6">
                    To implement comprehensive and sustainable waste management solutions while fostering 
                    community engagement and environmental consciousness.
                  </p>
                  <ul className="space-y-3">
                    {missionPoints.map((point, index) => (
                      <li key={index} className="flex items-center text-gray-700">
                        <Check className="w-5 h-5 text-blue-500 mr-2 flex-shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Objectives Section with white background - Full Width */}
        <div className="w-full py-12 transition-all duration-500 ease-in-out transform opacity-0 translate-y-4 animate-fadeInDelayed">
          <div className="container mx-auto px-4">
            <div className="space-y-8 objectives-container">
              {/* Top Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                {topRowObjectives.map((objective, index) => (
                  <div key={index} className="relative">
                    <div className="objective-card bg-white rounded-lg shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-all duration-300">
                      <div className="flex items-center mb-4">
                        {objective.icon}
                        <h3 className="text-xl font-semibold ml-3">{objective.title}</h3>
                      </div>
                      <p className="text-gray-600">{objective.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Middle Row with SAC Logo */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center relative">
                {/* Left Card */}
                <div className="relative">
                  <div className="objective-card bg-white rounded-lg shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-all duration-300">
                    <div className="flex items-center mb-4">
                      {middleRowObjectives[0].icon}
                      <h3 className="text-xl font-semibold ml-3">{middleRowObjectives[0].title}</h3>
                    </div>
                    <p className="text-gray-600">{middleRowObjectives[0].description}</p>
                  </div>
                </div>

                {/* Center SAC Logo with Lines */}
                <div className="flex justify-center relative">
                  <div className="relative">
                    {/* Outer border circle */}
                    <div className="absolute -inset-3 rounded-full border-2 border-blue-500"></div>
                    {/* Main circle */}
                    <div className="sac-logo w-48 h-48 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-xl transform hover:scale-105 transition-transform duration-300">
                      <div className="text-center text-white px-4">
                        <p className="text-lg font-bold leading-tight">Commissioner & Director of Municipal Administration</p>
                      </div>
                    </div>
                  </div>
                  {/* Connecting Lines */}
                  <div className="connecting-line line-top-1" />
                  <div className="connecting-line line-top-2" />
                  <div className="connecting-line line-top-3" />
                  <div className="connecting-line line-middle-1" />
                  <div className="connecting-line line-middle-2" />
                  <div className="connecting-line line-bottom-1" />
                  <div className="connecting-line line-bottom-2" />
                  <div className="connecting-line line-bottom-3" />
                </div>

                {/* Right Card */}
                <div className="relative">
                  <div className="objective-card bg-white rounded-lg shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-all duration-300">
                    <div className="flex items-center mb-4">
                      {middleRowObjectives[1].icon}
                      <h3 className="text-xl font-semibold ml-3">{middleRowObjectives[1].title}</h3>
                    </div>
                    <p className="text-gray-600">{middleRowObjectives[1].description}</p>
                  </div>
                </div>
              </div>

              {/* Bottom Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                {bottomRowObjectives.map((objective, index) => (
                  <div key={index} className="relative">
                    <div className="objective-card bg-white rounded-lg shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-all duration-300">
                      <div className="flex items-center mb-4">
                        {objective.icon}
                        <h3 className="text-xl font-semibold ml-3">{objective.title}</h3>
                      </div>
                      <p className="text-gray-600">{objective.description}</p>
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
