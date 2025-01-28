'use client'

// import PageHeader from '../../../components/common/page-header'
import { PageHeader } from '@/components/common/PageHeader'
import { Link2 } from 'lucide-react'

export default function ImportantLinksPage() {
  const links = [
    {
      category: "Government Portals",
      items: [
        {
          title: "Government of Andhra Pradesh",
          url: "https://www.ap.gov.in/",
          description: "Official portal of Government of Andhra Pradesh"
        },
        {
          title: "MA&UD Department",
          url: "https://maud.ap.gov.in/",
          description: "Municipal Administration & Urban Development Department"
        }
      ]
    },
    {
      category: "Municipal Services",
      items: [
        {
          title: "Property Tax Payment",
          url: "#",
          description: "Pay your property tax online"
        },
        {
          title: "Building Permissions",
          url: "#",
          description: "Apply for building permissions online"
        }
      ]
    },
    {
      category: "Urban Development Programs",
      items: [
        {
          title: "Swachh Bharat Mission",
          url: "http://swachhbharaturban.gov.in/",
          description: "Clean India Mission Portal"
        },
        {
          title: "AMRUT",
          url: "https://amrut.gov.in/",
          description: "Atal Mission for Rejuvenation and Urban Transformation"
        }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 pt-20">
      <PageHeader
        title="Important Links"
        icon={Link2}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Resources', href: '/resources' },
          { label: 'Important Links' }
        ]}
      />
      
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {links.map((category, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {category.category}
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((link, linkIndex) => (
                  <a
                    key={linkIndex}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-6 bg-gray-50 rounded-lg border border-gray-100 hover:shadow-md transition-shadow"
                  >
                    <h3 className="text-lg font-semibold text-blue-600 mb-2">
                      {link.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {link.description}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
