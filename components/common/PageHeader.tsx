'use client'

import { LucideIcon } from 'lucide-react'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface PageHeaderProps {
  title: string
  subtitle?: string
  icon?: LucideIcon
  videoSrc?: string
  breadcrumbItems?: Array<{
    label: string;
    href?: string;
  }>
  className?: string
}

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
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1]
    }
  }
}

const iconVariants = {
  hidden: { opacity: 0, scale: 0.8, rotate: -20 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1]
    }
  }
}

export function PageHeader({ title, subtitle, icon: Icon, videoSrc, breadcrumbItems, className }: PageHeaderProps) {
  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`relative isolate overflow-hidden h-[300px] ${className || ''}`}
    >
      {/* Background Video */}
      {typeof window !== 'undefined' && (

      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute w-full h-full object-cover"
        >
          {!videoSrc && <source src="/assets/03 Community_Garden.MP4" type="video/mp4" />}
          {videoSrc && <source src={videoSrc} type="video/mp4" />}


          {/* <source src={videoSrc || "/assets/03-Community_Garden.mp4"} type="video/mp4" /> */}
          {/* Your browser does not support the video tag. */}
        </video>
        {/* Dark overlay for better text visibility */}
        <div className="absolute inset-0 bg-gray-900/30" />
      </div>
      )}
      
      {/* Frosted Glass Effect Container */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {/* Add breadcrumbs if provided */}
        {breadcrumbItems && breadcrumbItems.length > 0 && (
          <div className="w-full max-w-4xl px-4 mb-4">
            <nav className="flex" aria-label="Breadcrumb">
              <ol className="flex items-center space-x-2">
                {breadcrumbItems.map((item, index) => (
                  <li key={index} className="flex items-center">
                    {index > 0 && (
                      <span className="mx-2 text-white text-xs opacity-70">/</span>
                    )}
                    
                    {item.href ? (
                      <a 
                        href={item.href} 
                        className="text-white text-sm hover:text-blue-100 transition"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <span className="text-white text-sm opacity-90">
                        {item.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        )}
        
        <div className="relative px-8 py-6 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
          <div className="flex flex-col items-center text-center">
            {Icon && (
              <motion.div
                variants={iconVariants}
                className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm shadow-sm"
              >
                <Icon className="h-6 w-6 text-white" />
              </motion.div>
            )}
            
            <motion.h1
              variants={itemVariants}
              className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {title}
            </motion.h1>
            
            {subtitle && (
              <motion.p
                variants={itemVariants}
                className="mt-2 max-w-2xl text-base leading-7 text-gray-100"
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}