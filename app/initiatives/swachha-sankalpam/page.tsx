'use client'

import { Scroll, Check, Award, Trash2, Users, Building2, Calendar, Target, ArrowUpRight } from 'lucide-react'
import { PageHeader } from '../../../components/common'
import '../../../styles/initiatives.css'

export default function SwachhaSankalpamPage() {
  const objectives = [
    "Achieve 100% source segregation in all ULBs",
    "Enhance door-to-door collection efficiency",
    "Improve processing and disposal of waste",
    "Strengthen public participation in cleanliness"
  ]

  const components = [
    {
      icon: <Trash2 className="w-6 h-6 text-orange-600" />,
      title: "Waste Management",
      points: [
        "Source segregation",
        "Door-to-door collection",
        "Waste processing",
        "Scientific disposal"
      ]
    },
    {
      icon: <Users className="w-6 h-6 text-blue-600" />,
      title: "Public Participation",
      points: [
        "Community engagement",
        "Awareness campaigns",
        "Citizen feedback",
        "Local initiatives"
      ]
    },
    {
      icon: <Building2 className="w-6 h-6 text-purple-600" />,
      title: "Infrastructure",
      points: [
        "Processing facilities",
        "Collection vehicles",
        "Transfer stations",
        "Sanitation equipment"
      ]
    }
  ]

  const activities = [
    {
      icon: <Calendar className="w-6 h-6 text-green-600" />,
      title: "Daily Activities",
      points: [
        "Door-to-door collection",
        "Street sweeping",
        "Waste transportation",
        "Public area cleaning"
      ]
    },
    {
      icon: <Calendar className="w-6 h-6 text-blue-600" />,
      title: "Weekly Activities",
      points: [
        "Special drives",
        "Community meetings",
        "Progress review",
        "Area inspections"
      ]
    },
    {
      icon: <Calendar className="w-6 h-6 text-purple-600" />,
      title: "Monthly Activities",
      points: [
        "Performance evaluation",
        "Stakeholder meetings",
        "Training programs",
        "Recognition events"
      ]
    }
  ]

  const outcomes = [
    {
      icon: <Target className="w-6 h-6 text-green-600" />,
      text: "Improved cleanliness in urban areas"
    },
    {
      icon: <Users className="w-6 h-6 text-blue-600" />,
      text: "Enhanced public awareness and participation"
    },
    {
      icon: <Trash2 className="w-6 h-6 text-orange-600" />,
      text: "Better waste management practices"
    },
    {
      icon: <ArrowUpRight className="w-6 h-6 text-purple-600" />,
      text: "Reduced environmental impact"
    },
    {
      icon: <Building2 className="w-6 h-6 text-indigo-600" />,
      text: "Strengthened municipal services"
    },
    {
      icon: <Award className="w-6 h-6 text-pink-600" />,
      text: "Improved public health conditions"
    }
  ]

  return (
    <div className="min-h-screen bg-white custom-scrollbar">
      <PageHeader
        title="Swachha Sankalpam"
        icon={Award}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Initiatives', href: '/initiatives' },
          { label: 'Swachha Sankalpam' }
        ]}
      />
      <main className="container mx-auto px-4 py-8">
        {/* Introduction */}
        <div className="mt-8 prose max-w-none section-fade-in">
          <p className="text-lg text-gray-700 leading-relaxed">
            Swachha Sankalpam is a comprehensive cleanliness initiative aimed at transforming urban areas 
            in Andhra Pradesh through improved waste management practices, enhanced public participation, 
            and strengthened municipal services. The program focuses on achieving sustainable cleanliness 
            through systematic implementation and community engagement.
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

        {/* Activities */}
        <section className="mt-12 section-fade-in">
          <div className="glass-card p-8 rounded-xl backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
              <span className="bg-gradient-to-r from-blue-600 to-green-600 h-8 w-1 rounded-full mr-4"></span>
              Implementation Activities
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {activities.map((activity, index) => {
                const gradientColors = index === 0 
                  ? "from-green-50 to-green-100" 
                  : index === 1 
                    ? "from-blue-50 to-blue-100" 
                    : "from-purple-50 to-purple-100";
                
                return (
                  <div key={index} 
                    className="hover-card p-6 bg-white shadow-lg rounded-xl border-2 border-blue-100/60 hover:border-blue-400 transition-all duration-300"
                  >
                    <h3 className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-3">
                      <span className={`bg-gradient-to-br ${gradientColors} p-2 rounded-lg`}>
                        {activity.icon}
                      </span>
                      {activity.title}
                    </h3>
                    <ul className="space-y-3">
                      {activity.points.map((point, pointIndex) => (
                        <li key={pointIndex} className="flex items-start gap-3 animate-list-item">
                          <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0 animate-icon" />
                          <span className="text-gray-700">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Outcomes */}
        <section className="mt-12 mb-8 section-fade-in">
          <div className="glass-card p-8 rounded-xl backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
              <span className="bg-gradient-to-r from-blue-600 to-green-600 h-8 w-1 rounded-full mr-4"></span>
              Expected Outcomes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {outcomes.map((outcome, index) => (
                <div key={index} 
                  className="hover-card p-6 bg-gradient-to-br from-white to-blue-50 shadow-lg rounded-xl border-2 border-blue-100 hover:border-blue-300 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 bg-gradient-to-br from-blue-50 to-green-50 p-2 rounded-lg">
                      {outcome.icon}
                    </div>
                    <p className="text-gray-700 font-medium mt-1">{outcome.text}</p>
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
