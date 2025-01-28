'use client'

import { Star, Check, Building2, Users, Lightbulb, Target, TreePine, Heart, Brain, Trophy, Sparkles, LineChart } from 'lucide-react'
import { PageHeader } from '../../../components/common'
import '../../../styles/initiatives.css'

export default function CleanAPPage() {
  const objectives = [
    "Transform cities into clean and livable spaces",
    "Promote citizen participation in cleanliness",
    "Implement sustainable waste management practices",
    "Create awareness about cleanliness and hygiene"
  ]

  const components = [
    {
      icon: <TreePine className="w-6 h-6 text-green-600" />,
      title: "Clean Cities",
      points: [
        "Regular cleaning drives",
        "Beautification projects",
        "Waste management",
        "Green spaces"
      ]
    },
    {
      icon: <Users className="w-6 h-6 text-blue-600" />,
      title: "Public Participation",
      points: [
        "Community involvement",
        "Volunteer programs",
        "Citizen feedback",
        "Recognition system"
      ]
    },
    {
      icon: <Building2 className="w-6 h-6 text-purple-600" />,
      title: "Infrastructure",
      points: [
        "Modern equipment",
        "Smart solutions",
        "Processing facilities",
        "Monitoring systems"
      ]
    }
  ]

  const strategies = [
    {
      icon: <Target className="w-6 h-6 text-blue-600" />,
      title: "Implementation",
      points: [
        "Ward-wise planning",
        "Regular monitoring",
        "Performance tracking",
        "Resource allocation"
      ]
    },
    {
      icon: <Heart className="w-6 h-6 text-pink-600" />,
      title: "Engagement",
      points: [
        "Public awareness",
        "School programs",
        "Business participation",
        "Community events"
      ]
    },
    {
      icon: <Brain className="w-6 h-6 text-purple-600" />,
      title: "Innovation",
      points: [
        "Smart solutions",
        "Best practices",
        "Technology adoption",
        "Creative approaches"
      ]
    }
  ]

  const benefits = [
    {
      icon: <Sparkles className="w-6 h-6 text-yellow-600" />,
      text: "Improved urban environment and aesthetics"
    },
    {
      icon: <Heart className="w-6 h-6 text-pink-600" />,
      text: "Enhanced quality of life for citizens"
    },
    {
      icon: <Building2 className="w-6 h-6 text-blue-600" />,
      text: "Better public health conditions"
    },
    {
      icon: <Trophy className="w-6 h-6 text-orange-600" />,
      text: "Increased tourism potential"
    },
    {
      icon: <Users className="w-6 h-6 text-indigo-600" />,
      text: "Stronger community engagement"
    },
    {
      icon: <LineChart className="w-6 h-6 text-green-600" />,
      text: "Sustainable waste management practices"
    }
  ]

  return (
    <div className="min-h-screen bg-white custom-scrollbar">
      <PageHeader
        title="Clean Andhra Pradesh"
        icon={Star}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Initiatives', href: '/initiatives' },
          { label: 'Clean Andhra Pradesh' }
        ]}
      />
      
      <main className="container mx-auto px-4 py-8">
        {/* Introduction */}
        <div className="mt-8 prose max-w-none section-fade-in">
          <p className="text-lg text-gray-700 leading-relaxed">
            Clean Andhra Pradesh (CLAP) is a comprehensive initiative aimed at transforming cities 
            across the state into clean, green, and livable spaces. The program emphasizes public 
            participation, sustainable practices, and innovative solutions to achieve lasting 
            cleanliness in urban areas.
          </p>
          <div className="decorative-line my-8"></div>
        </div>

        {/* Objectives */}
        <section className="mt-12 section-fade-in">
          <div className="glass-card p-8 rounded-xl backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
              <span className="bg-gradient-to-r from-blue-600 to-green-600 h-8 w-1 rounded-full mr-4"></span>
              Key Objectives
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {objectives.map((objective, index) => (
                <div key={index} 
                  className="hover-card p-6 bg-gradient-to-br from-white to-blue-50 shadow-lg rounded-xl border-2 border-blue-100 hover:border-blue-300 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-gray-700 font-medium">{objective}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Components */}
        <section className="mt-12 section-fade-in">
          <div className="glass-card p-8 rounded-xl backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
              <span className="bg-gradient-to-r from-blue-600 to-green-600 h-8 w-1 rounded-full mr-4"></span>
              Key Components
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {components.map((component, index) => (
                <div key={index} 
                  className="hover-card p-6 bg-white shadow-lg rounded-xl border-2 border-blue-100/60 hover:border-blue-400 transition-all duration-300"
                >
                  <h3 className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-3">
                    <span className="bg-gradient-to-br from-blue-50 to-green-50 p-2 rounded-lg">
                      {component.icon}
                    </span>
                    {component.title}
                  </h3>
                  <ul className="space-y-3">
                    {component.points.map((point, pointIndex) => (
                      <li key={pointIndex} className="flex items-start gap-3 animate-list-item">
                        <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0 animate-icon" />
                        <span className="text-gray-700">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Strategies */}
        <section className="mt-12 section-fade-in">
          <div className="glass-card p-8 rounded-xl backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
              <span className="bg-gradient-to-r from-blue-600 to-green-600 h-8 w-1 rounded-full mr-4"></span>
              Implementation Strategies
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {strategies.map((strategy, index) => (
                <div key={index} 
                  className="hover-card p-6 bg-white shadow-lg rounded-xl border-2 border-blue-100/60 hover:border-blue-400 transition-all duration-300"
                >
                  <h3 className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-3">
                    <span className="bg-gradient-to-br from-blue-50 to-green-50 p-2 rounded-lg">
                      {strategy.icon}
                    </span>
                    {strategy.title}
                  </h3>
                  <ul className="space-y-3">
                    {strategy.points.map((point, pointIndex) => (
                      <li key={pointIndex} className="flex items-start gap-3 animate-list-item">
                        <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0 animate-icon" />
                        <span className="text-gray-700">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="mt-12 mb-8 section-fade-in">
          <div className="glass-card p-8 rounded-xl backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
              <span className="bg-gradient-to-r from-blue-600 to-green-600 h-8 w-1 rounded-full mr-4"></span>
              Expected Benefits
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} 
                  className="hover-card p-6 bg-gradient-to-br from-white to-blue-50 shadow-lg rounded-xl border-2 border-blue-100 hover:border-blue-300 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 bg-gradient-to-br from-blue-50 to-green-50 p-2 rounded-lg">
                      {benefit.icon}
                    </div>
                    <p className="text-gray-700 font-medium mt-1">{benefit.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
