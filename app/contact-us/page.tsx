'use client'

import { 
  Phone, MapPin, Mail, Clock, Smartphone, 
  CreditCard, Users, Building2, HelpCircle 
} from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { useTheme } from '@/contexts/ThemeContext'

const departments = [
  {
    title: "Municipal Commissioner's Office",
    section: "Administration",
    responsibilities: [
      "General Administration",
      "Budget and Finance",
      "Policy Implementation",
      "Inter-departmental Coordination"
    ]
  },
  {
    title: "Town Planning Wing",
    section: "Planning & Development",
    responsibilities: [
      "Building Permissions",
      "Layout Approvals",
      "Encroachment Control",
      "Urban Planning"
    ]
  },
  {
    title: "Public Health Wing",
    section: "Health & Sanitation",
    responsibilities: [
      "Sanitation",
      "Public Health",
      "Food Safety",
      "Disease Prevention"
    ]
  },
  {
    title: "Engineering Wing",
    section: "Infrastructure",
    responsibilities: [
      "Roads and Buildings",
      "Water Supply",
      "Street Lighting",
      "Infrastructure Development"
    ]
  }
]

export default function ContactUsPage() {
  const { colors } = useTheme()
  
  return (
    <div className="min-h-screen">
      <main className="relative overflow-hidden pt-20">
        <PageHeader
          title="Contact Us"
          subtitle="Get in touch with us for any assistance"
          icon={Phone}
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'Contact Us' }
          ]}
        />
        
        <div className={`${colors.pageContent} relative`}>
          {/* Background Shapes */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Top right circle */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-100 rounded-full opacity-20" />
            {/* Bottom left circle */}
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-blue-100 rounded-full opacity-20" />
            {/* Center decorative element */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-80 h-80 border-2 border-blue-100 rounded-full opacity-10" />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 border-2 border-blue-100 rounded-full opacity-10" />
            </div>
            {/* Right side backdrop */}
            <div 
              className="absolute"
              style={{
                backgroundImage: 'url(/assets/backdrops/12.png)',
                backgroundSize: 'contain',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
                width: '400px',
                height: '400px',
                right: '50px',
                top: '20%',
                opacity: 0.15
              }}
            />
          </div>

          <div className="container mx-auto px-4 py-8 relative z-10">
            {/* Address and Map Section */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Building2 className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Head Office</h3>
                      <p className="text-gray-600">
                        Commissioner & Director of Municipal Administration,<br />
                        PRIME HILL CREST,<br />
                        4th Floor, Near DGP Office,<br />
                        Beside Ultratech ReadyMix Plant,<br />
                        Vaddeswaram Village, Mangalagiri,<br />
                        Andhra Pradesh - 522502
                      </p>
                    </div>
                  </div>
                </div>
                <div className="h-[300px]">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.4058090185447!2d80.61743831486125!3d16.507899188599647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35fab1df5e65e9%3A0x2969b83276dd2f0e!2sCommissioner%20%26%20Director%20of%20Municipal%20Administration!5e0!3m2!1sen!2sin!4v1679900095101!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-lg"
                  />
                </div>
              </div>
            </div>

            {/* Grievance Section */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Smartphone className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">Register Grievances</h2>
                  <p className="text-gray-600 mb-4">
                    Download the PuraSeva mobile app to register and track your grievances easily.
                  </p>
                  <div className="flex space-x-4">
                    <a 
                      href="#" 
                      className="inline-flex items-center px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                    >
                      <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.05 20.28c-.98.95-2.05.88-3.08.41-1.07-.48-2.07-.48-3.14 0-1.36.63-2.27.53-3.14-.41C3.83 16.23 4.24 10.32 8.33 10c.95.04 1.65.37 2.26.37.61 0 1.73-.44 2.92-.38 1.73.12 2.67.94 3.14 1.67-2.44 1.43-2.05 4.42.4 5.46-.43 1.21-.96 2.39-1.67 3.16zM16 7c0-2.18-1.85-4-4.05-4 .05 2.17 1.85 4 4.05 4z"/>
                      </svg>
                      Download for iOS
                    </a>
                    <a 
                      href="#" 
                      className="inline-flex items-center px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors"
                    >
                      <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M3 20.97c.51.33 1.09.53 1.71.53.83 0 1.64-.32 2.29-.88l.12-.11L19 9.67l-6.26-3.63-9.32 8.29c-1.03.91-1.5 2.24-1.21 3.47.29 1.24 1.27 2.17 2.51 2.47.09.02.19.04.28.05V20.97zM16.5 13.29L5.12 22.44c-1.27.94-2.89 1.17-4.37.63-1.48-.54-2.52-1.74-2.91-3.23-.39-1.49-.05-3.02.91-4.29l9.32-8.29 8.43 4.89v1.14zM21.96 6.02c-.04-.17-.12-.32-.22-.46L18.65 1.5c-.28-.4-.74-.64-1.23-.64-.49 0-.95.24-1.23.64l-2.44 3.46 6.26 3.63 1.95-2.57z"/>
                      </svg>
                      Download for Android
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Queries Section */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
              <div className="flex items-start space-x-4 mb-6">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <CreditCard className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">Payment Related Queries</h2>
                  <p className="text-gray-600">For any queries related to online payments please contact:</p>
                </div>
              </div>
              <div className="overflow-x-auto ml-14">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead>
                    <tr>
                      <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        S.No
                      </th>
                      <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Email IDs
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">1</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">
                        <a href="mailto:paymentgateway@cdma.gov.in">paymentgateway@cdma.gov.in</a>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">2</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">
                        <a href="mailto:pmu_cdma@cdma.gov.in">pmu_cdma@cdma.gov.in</a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Who to Contact at ULBs Section */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-start space-x-4 mb-6">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Users className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Who to Contact at ULBs?</h2>
                  <p className="text-gray-600">Find the right department for your queries</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                {departments.map((dept, index) => (
                  <div 
                    key={index}
                    className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{dept.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{dept.section}</p>
                    <ul className="space-y-2">
                      {dept.responsibilities.map((item, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-start">
                          <span className="mr-2">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
