'use client'

import { BookOpen } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { useTheme } from '@/contexts/ThemeContext'

export default function PowersAndFunctionsPage() {
  const { colors } = useTheme()
  
  return (
    <div className="min-h-screen">
      <main className="relative overflow-hidden pt-28" >
        <PageHeader
          title="C&DMA Powers & Functions"
          icon={BookOpen}
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'About', href: '/about' },
            { label: 'Powers & Functions' }
          ]}
        />
        
        <div className={colors.pageContent}>
          <div className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto space-y-6">
              {/* Introduction */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Overview</h2>
                <p className="text-gray-600">
                  The Commissioner & Director of Municipal Administration is the Head of the Department 
                  and exercises supervision and control over the functioning of all Urban Local Bodies 
                  except Municipal Corporations in the State.
                </p>
              </div>

              {/* Powers Section */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Powers</h2>
                <div className="space-y-4 text-gray-600">
                  <ul className="list-disc list-inside space-y-2">
                    <li>Exercise supervision and control over the functioning of all Urban Local Bodies except Municipal Corporations</li>
                    <li>Inspect or cause to inspect the offices of the Municipalities</li>
                    <li>Call for any record, document, register or correspondence from the Municipalities</li>
                    <li>Issue necessary instructions to the Municipalities</li>
                    <li>Recommend to Government for suspension of resolutions of Municipal Council</li>
                    <li>Recommend to Government for cancellation of illegal orders issued by the Municipalities</li>
                  </ul>
                </div>
              </div>

              {/* Functions Section */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Key Functions</h2>
                <div className="space-y-4 text-gray-600">
                  <ul className="list-disc list-inside space-y-2">
                    <li>Supervision and control over the functioning of Municipalities</li>
                    <li>Implementation of various schemes sanctioned by the Government</li>
                    <li>Monitoring the collection of taxes and non-taxes in Municipalities</li>
                    <li>Monitoring the implementation of developmental works in Municipalities</li>
                    <li>Conducting enquiries on allegations against Municipal functionaries</li>
                    <li>Providing technical guidance to the Municipalities</li>
                    <li>Arranging capacity building programs to the Municipal functionaries</li>
                    <li>Processing proposals for upgradation of Municipalities</li>
                    <li>Processing proposals for inclusion and exclusion of areas in Municipalities</li>
                    <li>Monitoring the maintenance of parks, playgrounds and burial grounds</li>
                    <li>Monitoring the implementation of social security pensions</li>
                    <li>Implementation of e-governance in Municipalities</li>
                  </ul>
                </div>
              </div>

              {/* Administrative Functions */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Administrative Functions</h2>
                <div className="space-y-4 text-gray-600">
                  <ul className="list-disc list-inside space-y-2">
                    <li>Transfers and postings of Municipal Commissioners Grade-III and IV</li>
                    <li>Transfers and postings of Municipal Engineers</li>
                    <li>Transfers and postings of Town Planning Officers</li>
                    <li>Disciplinary control over Municipal Staff</li>
                    <li>Processing of appeals filed by Municipal employees</li>
                    <li>Processing pension cases of Municipal employees</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
} 