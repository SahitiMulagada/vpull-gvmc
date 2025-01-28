'use client'

import { Award, Check, Star, Building2, Droplets, Users, BarChart3, Target, Workflow, Gauge } from 'lucide-react'
import PageHeader from '../../../components/common/page-header'

export default function ODFPlusPlusPage() {
  const keyComponents = [
    {
      icon: <Building2 className="w-6 h-6 text-blue-600" />,
      title: "Infrastructure Development",
      description: "Comprehensive toilet access and maintenance systems for all citizens.",
      points: [
        "Individual household toilets",
        "Community toilets",
        "Public toilets",
        "Mobile toilets",
        "Regular maintenance protocols"
      ]
    },
    {
      icon: <Droplets className="w-6 h-6 text-green-600" />,
      title: "Waste Management",
      description: "Complete faecal sludge and sewage management system.",
      points: [
        "Faecal sludge treatment",
        "Sewage treatment plants",
        "Scientific disposal methods",
        "Regular maintenance",
        "Treatment monitoring"
      ]
    },
    {
      icon: <Users className="w-6 h-6 text-purple-600" />,
      title: "Community Engagement",
      description: "Active participation and behavioral change in the community.",
      points: [
        "Behavior change campaigns",
        "Community ownership",
        "Regular monitoring",
        "Maintenance systems",
        "Public awareness"
      ]
    }
  ]

  const implementationSteps = [
    {
      icon: <Target className="w-6 h-6 text-blue-600" />,
      title: "Assessment & Planning",
      description: "Comprehensive evaluation of current sanitation infrastructure and needs.",
      points: [
        "Baseline surveys",
        "Gap analysis",
        "Infrastructure planning",
        "Resource allocation",
        "Timeline development"
      ]
    },
    {
      icon: <Workflow className="w-6 h-6 text-indigo-600" />,
      title: "Implementation Process",
      description: "Systematic execution of ODF++ protocols and infrastructure development.",
      points: [
        "Construction of facilities",
        "System upgrades",
        "Staff training",
        "Process documentation",
        "Quality control"
      ]
    },
    {
      icon: <Gauge className="w-6 h-6 text-purple-600" />,
      title: "Monitoring & Verification",
      description: "Regular tracking and verification of ODF++ status and maintenance.",
      points: [
        "Regular inspections",
        "Data collection",
        "Performance tracking",
        "Third-party verification",
        "Status reporting"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <PageHeader
        title="ODF++"
        icon={Award}
        breadcrumbItems={[
          { label: 'Home' },
          { label: 'Initiatives' },
          { label: 'ODF++' }
        ]}
      />
      
      <main className="container mx-auto px-4 py-8">
        {/* Introduction */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-blue-50 via-white to-green-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
            <p className="text-lg text-gray-700 leading-relaxed">
              ODF++ (Open Defecation Free Plus Plus) is an advanced sanitation protocol that ensures not just the elimination 
              of open defecation but also the complete management of solid and liquid waste, including faecal sludge management.
              This initiative is crucial for achieving comprehensive sanitation coverage and maintaining public health standards.
            </p>
          </div>
        </div>

        {/* Key Components Section */}
        <div className="mt-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4 relative inline-block">
              Key Components
              <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 transform -skew-x-12"></div>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {keyComponents.map((component, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-100 hover:border-blue-200 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-transparent rounded-bl-full transform translate-x-16 -translate-y-16 group-hover:translate-x-8 group-hover:-translate-y-8 transition-transform duration-500"></div>
                  <div className="relative">
                    <div className="flex items-center mb-6">
                      <div className="p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl group-hover:scale-110 transition-transform duration-300">
                        {component.icon}
                      </div>
                      <h3 className="text-xl font-semibold ml-4 group-hover:text-blue-600 transition-colors">{component.title}</h3>
                    </div>
                    <p className="text-gray-600 mb-6">{component.description}</p>
                    <ul className="space-y-3">
                      {component.points.map((point, pointIndex) => (
                        <li key={pointIndex} className="flex items-start transform hover:translate-x-2 transition-transform duration-200">
                          <span className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center mr-3 mt-0.5">
                            <Check className="w-3 h-3 text-white" />
                          </span>
                          <span className="text-gray-700">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Implementation Section */}
        <div className="mt-20">
          <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-2xl p-8 mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">Implementation Strategy</h2>
            <p className="text-gray-700 text-center max-w-3xl mx-auto">
              The implementation of ODF++ follows a systematic approach to ensure sustainable sanitation practices
              and complete waste management systems across urban areas.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {implementationSteps.map((step, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-100 hover:border-indigo-200 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-50 to-transparent rounded-bl-full transform translate-x-16 -translate-y-16 group-hover:translate-x-8 group-hover:-translate-y-8 transition-transform duration-500"></div>
                  <div className="relative">
                    <div className="p-3 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl inline-block mb-6 group-hover:scale-110 transition-transform duration-300">
                      {step.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-4 group-hover:text-indigo-600 transition-colors">{step.title}</h3>
                    <p className="text-gray-600 mb-6">{step.description}</p>
                    <ul className="space-y-3">
                      {step.points.map((point, pointIndex) => (
                        <li key={pointIndex} className="flex items-start transform hover:translate-x-2 transition-transform duration-200">
                          <span className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600 flex items-center justify-center mr-3 mt-0.5">
                            <Check className="w-3 h-3 text-white" />
                          </span>
                          <span className="text-gray-700">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Tracking */}
        <div className="mt-20">
          <div className="bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Progress Tracking</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-gradient-to-br from-green-50 to-green-100 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <BarChart3 className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold ml-4 group-hover:text-green-600 transition-colors">Key Performance Indicators</h3>
                </div>
                <ul className="space-y-3">
                  {[
                    "Toilet coverage and accessibility",
                    "Waste treatment capacity and efficiency",
                    "Community participation rates",
                    "Maintenance effectiveness metrics",
                    "Public satisfaction levels"
                  ].map((point, index) => (
                    <li key={index} className="flex items-start transform hover:translate-x-2 transition-transform duration-200">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center mr-3 mt-0.5">
                        <Check className="w-3 h-3 text-white" />
                      </span>
                      <span className="text-gray-700">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl group-hover:scale-110 transition-transform duration-300">
                    <Star className="w-6 h-6 text-teal-600" />
                  </div>
                  <h3 className="text-xl font-semibold ml-4 group-hover:text-teal-600 transition-colors">Monitoring Systems</h3>
                </div>
                <ul className="space-y-3">
                  {[
                    "Real-time data collection",
                    "Regular compliance audits",
                    "Community feedback systems",
                    "Performance dashboards",
                    "Impact assessment reports"
                  ].map((point, index) => (
                    <li key={index} className="flex items-start transform hover:translate-x-2 transition-transform duration-200">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-r from-teal-500 to-teal-600 flex items-center justify-center mr-3 mt-0.5">
                        <Check className="w-3 h-3 text-white" />
                      </span>
                      <span className="text-gray-700">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
