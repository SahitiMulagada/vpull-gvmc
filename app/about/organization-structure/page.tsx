'use client'

import { Building2, ChevronDown, ArrowDown, Users, Brain, Cog } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const teams = [
  {
    name: 'Core Working Team',
    role: 'The project management body of the ULL',
    frequency: 'Monthly',
    icon: Brain,
    color: 'from-emerald-500 to-teal-600',
    hoverColor: 'group-hover:from-emerald-600 group-hover:to-teal-700',
    description: 'The backbone of V-PULL, responsible for project management and coordination.',
    keyPoints: [
      'Led by Prajamukhi Programme Manager',
      'Includes Community Engagement Officer',
      'Works with Sustainability and Resilience Unit (SRU), GVMC',
      'Manages resource mobilization and project execution',
      'Coordinates between stakeholders and teams'
    ],
    details: {
      composition: [
        { title: 'Prajamukhi Programme Manager' },
        { title: 'Community Engagement Officer' },
        { title: 'Sustainability and Resilience Unit (SRU), GVMC' }
      ],
      responsibilities: {
        ideation: [
          'Collection and screening of ideas from stakeholders',
          'Evaluation based on Terms of Reference/ULL Charter'
        ],
        development: [
          'Resource Mobilization for prototyping',
          'Forming Operation Support Team (OST)',
          'Conducting stakeholder workshops',
          'Managing funding strategy',
          'Project execution coordination'
        ],
        monitoring: [
          'Drafting reports and documentation',
          'Coordinating with stakeholders',
          'Information dissemination'
        ]
      }
    }
  },
  {
    name: 'Margdarshak Team',
    role: 'The advisory body of the ULL',
    frequency: 'Quarterly',
    icon: Users,
    color: 'from-blue-500 to-indigo-600',
    hoverColor: 'group-hover:from-blue-600 group-hover:to-indigo-700',
    description: 'Advisory board representing quadruple helix entities for strategic guidance.',
    keyPoints: [
      'Representatives from Government (GVMC, VMRDA)',
      'Academic institutions (AU, GITAM)',
      'NGOs and Community Leaders',
      'Private Sector partners',
      'Provides strategic direction and oversight'
    ],
    details: {
      composition: [
        {
          title: 'Government',
          details: 'HODs - GVMC (Related to V-ULL), VMRDA'
        },
        {
          title: 'Centre for Public Representatives',
          details: 'NGOs/Community Leaders/RWA Federation'
        },
        {
          title: 'Academic/Research Institutions',
          details: 'Andhra University, GITAM'
        },
        {
          title: 'Private Sector/Business',
          details: 'Technology and financial partners'
        }
      ],
      responsibilities: {
        ideation: [
          'Review and approve project ideas',
          'Strategic guidance on interventions',
          'Expert recommendations'
        ],
        testing: [
          'Feedback on prototyping results',
          'Guidance on implementation'
        ],
        monitoring: [
          'Review of project outcomes',
          'Scale-up recommendations'
        ]
      }
    }
  },
  {
    name: 'Operation Support Team',
    role: 'The executive body of the ULL',
    frequency: 'Project-based',
    icon: Cog,
    color: 'from-purple-500 to-pink-600',
    hoverColor: 'group-hover:from-purple-600 group-hover:to-pink-700',
    description: 'Dynamic team executing approved projects and interventions.',
    keyPoints: [
      'City Operations Centre (COC) representation',
      'Urban Community Development experts',
      'Sectoral experts as needed',
      'Community representatives',
      'Project-specific volunteers'
    ],
    details: {
      composition: [
        { title: 'City Operations Centre (COC)' },
        { title: 'Urban Community Development Department' },
        { 
          title: 'Sectoral Experts',
          details: 'Disaster, Waste, Planning, Climate Change'
        },
        {
          title: 'Community Representatives',
          details: 'Local leaders and stakeholders'
        }
      ],
      responsibilities: {
        testing: [
          'Project execution and implementation',
          'Stakeholder coordination',
          'Training and capacity building',
          'Geographic boundary definition'
        ],
        monitoring: [
          'Implementation reporting',
          'Progress tracking',
          'Outcome documentation'
        ]
      }
    }
  }
]

