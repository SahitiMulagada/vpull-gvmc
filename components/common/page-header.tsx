'use client'

import { LucideIcon } from "lucide-react"
import Breadcrumb from "./breadcrumb"
import PageTitle from "./page-title"
import Image from "next/image"

interface PageHeaderProps {
  title: string
  icon?: LucideIcon | string
  isImage?: boolean
  breadcrumbItems: Array<{ label: string, href?: string }>
}

export default function PageHeader({ title, icon: Icon, isImage, breadcrumbItems }: PageHeaderProps) {
  return (
    <div className="relative bg-gradient-to-r from-blue-50 via-white to-green-50 py-8">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="smallGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0L0 0 0 20" fill="none" stroke="#4B5563" strokeOpacity="0.05" strokeWidth="0.5" />
            </pattern>
            <pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="15" cy="15" r="1" fill="#3B82F6" fillOpacity="0.15" />
            </pattern>
            <pattern id="diagonalLines" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M-10,10 l20,-20 M0,40 l40,-40 M30,50 l20,-20" stroke="#22C55E" strokeWidth="0.5" strokeOpacity="0.1" fill="none" />
            </pattern>
            <linearGradient id="headerFade" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#EFF6FF', stopOpacity: 0.8 }} />
              <stop offset="50%" style={{ stopColor: '#FFFFFF', stopOpacity: 0.9 }} />
              <stop offset="100%" style={{ stopColor: '#F0FDF4', stopOpacity: 0.8 }} />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#headerFade)" />
          <rect width="100%" height="100%" fill="url(#smallGrid)" />
          <rect width="100%" height="100%" fill="url(#dots)" />
          <rect width="100%" height="100%" fill="url(#diagonalLines)" />
        </svg>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <Breadcrumb items={breadcrumbItems} />
        <div className="mt-2">
          <PageTitle 
            title={title} 
            icon={Icon && (isImage ? 
              <Image src={Icon as string} alt={title} width={32} height={32} /> : 
              Icon && typeof Icon !== 'string' ? <Icon className="w-8 h-8" /> : 
              null)} 
          />
        </div>
      </div>
    </div>
  )
}
