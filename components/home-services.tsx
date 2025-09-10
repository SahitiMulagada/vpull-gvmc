'use client'

import React from 'react'
import Link from 'next/link'
import * as Icons from 'lucide-react'
import { cn } from '../lib/utils'
import { LucideIcon } from 'lucide-react'

// Custom Indian Rupee Icon
const CustomRupee = ({ className }: { className?: string }) => (
 <img src="/assets/rupee.png" className={className}  style={{opacity: 0.6}}/>
)

const innovationFlow = [
  {
    title: 'Open Call for Ideas',
    description: 'Hybrid Mode Call for Ideas/Feedback',
    icon: 'Brain',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
    iconBg: 'bg-indigo-100',
    items: [
      { label: 'Submit Ideas', icon: 'PenTool', href: 'https://forms.gle/mZ9KCYB2ePsa699M8' },
      { label: 'Provide Feedback', icon: 'MessageSquare', href: '/ideas/feedback' },
      { label: 'Join Discussion', icon: 'Users', href: '/ideas/discuss' }
    ]
  },
  {
    title: 'Screening Ideas',
    description: 'Selection Matrix Alignment with V-PULL scope',
    icon: 'Filter',
    color: 'text-cyan-600',
    bgColor: 'bg-cyan-50',
    borderColor: 'border-cyan-200',
    iconBg: 'bg-cyan-100',
    items: [
      { label: 'Evaluation Criteria', icon: 'CheckSquare', href: '/screening/criteria' },
      { label: 'Matrix Assessment', icon: 'Table', href: '/screening/assessment' },
      { label: 'Scope Alignment', icon: 'Target', href: '/screening/alignment' }
    ]
  },
  {
    title: 'Co-designing Solutions',
    description: 'Co-create, Pilot, Test Solution',
    icon: 'Settings',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    iconBg: 'bg-green-100',
    items: [
      { label: 'Co-creation Workshop', icon: 'Users', href: '/codesign/workshop' },
      { label: 'Pilot Testing', icon: 'PlayCircle', href: '/codesign/pilot' },
      { label: 'Feedback Loop', icon: 'RefreshCw', href: '/codesign/feedback' }
    ]
  },
  {
    title: 'Scale Up',
    description: 'Sharing report to Senior Officials and Public Representatives',
    icon: 'TrendingUp',
    color: 'text-rose-600',
    bgColor: 'bg-rose-50',
    borderColor: 'border-rose-200',
    iconBg: 'bg-rose-100',
    items: [
      { label: 'Implementation Plan', icon: 'FileText', href: '/scale/plan' },
      { label: 'Resource Allocation', icon: 'CustomRupee', href: '/scale/resources' },
      { label: 'City-wide Rollout', icon: 'Globe', href: '/scale/rollout' }
    ]
  }
]

interface Section {
  title: string;
  description: string;
  icon: LucideIcon | null;
  color: string;
  bgColor: string;
  borderColor: string;
  iconBg: string;
  items: { label: string; icon: string; href: string }[];
}

export default function HomeServices() {
  return (
    <div className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="relative inline-block">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl relative z-10">
                V-PULL Innovation Process Flow
                <div className="absolute -bottom-2 left-1/4 w-1/2 h-1 bg-blue-500 transform -skew-x-12"></div>
                <div className="absolute -bottom-4 left-[20%] w-3/5 h-0.5 bg-blue-300 transform -skew-x-12"></div>
              </h2>
              <div className="absolute -inset-x-6 -inset-y-4 bg-gradient-to-l from-blue-50 via-purple-50 to-blue-50 rounded-2xl -z-10 transform rotate-1 opacity-75"></div>

            </div> 
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                A collaborative approach to urban innovation, bringing together diverse stakeholders to solve complex urban challenges
              </p>        
          </div>
        
        </div>



        {/* Innovation Flow Diagram */}
        <div className="relative">
          {/* Connecting Lines */}
          <div className="absolute inset-0 flex items-center justify-between pointer-events-none">
            <div className="w-full h-1 bg-blue-200 opacity-50"></div>
          </div>

          {/* Flow Sections */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {/* Timeline connector */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-indigo-200 via-cyan-200 to-rose-200 transform -translate-y-1/2 hidden md:block"></div>
            
            {innovationFlow.map((section, index) => {
              const SectionIcon: LucideIcon | null = section.icon ? Icons[section.icon as keyof typeof Icons] as LucideIcon : null
              return (
                <div 
                  key={index} 
                  className={cn(
                    "relative rounded-2xl p-6 transform transition-all hover:scale-105",
                    "border-2",
                    section.bgColor,
                    section.borderColor
                  )}
                >
                  {/* Timeline node */}
                  <div className={cn(
                    "absolute top-0 left-1/2 w-6 h-6 rounded-full transform -translate-x-1/2 -translate-y-1/2 hidden md:block",
                    section.iconBg,
                    section.borderColor,
                    "border-4"
                  )}></div>
                  
                  <div className="flex items-center mb-4">
                    <div className={cn(
                      "p-3 rounded-xl mr-4",
                      section.iconBg
                    )}>
                      {SectionIcon && (
                        <SectionIcon className={cn("w-8 h-8", section.color)} />
                      )}
                    </div>
                    <h3 className={cn("text-xl font-bold", section.color)}>{section.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{section.description}</p>
                  
                  <div className="space-y-3">
                    {section.items.map((item, itemIndex) => {
                      const ItemIcon = item.icon === 'CustomRupee' 
                        ? CustomRupee 
                        : item.icon ? Icons[item.icon as keyof typeof Icons] as React.ComponentType<any> || null : null
                      return (
                        {item.href.startsWith('http') ? (
                          <a
                            key={itemIndex}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors group"
                          >
                            {ItemIcon && (
                              <ItemIcon className="w-6 h-6 text-gray-500 group-hover:text-blue-500" />
                            )}
                            <span className="text-sm text-gray-700 group-hover:text-blue-700">
                              {item.label}
                            </span>
                          </a>
                        ) : (
                          <Link
                            key={itemIndex}
                            href={item.href}
                            className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors group"
                          >
                            {ItemIcon && (
                              <ItemIcon className="w-6 h-6 text-gray-500 group-hover:text-blue-500" />
                            )}
                            <span className="text-sm text-gray-700 group-hover:text-blue-700">
                              {item.label}
                            </span>
                          </Link>
                        )}
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
