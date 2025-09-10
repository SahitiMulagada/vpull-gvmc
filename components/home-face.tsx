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
        "min-h-[500px]",
        "flex items-center",
        "transform-none",
        "-mt-[1px]",
        "mb-0"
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
      <div className="container max-w-7xl mx-auto px-4 relative z-10 transform-none">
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
        
        {/* submit your idea - positioned in right bottom corner */}
        <div 
          className="absolute bottom-8 right-8 z-50 rounded-md bg-blue-800 shadow-lg transition-all duration-300 ease-in-out transform hover:bg-blue-700 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 translate-y-0 opacity-100 relative overflow-hidden cursor-pointer" 
          style={{
            borderRadius: '40px 120px 80px 180px',  
            right: '0',
            position: 'absolute',
            bottom: '0'
          }}
          onClick={() => window.open('https://forms.gle/mZ9KCYB2ePsa699M8', '_blank')}
        >
          {/* Animated border */}
          <div className="absolute inset-0 rounded-md animate-border-glow" 
               style={{
                 borderRadius: '40px 120px 80px 180px',
                 background: 'linear-gradient(45deg, #ffeb3b, #ff9800, #ff5722, #e91e63, #9c27b0, #673ab7, #3f51b5, #2196f3, #00bcd4, #009688, #4caf50, #8bc34a, #cddc39, #ffeb3b)',
                 backgroundSize: '400% 400%',
                 animation: 'gradientShift 3s ease infinite, borderPulse 2s ease-in-out infinite alternate'
               }}>
          </div>
          
          <div className="flex items-start relative z-10">
            <div className="font-medium text-2xl text-center text-white mt-6 ml-12 px-3 py-1 rounded-md backdrop-blur-sm whitespace-nowrap" 
                 style={{
                   color: '#fff',
                   textAlign: 'center'
                 }}>
              SUBMIT <br></br><b style={{color: '#ffeb3b'}}>YOUR IDEA</b>
            </div>
            <img src="/assets/idea.gif" alt="Submit Your Idea" className="w-32 h-32" />
          </div>
        </div>
      </div>
    </section>
  )
}
