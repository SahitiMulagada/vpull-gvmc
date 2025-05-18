'use client'

import React from 'react'
import { menuItems } from '../../data/menuItems'
import Link from 'next/link'
import { ChevronRight, Map, Home, Info, Book, Lightbulb, FileText, Image, Phone, FolderTree } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import '../../styles/objectives-animation.css'
import '../../styles/section-animations.css'

export default function SitemapPage() {
  // Get icon based on menu item title
  const getIcon = (title: string) => {
    switch (title.toLowerCase()) {
      case 'home':
        return <Home className="h-5 w-5" />
      case 'about us':
        return <Info className="h-5 w-5" />
      case 'schemes':
        return <Book className="h-5 w-5" />
      case 'initiatives':
        return <Lightbulb className="h-5 w-5" />
      case 'resources':
        return <FileText className="h-5 w-5" />
      case 'media':
        return <Image className="h-5 w-5" />
      case 'contact us':
        return <Phone className="h-5 w-5" />
      default:
        return <FolderTree className="h-5 w-5" />
    }
  }

  const renderSubmenu = (submenu: any[]) => {
    return (
      <div className="space-y-4 pl-6 mt-4">
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-100 hover:border-blue-200 transition-all duration-300">
          {submenu.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="group flex items-center text-base text-gray-600 hover:text-blue-600 transition-colors py-2"
            >
              <div className="flex items-center">
                <div className="w-2 h-2 rounded-full bg-gray-300 group-hover:bg-blue-400 transition-colors mr-3" />
                <span>{item.title}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-24">
      <PageHeader
        title="Sitemap"
        icon={Map}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Sitemap' }
        ]}
      />

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 fade-in-up">
          {menuItems().map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 objective-card"
            >
              <Link href={item.href || '#'} className="flex items-center mb-4 group">
                <div className="p-2 rounded-lg bg-blue-50 group-hover:bg-blue-100 transition-colors">
                  {getIcon(item.title)}
                </div>
                <h3 className="text-xl font-semibold ml-4 text-gray-800 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <ChevronRight className="w-5 h-5 ml-auto text-gray-400 group-hover:text-blue-500 transition-colors" />
              </Link>
              {item.submenu && renderSubmenu(item.submenu)}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
