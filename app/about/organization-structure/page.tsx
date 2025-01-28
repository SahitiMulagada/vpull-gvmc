'use client'

import { Building2 } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { useTheme } from '@/contexts/ThemeContext'
import '@/styles/animations.css'

const OrgNode = ({ title, subtitle, children, className = "" }: { 
  title: string
  subtitle?: string
  children?: React.ReactNode
  className?: string
}) => (
  <div className={`flex flex-col ${className}`}>
    <div className="bg-white p-4 rounded-lg shadow-lg border border-blue-100 hover:shadow-xl transition-shadow duration-300 min-w-[280px]">
      <h3 className="font-bold text-gray-900">{title}</h3>
      {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
    </div>
    {children && (
      <>
        <div className="w-1 h-8 bg-blue-200 mx-auto"></div>
        <div className="relative">
          {children}
        </div>
      </>
    )}
  </div>
)

export default function OrganizationStructurePage() {
  const { colors } = useTheme()
  
  return (
    <div className="min-h-screen">
      <main className="relative overflow-hidden pt-28">
        <PageHeader
          title="Organization Structure"
          icon={Building2}
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'About', href: '/about' },
            { label: 'Organization Structure' }
          ]}
        />
        
        <div className={colors.pageContent}>
          <div className="container mx-auto px-4 py-8 overflow-x-auto">
            <div className="min-w-[1400px] p-8">
              {/* Main Organization Tree */}
              <div className="flex flex-col items-center space-y-8">
                {/* Commissioner & Director */}
                <OrgNode 
                  title="COMMISSIONER & DIRECTOR" 
                  subtitle="HEAD OF THE DEPARTMENT"
                >
                  <div className="grid grid-cols-4 gap-8">
                    {/* Technical Wing */}
                    <OrgNode 
                      title="JOINT-DIRECTOR 01"
                      subtitle="TECHNICAL"
                    >
                      <div className="grid grid-cols-1 gap-4">
                        <OrgNode title="EXECUTIVE ENGINEER" subtitle="01" />
                        <OrgNode title="DY. EXECUTIVE ENGINEER" subtitle="01" />
                        <OrgNode title="ASST. EXECUTIVE ENGINEER" subtitle="02" />
                        <OrgNode title="ASST. ENGINEER" subtitle="02" />
                        <OrgNode title="WORK INSPECTOR" subtitle="02" />
                      </div>
                    </OrgNode>

                    {/* Administrative Wing */}
                    <OrgNode 
                      title="JOINT-DIRECTOR 02"
                      subtitle="ADMINISTRATION"
                    >
                      <div className="grid grid-cols-1 gap-4">
                        <OrgNode title="ADMINISTRATIVE OFFICER" subtitle="01" />
                        <OrgNode title="SR. ACCOUNTS OFFICER" subtitle="01" />
                        <OrgNode title="ACCOUNTS OFFICER" subtitle="01" />
                        <OrgNode title="SUPERINTENDENT" subtitle="02" />
                        <OrgNode title="SR/JR. ASSISTANT" subtitle="08" />
                        <OrgNode title="TYPIST" subtitle="02" />
                        <OrgNode title="RECORD ASSISTANT" subtitle="02" />
                      </div>
                    </OrgNode>

                    {/* Planning Wing */}
                    <OrgNode 
                      title="JOINT-DIRECTOR 03"
                      subtitle="TOWN PLANNING"
                    >
                      <div className="grid grid-cols-1 gap-4">
                        <OrgNode title="DY. DIRECTOR (TP)" subtitle="01" />
                        <OrgNode title="ASST. DIRECTOR (TP)" subtitle="01" />
                        <OrgNode title="TPO" subtitle="01" />
                        <OrgNode title="TP & BO" subtitle="02" />
                        <OrgNode title="TP SUPERVISOR" subtitle="01" />
                        <OrgNode title="DRAUGHTSMAN GR-III" subtitle="01" />
                      </div>
                    </OrgNode>

                    {/* Regional Deputy Directors */}
                    <OrgNode 
                      title="REGIONAL DEPUTY DIRECTORS"
                      subtitle="04"
                    >
                      <div className="grid grid-cols-1 gap-4">
                        <OrgNode title="RDD VIJAYAWADA">
                          <div className="grid grid-cols-1 gap-2">
                            <OrgNode title="MUNICIPAL COMMISSIONER" subtitle="SELECTION GRADE - 01" />
                            <OrgNode title="MUNICIPAL COMMISSIONER" subtitle="SPECIAL GRADE - 02" />
                            <OrgNode title="MUNICIPAL COMMISSIONER" subtitle="FIRST GRADE - 04" />
                          </div>
                        </OrgNode>
                        <OrgNode title="RDD VISAKHAPATNAM">
                          <div className="grid grid-cols-1 gap-2">
                            <OrgNode title="MUNICIPAL COMMISSIONER" subtitle="SELECTION GRADE - 01" />
                            <OrgNode title="MUNICIPAL COMMISSIONER" subtitle="SPECIAL GRADE - 02" />
                            <OrgNode title="MUNICIPAL COMMISSIONER" subtitle="FIRST GRADE - 04" />
                          </div>
                        </OrgNode>
                        <OrgNode title="RDD GUNTUR">
                          <div className="grid grid-cols-1 gap-2">
                            <OrgNode title="MUNICIPAL COMMISSIONER" subtitle="SPECIAL GRADE - 02" />
                            <OrgNode title="MUNICIPAL COMMISSIONER" subtitle="FIRST GRADE - 04" />
                            <OrgNode title="MUNICIPAL COMMISSIONER" subtitle="SECOND GRADE - 06" />
                          </div>
                        </OrgNode>
                        <OrgNode title="RDD ANANTAPUR">
                          <div className="grid grid-cols-1 gap-2">
                            <OrgNode title="MUNICIPAL COMMISSIONER" subtitle="SPECIAL GRADE - 02" />
                            <OrgNode title="MUNICIPAL COMMISSIONER" subtitle="FIRST GRADE - 04" />
                            <OrgNode title="MUNICIPAL COMMISSIONER" subtitle="SECOND GRADE - 06" />
                          </div>
                        </OrgNode>
                      </div>
                    </OrgNode>
                  </div>
                </OrgNode>
              </div>
            </div>
          </div>

          {/* Add styles for the tree connectors */}
          <style jsx>{`
            .grid {
              position: relative;
            }
            
            .grid::before {
              content: '';
              position: absolute;
              top: -8px;
              left: 50%;
              width: calc(100% - 280px);
              height: 2px;
              background-color: #BFDBFE;
              transform: translateX(-50%);
            }

            .grid > div {
              position: relative;
            }

            .grid > div::before {
              content: '';
              position: absolute;
              top: -8px;
              left: 50%;
              width: 2px;
              height: 8px;
              background-color: #BFDBFE;
            }
          `}</style>
        </div>
      </main>
    </div>
  )
}
