'use client'

import { motion } from 'framer-motion'
import { 
  Cloud, 
  Building2, 
  Users, 
  Laptop, 
  Thermometer, 
  Shield, 
  Lightbulb,
  Users2,
  MessageSquare,
  UserPlus,
  Vote,
  UserCog,
  Database,
  BookOpen,

  Cpu,
  BarChart3,
  ListChecks,
  Workflow,
  Trash
} from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'

const pillars = [
  {
    title: 'Climate Action',
    icon: Cloud,
    color: 'from-emerald-500 to-teal-600',
    hoverColor: 'group-hover:from-emerald-600 group-hover:to-teal-700',
    description: `Prajamukhi will explore and implement solutions to enhance climate resilience, and adapt to the impacts of climate change, such as extreme weather events, sea-level rise, and others specific to Visakhapatnam. The possible sectors of intervention could include transportation, energy, disaster management, waste management, and green infrastructure practices to improve the city's environmental performance and quality of life.`,
    initiatives: [
      {
        title: 'Climate Change Mitigation and Adaptation',
        icon: Thermometer
      },
      {
        title: 'Community Resilience',
        icon: Users2
      },
      {
        title: 'Disaster Risk Reduction',
        icon: Shield
      },
      {
        title: 'Energy Transition',
        icon: Lightbulb
      },
      {
        title: 'Waste Management',
        icon: Trash
      }
    ]
  },
  {
    title: 'Governance',
    icon: Building2,
    color: 'from-blue-500 to-indigo-600',
    hoverColor: 'group-hover:from-blue-600 group-hover:to-indigo-700',
    description: `Prajamukhi aims to foster inclusive decision-making processes that engage diverse stakeholders, including local communities, civil society organizations, government agencies, academic institutions, and businesses, to ensure that the voices and concerns of all residents are heard and addressed by institutionalizing participatory decision-making within the urban governance processes.`,
    initiatives: [
      {
        title: 'Co-creation',
        icon: Users
      },
      {
        title: 'Stakeholder Engagement',
        icon: MessageSquare
      },
      {
        title: 'Social Inclusion',
        icon: UserPlus
      },
      {
        title: 'Public Consultation',
        icon: Vote
      },
      {
        title: 'Youth Participation',
        icon: Users2
      },
      {
        title: 'Diversity and Equity',
        icon: UserCog
      }
    ]
  },
  {
    title: 'Digitalisation',
    icon: Laptop,
    color: 'from-cyan-500 to-sky-600',
    hoverColor: 'group-hover:from-cyan-600 group-hover:to-sky-700',
    description: `Prajamukhi will focus on effectively using digital tools to gather insights and develop smart solutions that are inclusive and viable. This includes gathering, analyzing, and utilizing data and evidence to inform policy development, implementation, and evaluation, enhancing urban governance and service delivery efficiency. Further, integration with the City Operations Centre for dissemination and real-time decision-making would also be undertaken.`,
    initiatives: [
      {
        title: 'Data-driven decision making',
        icon: Database
      },
      {
        title: 'Digital Literacy',
        icon: BookOpen
      },
      {
        title: 'E-governance',
        icon: BookOpen
      },
      {
        title: 'Smart Infrastructure',
        icon: Cpu
      },
      {
        title: 'Data Integration',
        icon: BarChart3
      },
      {
        title: 'Inventory Management',
        icon: ListChecks
      },
      {
        title: 'Digital Transformation',
        icon: Workflow
      }
    ]
  }
]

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

export default function FocusAreasPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 opacity-50" />
        
        <div className="relative pt-20">
          <PageHeader
            title="Focus Areas"
            subtitle="The three broad pillars of engagement for Prajamukhi"
            icon={Building2}
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12"
          >
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  variants={itemVariants}
                  className="relative"
                >
                  <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    <div className={`bg-gradient-to-br ${pillar.color} p-8 text-white`}>
                      <div className="flex items-center space-x-4 mb-4">
                        <Icon className="w-8 h-8" />
                        <h2 className="text-2xl font-semibold">{pillar.title}</h2>
                      </div>
                      <p className="text-white/90 leading-relaxed">{pillar.description}</p>
                    </div>

                    <div className="p-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {pillar.initiatives.map((initiative, idx) => {
                          const InitiativeIcon = initiative.icon;
                          return (
                            <motion.div
                              key={initiative.title}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: idx * 0.1 }}
                              className="flex items-start space-x-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors duration-300"
                            >
                              <div className={`p-2 rounded-lg bg-gradient-to-br ${pillar.color} text-white`}>
                                <InitiativeIcon className="w-5 h-5" />
                              </div>
                              <div>
                                <h3 className="font-medium text-gray-900">{initiative.title}</h3>
                              </div>
                            </motion.div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </main>
    </div>
  )
}
