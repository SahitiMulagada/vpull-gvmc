'use client'

import { Recycle, Check } from 'lucide-react'
import { PageHeader } from '../../../components/common'
import '../../../styles/initiatives.css'

export default function PlasticFreeAPPage() {
  const objectives = [
    "Eliminate single-use plastics across the state",
    "Promote eco-friendly alternatives to plastic",
    "Create awareness about plastic pollution",
    "Implement effective waste management practices"
  ]

  const components = [
    {
      title: "Policy Implementation",
      points: [
        "Ban on single-use plastics",
        "Enforcement mechanisms",
        "Penalties for violations",
        "Regular monitoring"
      ]
    },
    {
      title: "Alternative Solutions",
      points: [
        "Eco-friendly packaging",
        "Cloth bags promotion",
        "Biodegradable products",
        "Reusable containers"
      ]
    },
    {
      title: "Public Engagement",
      points: [
        "Community awareness",
        "School programs",
        "Business partnerships",
        "Local initiatives"
      ]
    }
  ]

  const guidelines = [
    "Complete ban on single-use plastic items",
    "Promotion of alternative packaging materials",
    "Support for eco-friendly industries",
    "Regular monitoring and enforcement",
    "Community participation in implementation",
    "Recognition of plastic-free establishments"
  ]

  const impacts = [
    {
      title: "Environmental Benefits",
      points: [
        "Reduced plastic pollution",
        "Cleaner water bodies",
        "Protected marine life",
        "Improved soil quality"
      ]
    },
    {
      title: "Economic Benefits",
      points: [
        "Growth of eco-friendly industries",
        "Job creation in alternatives",
        "Reduced cleanup costs",
        "Tourism promotion"
      ]
    },
    {
      title: "Social Benefits",
      points: [
        "Better public health",
        "Enhanced civic sense",
        "Community engagement",
        "Sustainable lifestyle"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-white custom-scrollbar">
      <PageHeader
        title="Plastic Free AP"
        icon={Recycle}
        breadcrumbItems={[
          { label: 'Home' },
          { label: 'Initiatives' },
          { label: 'Plastic Free AP' }
        ]}
      />
      
      <main className="container mx-auto px-4 py-8">
        {/* Introduction */}
        <div className="mt-8 prose max-w-none section-fade-in">
          <p className="text-lg text-gray-700 leading-relaxed">
            Plastic Free Andhra Pradesh is a comprehensive initiative aimed at eliminating single-use 
            plastics and promoting eco-friendly alternatives across the state. This program focuses on 
            creating a sustainable and environmentally conscious society through policy implementation, 
            community engagement, and innovative solutions.
          </p>
          <div className="decorative-line my-8"></div>
        </div>

        {/* Objectives Section */}
        <section className="mt-12 gradient-bg p-8 rounded-2xl section-fade-in relative">
          {/* Floating Plastic Items */}
          <div className="floating-items-container">
            {/* Water Bottle */}
            <div className="floating-item">
              <svg className="plastic-item bottle" viewBox="0 0 24 60">
                <path d="M10,0 h4 v4 c0,1 3,1 3,2 v2 c0,1 -3,1 -3,2 v44 c0,2 -4,2 -4,0 v-44 c0,-1 -3,-1 -3,-2 v-2 c0,-1 3,-1 3,-2 z M10,4 h4 M10,8 h4" />
              </svg>
            </div>
            {/* Shopping Bag */}
            <div className="floating-item">
              <svg className="plastic-item bag" viewBox="0 0 50 60">
                <path d="M5,15 h40 l5,40 h-50 l5,-40 z M15,15 c0,-8 20,-8 20,0" />
              </svg>
            </div>
            {/* Disposable Plate */}
            <div className="floating-item">
              <svg className="plastic-item plate" viewBox="0 0 50 50">
                <ellipse cx="25" cy="25" rx="23" ry="23" />
                <ellipse cx="25" cy="25" rx="18" ry="18" fill="none" stroke="currentColor" />
              </svg>
            </div>
            {/* Cup */}
            <div className="floating-item">
              <svg className="plastic-item cup" viewBox="0 0 40 45">
                <path d="M5,0 h30 l-3,40 h-24 l-3,-40 z M5,5 h30 M38,5 c0,0 7,5 7,10 c0,5 -7,10 -7,10" />
              </svg>
            </div>
            {/* Food Container */}
            <div className="floating-item">
              <svg className="plastic-item container" viewBox="0 0 55 40">
                <path d="M5,10 h45 v25 c0,3 -45,3 -45,0 z M5,10 v-5 h45 v5" />
              </svg>
            </div>
            {/* Repeat items for more density */}
            <div className="floating-item">
              <svg className="plastic-item bottle" viewBox="0 0 24 60">
                <path d="M10,0 h4 v4 c0,1 3,1 3,2 v2 c0,1 -3,1 -3,2 v44 c0,2 -4,2 -4,0 v-44 c0,-1 -3,-1 -3,-2 v-2 c0,-1 3,-1 3,-2 z M10,4 h4 M10,8 h4" />
              </svg>
            </div>
            <div className="floating-item">
              <svg className="plastic-item plate" viewBox="0 0 50 50">
                <ellipse cx="25" cy="25" rx="23" ry="23" />
                <ellipse cx="25" cy="25" rx="18" ry="18" fill="none" stroke="currentColor" />
              </svg>
            </div>
            <div className="floating-item">
              <svg className="plastic-item bag" viewBox="0 0 50 60">
                <path d="M5,15 h40 l5,40 h-50 l5,-40 z M15,15 c0,-8 20,-8 20,0" />
              </svg>
            </div>
            <div className="floating-item">
              <svg className="plastic-item container" viewBox="0 0 55 40">
                <path d="M5,10 h45 v25 c0,3 -45,3 -45,0 z M5,10 v-5 h45 v5" />
              </svg>
            </div>
            <div className="floating-item">
              <svg className="plastic-item cup" viewBox="0 0 40 45">
                <path d="M5,0 h30 l-3,40 h-24 l-3,-40 z M5,5 h30 M38,5 c0,0 7,5 7,10 c0,5 -7,10 -7,10" />
              </svg>
            </div>
            {/* Add more items for even more density */}
            <div className="floating-item">
              <svg className="plastic-item bottle" viewBox="0 0 24 60">
                <path d="M10,0 h4 v4 c0,1 3,1 3,2 v2 c0,1 -3,1 -3,2 v44 c0,2 -4,2 -4,0 v-44 c0,-1 -3,-1 -3,-2 v-2 c0,-1 3,-1 3,-2 z M10,4 h4 M10,8 h4" />
              </svg>
            </div>
            <div className="floating-item">
              <svg className="plastic-item bag" viewBox="0 0 50 60">
                <path d="M5,15 h40 l5,40 h-50 l5,-40 z M15,15 c0,-8 20,-8 20,0" />
              </svg>
            </div>
            <div className="floating-item">
              <svg className="plastic-item plate" viewBox="0 0 50 50">
                <ellipse cx="25" cy="25" rx="23" ry="23" />
                <ellipse cx="25" cy="25" rx="18" ry="18" fill="none" stroke="currentColor" />
              </svg>
            </div>
            <div className="floating-item">
              <svg className="plastic-item cup" viewBox="0 0 40 45">
                <path d="M5,0 h30 l-3,40 h-24 l-3,-40 z M5,5 h30 M38,5 c0,0 7,5 7,10 c0,5 -7,10 -7,10" />
              </svg>
            </div>
            <div className="floating-item">
              <svg className="plastic-item container" viewBox="0 0 55 40">
                <path d="M5,10 h45 v25 c0,3 -45,3 -45,0 z M5,10 v-5 h45 v5" />
              </svg>
            </div>
          </div>

          {/* Content */}
          <div className="objectives-content">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Key Objectives</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {objectives.map((objective, index) => (
                <div key={index} className="glass-card p-4 rounded-lg animate-list-item">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0 animate-icon" />
                    <p className="text-gray-700">{objective}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Components Grid */}
        <section className="mt-12 section-fade-in">
          <div className="glass-card p-8 rounded-xl backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
              <span className="bg-gradient-to-r from-blue-600 to-green-600 h-8 w-1 rounded-full mr-4"></span>
              Implementation Components
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {components.map((component, index) => (
                <div key={index} 
                  className="hover-card p-6 bg-white shadow-lg rounded-xl border-2 border-blue-100/60 hover:border-blue-400 transition-all duration-300"
                >
                  <h3 className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-3">
                    <span className="bg-gradient-to-br from-blue-50 to-green-50 p-2 rounded-lg">
                      <Check className="w-6 h-6 text-blue-500" />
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

        {/* Guidelines Section */}
        <section className="mt-12 gradient-bg p-8 rounded-2xl section-fade-in relative">
          {/* Floating Plastic Items */}
          <div className="floating-items-container">
            {/* Water Bottle */}
            <div className="floating-item">
              <svg className="plastic-item bottle" viewBox="0 0 24 60">
                <path d="M10,0 h4 v4 c0,1 3,1 3,2 v2 c0,1 -3,1 -3,2 v44 c0,2 -4,2 -4,0 v-44 c0,-1 -3,-1 -3,-2 v-2 c0,-1 3,-1 3,-2 z M10,4 h4 M10,8 h4" />
              </svg>
            </div>
            {/* Shopping Bag */}
            <div className="floating-item">
              <svg className="plastic-item bag" viewBox="0 0 50 60">
                <path d="M5,15 h40 l5,40 h-50 l5,-40 z M15,15 c0,-8 20,-8 20,0" />
              </svg>
            </div>
            {/* Disposable Plate */}
            <div className="floating-item">
              <svg className="plastic-item plate" viewBox="0 0 50 50">
                <ellipse cx="25" cy="25" rx="23" ry="23" />
                <ellipse cx="25" cy="25" rx="18" ry="18" fill="none" stroke="currentColor" />
              </svg>
            </div>
            {/* Cup */}
            <div className="floating-item">
              <svg className="plastic-item cup" viewBox="0 0 40 45">
                <path d="M5,0 h30 l-3,40 h-24 l-3,-40 z M5,5 h30 M38,5 c0,0 7,5 7,10 c0,5 -7,10 -7,10" />
              </svg>
            </div>
            {/* Food Container */}
            <div className="floating-item">
              <svg className="plastic-item container" viewBox="0 0 55 40">
                <path d="M5,10 h45 v25 c0,3 -45,3 -45,0 z M5,10 v-5 h45 v5" />
              </svg>
            </div>
            {/* Repeat items for more density */}
            <div className="floating-item">
              <svg className="plastic-item bottle" viewBox="0 0 24 60">
                <path d="M10,0 h4 v4 c0,1 3,1 3,2 v2 c0,1 -3,1 -3,2 v44 c0,2 -4,2 -4,0 v-44 c0,-1 -3,-1 -3,-2 v-2 c0,-1 3,-1 3,-2 z M10,4 h4 M10,8 h4" />
              </svg>
            </div>
            <div className="floating-item">
              <svg className="plastic-item plate" viewBox="0 0 50 50">
                <ellipse cx="25" cy="25" rx="23" ry="23" />
                <ellipse cx="25" cy="25" rx="18" ry="18" fill="none" stroke="currentColor" />
              </svg>
            </div>
            <div className="floating-item">
              <svg className="plastic-item bag" viewBox="0 0 50 60">
                <path d="M5,15 h40 l5,40 h-50 l5,-40 z M15,15 c0,-8 20,-8 20,0" />
              </svg>
            </div>
            <div className="floating-item">
              <svg className="plastic-item container" viewBox="0 0 55 40">
                <path d="M5,10 h45 v25 c0,3 -45,3 -45,0 z M5,10 v-5 h45 v5" />
              </svg>
            </div>
            <div className="floating-item">
              <svg className="plastic-item cup" viewBox="0 0 40 45">
                <path d="M5,0 h30 l-3,40 h-24 l-3,-40 z M5,5 h30 M38,5 c0,0 7,5 7,10 c0,5 -7,10 -7,10" />
              </svg>
            </div>
            {/* Add more items for even more density */}
            <div className="floating-item">
              <svg className="plastic-item bottle" viewBox="0 0 24 60">
                <path d="M10,0 h4 v4 c0,1 3,1 3,2 v2 c0,1 -3,1 -3,2 v44 c0,2 -4,2 -4,0 v-44 c0,-1 -3,-1 -3,-2 v-2 c0,-1 3,-1 3,-2 z M10,4 h4 M10,8 h4" />
              </svg>
            </div>
            <div className="floating-item">
              <svg className="plastic-item bag" viewBox="0 0 50 60">
                <path d="M5,15 h40 l5,40 h-50 l5,-40 z M15,15 c0,-8 20,-8 20,0" />
              </svg>
            </div>
            <div className="floating-item">
              <svg className="plastic-item plate" viewBox="0 0 50 50">
                <ellipse cx="25" cy="25" rx="23" ry="23" />
                <ellipse cx="25" cy="25" rx="18" ry="18" fill="none" stroke="currentColor" />
              </svg>
            </div>
            <div className="floating-item">
              <svg className="plastic-item cup" viewBox="0 0 40 45">
                <path d="M5,0 h30 l-3,40 h-24 l-3,-40 z M5,5 h30 M38,5 c0,0 7,5 7,10 c0,5 -7,10 -7,10" />
              </svg>
            </div>
            <div className="floating-item">
              <svg className="plastic-item container" viewBox="0 0 55 40">
                <path d="M5,10 h45 v25 c0,3 -45,3 -45,0 z M5,10 v-5 h45 v5" />
              </svg>
            </div>
          </div>

          {/* Content */}
          <div className="objectives-content">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Implementation Guidelines</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {guidelines.map((guideline, index) => (
                <div key={index} className="glass-card p-4 rounded-lg animate-list-item">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0 animate-icon" />
                    <p className="text-gray-700">{guideline}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="mt-12 mb-8 section-fade-in">
          <div className="glass-card p-8 rounded-xl backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
              <span className="bg-gradient-to-r from-blue-600 to-green-600 h-8 w-1 rounded-full mr-4"></span>
              Expected Impact
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {impacts.map((impact, index) => (
                <div key={index} 
                  className="hover-card p-6 bg-white shadow-lg rounded-xl border-2 border-blue-100/60 hover:border-blue-400 transition-all duration-300"
                >
                  <h3 className="text-xl font-semibold text-blue-600 mb-4 flex items-center gap-3">
                    <span className="bg-gradient-to-br from-blue-50 to-green-50 p-2 rounded-lg">
                      <Check className="w-6 h-6 text-blue-500" />
                    </span>
                    {impact.title}
                  </h3>
                  <ul className="space-y-3">
                    {impact.points.map((point, pointIndex) => (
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
      </main>
    </div>
  )
}
