'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, 
  Building2, 
  FileText, 
  Users, 
  LayoutDashboard, 
  FileSpreadsheet, 
  GanttChartSquare, 
  Newspaper, 
  Phone,
  Menu,
  X
} from 'lucide-react'
import { cn } from '../lib/utils'


export function HomeFace() {
  const [isOpen, setIsOpen] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [userDetails, setUserDetails] = useState(null)

  useEffect(() => {
    // Check if we're in the browser and get user details
    if (typeof window !== 'undefined') {
      const usrDtls = localStorage.getItem('userData')
      if (usrDtls) {
        try {
          setUserDetails(JSON.parse(atob(usrDtls)))
        } catch (e) {
          console.error('Error parsing user details:', e)
        }
      }
    }
  }, [])

 
const menuItems = [
  {
    icon: Building2,
    label: 'Services',
    href: '/services',
    color: 'bg-blue-500'
  },
  {
    icon: FileText,
    label: 'Forms',
    href: '/forms',
    color: 'bg-green-500'
  },
  {
    icon: Users,
    label: 'Citizens',
    href: '/citizens',
    color: 'bg-purple-500'
  },
  {
    icon: LayoutDashboard,
    label: 'Dashboards',
    href: '/dashboards',
    color: 'bg-orange-500'
  },
  {
    icon: FileSpreadsheet,
    label: 'Reports',
    href: '/reports',
    color: 'bg-red-500'
  },
  {
    icon: GanttChartSquare,
    label: 'Projects',
    href: '/projects',
    color: 'bg-teal-500'
  },
  {
    icon: Newspaper,
    label: 'News',
    href: '/news',
    color: 'bg-indigo-500'
  },
  {
    icon: Phone,
    label: 'Contact',
    href: '/contact',
    color: 'bg-pink-500'
  }
]

const quickLinks = [
  {
    title: 'Join V-PULL',
    href: userDetails && userDetails.usr_id ? '/partners/ideaspace' : '/auth/login',
    icon: Users
  },
  {
    title: 'Key Initiatives',
    href: '/projects/focus-areas',
    icon: FileSpreadsheet
  },
  {
    title: 'Provide Feedback',
    href: '/media/communication-engagement/event-list',
    icon: FileText
  },
  {
    title: 'Contact Us',
    href: '/contact',
    icon: Phone
  }
]

  return (
    <section 
      className={cn(
        "relative",
        "h-[calc((100vh-var(--header-height))*0.67)]",
        "min-h-[400px]",
        "flex items-center",
        "transform-none",
        "-mt-[1px]"
      )}
    >
      {/* Background Video */}
      <div className="absolute inset-0 z-0 h-full w-full overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute w-full h-full object-cover"
        >
          <source src="/assets/04Vizag_City.mp4" type="video/mp4" />
          {/* Your browser does not support the video tag. */}
        </video>
      </div>
      
      {/* Gradient Overlay */}
      <div 
        className="absolute inset-0 z-0 h-full w-full"
        style={{
          background: 'linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.4) 100%)',
          willChange: 'transform'
        }}
      />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 transform-none">
        <div className="max-w-4xl  pt-10">
          <h1 className="text-3xl md:text-54xl lg:text-5xl font-bold text-white mb-6">
               Co-Creating climate solutions with Visakhapatnam citizens
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl">
          Vizag Prajamukhi Urban Living Lab (V-PULL) brings together diverse stakeholders to co-create sustainable solutions for urban climate challenges.
          </p>

          {/* Quick Links */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl">
            {quickLinks.map((link) => (
              <Link
                key={link.title}
                href={link.href}
                className="flex flex-col items-center p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-colors group"
              >
                <link.icon className="w-8 h-8 text-white mb-2 group-hover:text-blue-400 transition-colors" />
                <span className="text-sm text-white text-center">{link.title}</span>
              </Link>
            ))}
          </div>
        </div>
        
        {/* submit your idea - positioned in right corner */}
        <div className="absolute bottom-0 right-0 z-20">
          <div className="relative">
            <img src="/assets/idea.gif" alt="Submit Your Idea" className="w-44 h-44" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
              <div className="font-bold text-lg text-white bg-black/50 px-3 py-1 rounded-lg backdrop-blur-sm">
                Submit Your Idea
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
