'use client'

import { cn } from '@/lib/utils'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { useTheme } from '@/contexts/ThemeContext'
import { motion } from 'framer-motion'

interface PageHeaderProps {
  title: string
  subtitle?: string
  className?: string
  icon?: React.ElementType
  breadcrumbItems?: Array<{
    label: string
    href?: string
  }>
}

export function PageHeader({ 
  title, 
  subtitle, 
  className, 
  icon: Icon, 
  breadcrumbItems 
}: PageHeaderProps) {
  const { colors } = useTheme()

  return (
    <div className={cn(
      "relative py-8 px-8 mb-8 overflow-hidden",
      colors.pageHeader,
      className
    )}>
      {/* Rotating Background Pattern */}
      <motion.div 
        className="absolute z-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        style={{
          opacity: 1,
          backgroundImage: 'url(/assets/backdrops/circle_pattern.png)',
          backgroundSize: 'auto',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          width: '300px',
          height: '300px',
          left: '200px',
          top: '30%',
          transform: 'translateY(-50%)'
        }}
      />

      {/* Background Shapes */}
      <div className="absolute inset-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#8B4513] via-[#A66E38] to-[#D2691E] opacity-80" />
        
        {/* Rounded squares in different sizes and angles */}
        <div className="absolute inset-0">
          {/* Large squares */}
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-[#D2691E]/20 rounded-[2rem] transform rotate-15" />
          <div className="absolute -left-20 bottom-0 w-96 h-96 bg-[#8B4513]/30 rounded-[3rem] transform -rotate-12" />
          
          {/* Medium squares */}
          <div className="absolute right-1/4 top-1/3 w-48 h-48 bg-[#A66E38]/20 rounded-[1.5rem] transform rotate-45" />
          <div className="absolute left-1/3 -bottom-10 w-56 h-56 bg-[#CD853F]/25 rounded-[2rem] transform -rotate-15" />
          
          {/* Small squares */}
          <div className="absolute right-1/3 bottom-1/4 w-32 h-32 bg-[#DEB887]/20 rounded-[1rem] transform rotate-30" />
          <div className="absolute left-1/4 top-1/4 w-24 h-24 bg-[#B8860B]/20 rounded-[1rem] transform -rotate-[25deg]" />
          
          {/* Extra small squares for detail */}
          <div className="absolute right-1/2 top-1/2 w-16 h-16 bg-[#DAA520]/15 rounded-lg transform rotate-[60deg]" />
          <div className="absolute left-2/3 bottom-1/3 w-20 h-20 bg-[#D2691E]/20 rounded-lg transform -rotate-[35deg]" />
        </div>

        {/* Subtle dot pattern overlay */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `radial-gradient(#fff 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }} />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto">
        {/* Breadcrumbs */}
        {breadcrumbItems && (
          <nav className="mb-2">
            <ol className="flex items-center space-x-2 text-sm text-white">
              {breadcrumbItems.map((item, index) => (
                <li key={index} className="flex items-center">
                  {index > 0 && <ChevronRight className="w-4 h-4 mx-2 text-white" />}
                  {item.href ? (
                    <Link 
                      href={item.href}
                      className="hover:text-gray-200 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-white">{item.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
    
        {/* Title Section */}
        <div className="relative">
          <div className="flex items-center space-x-3">
            {Icon && (
              <div className="flex-shrink-0">
                <Icon className="w-8 h-8 text-white" />
              </div>
            )}
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              {title}
            </h1>
          </div>
          {subtitle && (
            <p className="text-lg text-white max-w-3xl mt-3 ml-11">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}