export default function OrganizationStructurePage() {
  const [selectedTeam, setSelectedTeam] = useState<string>(teams[0].name);

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="relative overflow-hidden pt-20">
        <PageHeader
          title="Organization Structure"
          icon={Building2}
          subtitle="Three pillars working together to drive urban innovation"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Main Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            {teams.map((team, index) => {
              const Icon = team.icon;
              const isSelected = selectedTeam === team.name;

              return (
                <div key={team.name} className="relative">
                  <motion.div
                    className={`group cursor-pointer relative overflow-hidden rounded-xl bg-white shadow-md hover:shadow-xl transition-all duration-300 h-[350px] ${
                      isSelected ? 'ring-4' : ''
                    }`}
                    style={{
                      ringColor: isSelected ? 
                        team.color.includes('emerald') ? '#059669' :
                        team.color.includes('blue') ? '#3B82F6' :
                        '#A855F7' : 'transparent'
                    }}
                    onClick={() => setSelectedTeam(team.name)}
                    whileHover={{ y: -5 }}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${team.color} opacity-90 transition-all duration-300 ${team.hoverColor}`} />
                    
                    <div className="relative p-6 text-white h-full flex flex-col">
                      <div className="flex items-center justify-between mb-4">
                        <Icon className="w-8 h-8" />
                        <div className="px-3 py-1 rounded-full bg-white/20 text-sm">
                          {team.frequency}
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-semibold mb-2">{team.name}</h3>
                      <p className="text-white/90 text-sm mb-4">{team.role}</p>
                      
                      <ul className="space-y-2 text-sm flex-grow">
                        {team.keyPoints.slice(0, 3).map((point, index) => (
                          <li key={index} className="flex items-start">
                            <span className="mr-2">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex items-center text-sm">
                        <span className="mr-2">
                          View Details
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-300 ${
                            isSelected ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </div>
                  </motion.div>

                  {/* Arrow indicator */}
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 z-10"
                    >
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center shadow-md"
                        style={{
                          backgroundColor: team.color.includes('emerald') ? '#059669' :
                                         team.color.includes('blue') ? '#3B82F6' :
                                         '#A855F7'
                        }}
                      >
                        <ArrowDown className="w-5 h-5 text-white" />
                      </div>
                    </motion.div>
                  )}
                </div>
              );
            })}

            {/* Expanded Details */}
            <AnimatePresence mode="wait">
              {selectedTeam && (
                <motion.div
                  key={selectedTeam}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.3 }}
                  className="col-span-3 mt-16"
                >
                  {teams.map((team) => {
                    if (team.name === selectedTeam) {
                      const borderColor = 
                        team.color.includes('emerald') ? 'border-emerald-500' :
                        team.color.includes('blue') ? 'border-blue-500' :
                        'border-purple-500';

                      return (
                        <div key={team.name} className={`bg-white rounded-xl p-8 shadow-lg border-t-4 ${borderColor}`}>
                          <h3 className="text-2xl font-semibold text-gray-900 mb-8">{team.name} Details</h3>
                          
                          {/* Composition */}
                          <div className="mb-8">
                            <h4 className="text-lg font-medium text-gray-800 mb-4">Team Composition</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {team.details.composition.map((member, index) => (
                                <div
                                  key={index}
                                  className="bg-gray-50/50 rounded-lg p-4 border border-gray-100"
                                >
                                  <h5 className="font-medium text-gray-800">{member.title}</h5>
                                  {member.details && (
                                    <p className="text-sm text-gray-600 mt-1">{member.details}</p>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Responsibilities */}
                          <div>
                            <h4 className="text-lg font-medium text-gray-800 mb-4">Key Responsibilities</h4>
                            <div className="space-y-6">
                              {Object.entries(team.details.responsibilities).map(([phase, items]) => {
                                const bgColor = 
                                  phase === 'ideation' ? 'bg-blue-50' :
                                  phase === 'development' ? 'bg-purple-50' :
                                  phase === 'testing' ? 'bg-green-50' :
                                  phase === 'monitoring' ? 'bg-orange-50' :
                                  'bg-gray-50';
                                
                                const textColor = 
                                  phase === 'ideation' ? 'text-blue-800' :
                                  phase === 'development' ? 'text-purple-800' :
                                  phase === 'testing' ? 'text-green-800' :
                                  phase === 'monitoring' ? 'text-orange-800' :
                                  'text-gray-800';

                                return (
                                  <div key={phase} className={`${bgColor} rounded-lg p-6`}>
                                    <h5 className={`font-medium ${textColor} mb-3 capitalize`}>
                                      {phase.replace(/([A-Z])/g, ' $1').trim()} Phase
                                    </h5>
                                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                                      {items.map((item, index) => (
                                        <li key={index} className="leading-relaxed">{item}</li>
                                      ))}
                                    </ul>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
