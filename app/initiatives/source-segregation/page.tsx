'use client'

import { Recycle, Check, SplitSquareHorizontal, Leaf, Trash2, Users, BarChart3, Scale } from 'lucide-react'
import { PageHeader } from '../../../components/common'
import '../../../styles/initiatives.css'

export default function SourceSegregationPage() {
  const wasteCategories = [
    {
      icon: <Leaf className="w-6 h-6 text-green-600" />,
      title: "Wet Waste",
      description: "Biodegradable waste that can be composted or processed into biogas.",
      points: [
        "Kitchen waste",
        "Food leftovers",
        "Garden waste",
        "Biodegradable waste",
        "Food processing waste"
      ]
    },
    {
      icon: <Recycle className="w-6 h-6 text-blue-600" />,
      title: "Dry Waste",
      description: "Non-biodegradable waste that can be recycled or processed.",
      points: [
        "Paper and cardboard",
        "Plastic items",
        "Glass and metal",
        "Textile waste",
        "Packaging materials"
      ]
    },
    {
      icon: <Trash2 className="w-6 h-6 text-red-600" />,
      title: "Hazardous Waste",
      description: "Waste that requires special handling and disposal methods.",
      points: [
        "Batteries",
        "E-waste",
        "Medical waste",
        "Chemical containers",
        "Industrial waste"
      ]
    }
  ]

  const implementationSteps = [
    {
      icon: <Users className="w-6 h-6 text-blue-600" />,
      title: "Public Awareness",
      description: "Comprehensive awareness campaigns about waste segregation methods and benefits.",
      points: [
        "Door-to-door campaigns",
        "Community workshops",
        "School programs",
        "Social media outreach",
        "Information materials"
      ]
    },
    {
      icon: <Scale className="w-6 h-6 text-blue-600" />,
      title: "Infrastructure Setup",
      description: "Development of necessary infrastructure for segregated waste collection and processing.",
      points: [
        "Segregated bins distribution",
        "Collection vehicles",
        "Transfer stations",
        "Processing facilities",
        "Storage systems"
      ]
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-blue-600" />,
      title: "Collection System",
      description: "Organized system for collecting different types of waste separately.",
      points: [
        "Scheduled collection days",
        "Route optimization",
        "Trained personnel",
        "Quality checks",
        "Record keeping"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-white custom-scrollbar">
      <PageHeader
        title="Source Segregation"
        icon={SplitSquareHorizontal}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Initiatives', href: '/initiatives' },
          { label: 'Source Segregation' }
        ]}
      />
      
      <main className="container mx-auto px-4 py-8">
        {/* Introduction */}
        <div className="mt-8 prose max-w-none section-fade-in">
          <p className="text-lg text-gray-700 leading-relaxed">
            The 100% Source Segregation initiative aims to ensure complete segregation of waste at source into different 
            categories, enabling efficient recycling and waste processing while reducing the burden on landfills. This 
            initiative is crucial for sustainable waste management and environmental protection.
          </p>
          <div className="decorative-line my-8"></div>
        </div>

        {/* Waste Categories */}
        <section className="mt-12 section-fade-in">
          <div className="glass-card p-8 rounded-xl backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
              <span className="bg-gradient-to-r from-blue-600 to-green-600 h-8 w-1 rounded-full mr-4"></span>
              Waste Categories
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {wasteCategories.map((category, index) => {
                let cardStyles = "";
                let iconBgStyles = "";
                let iconTextColor = "";
                
                if (category.title === "Wet Waste") {
                  cardStyles = "border-green-200 hover:border-green-400 bg-gradient-to-br from-white to-green-50";
                  iconBgStyles = "bg-gradient-to-br from-green-50 to-green-100";
                  iconTextColor = "text-green-600";
                } else if (category.title === "Dry Waste") {
                  cardStyles = "border-blue-200 hover:border-blue-400 bg-gradient-to-br from-white to-blue-50";
                  iconBgStyles = "bg-gradient-to-br from-blue-50 to-blue-100";
                  iconTextColor = "text-blue-600";
                } else {
                  cardStyles = "border-red-200 hover:border-red-400 bg-gradient-to-br from-white to-red-50";
                  iconBgStyles = "bg-gradient-to-br from-red-50 to-red-100";
                  iconTextColor = "text-red-600";
                }

                return (
                  <div key={index} 
                    className={`hover-card p-6 shadow-lg rounded-xl border-2 transition-all duration-300 ${cardStyles}`}
                  >
                    <h3 className={`text-xl font-semibold mb-4 flex items-center gap-3 ${iconTextColor}`}>
                      <span className={`p-2 rounded-lg ${iconBgStyles}`}>
                        {category.icon}
                      </span>
                      {category.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{category.description}</p>
                    <ul className="space-y-3">
                      {category.points.map((point, pointIndex) => (
                        <li key={pointIndex} className="flex items-start gap-3 animate-list-item">
                          <Check className={`w-5 h-5 mt-1 flex-shrink-0 animate-icon ${iconTextColor}`} />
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

        {/* Implementation Steps */}
        <section className="mt-12 section-fade-in">
          <div className="glass-card p-8 rounded-xl backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
              <span className="bg-gradient-to-r from-blue-600 to-green-600 h-8 w-1 rounded-full mr-4"></span>
              Implementation Strategy
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {implementationSteps.map((step, index) => (
                <div key={index} 
                  className="hover-card p-6 bg-white shadow-lg rounded-xl border-2 border-blue-100/60 hover:border-blue-400 transition-all duration-300"
                >
                  <h3 className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-3">
                    <span className="bg-gradient-to-br from-blue-50 to-green-50 p-2 rounded-lg">
                      {step.icon}
                    </span>
                    {step.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{step.description}</p>
                  <ul className="space-y-3">
                    {step.points.map((point, pointIndex) => (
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
              Benefits of Source Segregation
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="hover-card p-6 bg-white shadow-lg rounded-xl border-2 border-blue-100/60 hover:border-blue-400 transition-all duration-300">
                <h3 className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-to-br from-blue-50 to-green-50 p-2 rounded-lg">
                    <Leaf className="w-6 h-6 text-green-600" />
                  </span>
                  Environmental Benefits
                </h3>
                <ul className="space-y-3">
                  {[
                    "Reduced landfill burden",
                    "Higher recycling rates",
                    "Lower pollution levels",
                    "Resource conservation",
                    "Improved soil quality"
                  ].map((point, index) => (
                    <li key={index} className="flex items-start gap-3 animate-list-item">
                      <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0 animate-icon" />
                      <span className="text-gray-700">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="hover-card p-6 bg-white shadow-lg rounded-xl border-2 border-blue-100/60 hover:border-blue-400 transition-all duration-300">
                <h3 className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-to-br from-blue-50 to-green-50 p-2 rounded-lg">
                    <BarChart3 className="w-6 h-6 text-blue-600" />
                  </span>
                  Economic Benefits
                </h3>
                <ul className="space-y-3">
                  {[
                    "Reduced waste management costs",
                    "Income from recyclables",
                    "Job creation opportunities",
                    "Sustainable resource utilization",
                    "Lower environmental cleanup costs"
                  ].map((point, index) => (
                    <li key={index} className="flex items-start gap-3 animate-list-item">
                      <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0 animate-icon" />
                      <span className="text-gray-700">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
