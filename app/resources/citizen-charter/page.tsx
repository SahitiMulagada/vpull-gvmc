'use client'

// import PageHeader from '../../../components/common/page-header'
import { PageHeader } from '@/components/common/PageHeader'
import { FileCheck } from 'lucide-react'

export default function CitizenCharterPage() {
  const services = [
    {
      category: "Building Plan Approvals",
      items: [
        {
          service: "Building Permission",
          timeframe: "15 days",
          documents: [
            "Building application with plans",
            "Documents of ownership",
            "Location plan",
            "Structural stability certificate",
            "NOC from Airport Authority (if applicable)",
            "Fire NOC (if applicable)"
          ],
          fee: "As per GO MS No 223 MA"
        },
        {
          service: "Occupancy Certificate",
          timeframe: "7 days",
          documents: [
            "Application",
            "Building permission copy",
            "Photos of construction",
            "Property tax payment receipt"
          ],
          fee: "As per rules"
        }
      ]
    },
    {
      category: "Trade Licenses",
      items: [
        {
          service: "New Trade License",
          timeframe: "15 days",
          documents: [
            "Application form",
            "Ownership document/Lease deed",
            "Property tax receipt",
            "ID proof",
            "NOC from PCB (if applicable)"
          ],
          fee: "As per GO MS No 223 MA"
        },
        {
          service: "Trade License Renewal",
          timeframe: "5 days",
          documents: [
            "Renewal application",
            "Previous trade license",
            "Property tax receipt"
          ],
          fee: "As per GO MS No 223 MA"
        }
      ]
    },
    {
      category: "Property Tax",
      items: [
        {
          service: "New Assessment",
          timeframe: "15 days",
          documents: [
            "Application form",
            "Building permission",
            "Ownership document",
            "Occupancy certificate"
          ],
          fee: "As per rules"
        },
        {
          service: "Mutation of Title",
          timeframe: "15 days",
          documents: [
            "Application form",
            "Registered document",
            "Previous tax receipts",
            "Death certificate (if applicable)"
          ],
          fee: "2% of property tax"
        }
      ]
    },
    {
      category: "Water Supply",
      items: [
        {
          service: "New Water Connection",
          timeframe: "15 days",
          documents: [
            "Application form",
            "Property tax receipt",
            "Building permission",
            "Road cutting permission"
          ],
          fee: "As per council resolution"
        },
        {
          service: "Water Connection Repair",
          timeframe: "3 days",
          documents: [
            "Application",
            "Previous water bill",
            "Property tax receipt"
          ],
          fee: "Actual cost"
        }
      ]
    },
    {
      category: "Birth & Death Registration",
      items: [
        {
          service: "Birth/Death Registration (Within 21 days)",
          timeframe: "Same day",
          documents: [
            "Application form",
            "Hospital record",
            "ID proof"
          ],
          fee: "Free"
        },
        {
          service: "Birth/Death Certificate (After 21 days)",
          timeframe: "7 days",
          documents: [
            "Application with affidavit",
            "Hospital record",
            "ID proof"
          ],
          fee: "As per rules"
        }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 pt-20">
      <PageHeader
        title="Citizen Charter"
        icon={FileCheck}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Resources', href: '/resources' },
          { label: 'Citizen Charter' }
        ]}
      />
      
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-md p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Commitment to Citizens</h2>
          <p className="text-gray-600 mb-4">
            The Citizen's Charter is a commitment of the Municipal Administration Department to provide efficient and transparent services to the citizens. 
            It defines the standards of service delivery, timelines, and necessary documentation for various municipal services.
          </p>
          <div className="mt-4 text-gray-600">
            <h3 className="font-semibold mb-2">Our Vision</h3>
            <p className="mb-4">
              To transform Urban Local Bodies into effective, efficient and responsive local governments 
              focused on improving quality of life of urban citizens.
            </p>
            <h3 className="font-semibold mb-2">Our Mission</h3>
            <p>
              To strengthen Urban Local Bodies through institutional, administrative and financial reforms, 
              enabling them to provide better civic services and create urban infrastructure.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {services.map((category, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-6 md:p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {category.category}
              </h2>
              
              <div className="space-y-6">
                {category.items.map((service, serviceIndex) => (
                  <div key={serviceIndex} className="bg-gray-50 rounded-lg p-6 border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      {service.service}
                    </h3>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-2">Timeline</h4>
                        <p className="text-blue-600 font-medium">{service.timeframe}</p>
                      </div>
                      
                      <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-2">Required Documents</h4>
                        <ul className="list-disc list-inside text-gray-600 space-y-1">
                          {service.documents.map((doc, docIndex) => (
                            <li key={docIndex}>{doc}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-2">Fee</h4>
                        <p className="text-gray-600">{service.fee}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 md:p-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Grievance Redressal</h2>
          <p className="text-gray-600 mb-4">
            If services are not provided within the stipulated time or if you have any grievances, 
            you may contact:
          </p>
          <div className="space-y-2 text-gray-600">
            <p>1. Municipal Commissioner of respective ULB</p>
            <p>2. Regional Director of Municipal Administration</p>
            <p>3. Commissioner & Director of Municipal Administration</p>
          </div>
        </div>
      </div>
    </div>
  )
}
