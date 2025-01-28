'use client'

import { PageHeader } from '@/components/common/PageHeader'
import { 
  LayoutDashboard, Users, BookOpen, Building, FileText, Activity, 
  Database, Users2, Briefcase, IndianRupee, GraduationCap,
  Building2, Wrench, Users2Icon, Calculator, FileSpreadsheet,
  TreePine, Construction
} from 'lucide-react'
import Image from 'next/image'
import { DashboardCard } from './components/DashboardCard'

function Dashboard() {
  return (
    <div className="min-h-screen">
      <main className="pt-20">

      <PageHeader
        title="MAUD Integrated Dashboard"
        icon={Building2}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Dashboards', href: '/dashboards' },
          { label: 'MAUD Integrated Dashboard' }
        ]}
      />
      


        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 gap-6">
            {/* Revenue Section */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <IndianRupee className="mr-2" size={20} />
                Revenue
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <DashboardCard
                  title="Property Tax"
                  Icon={Building}
                  value="₹3243.9 Cr"
                  subtitle="94.2% of target (96.2% YoY)"
                />
                <DashboardCard
                  title="Water Charges"
                  Icon={Database}
                  value="₹70.3 Cr"
                  subtitle="94.4% of target (73.2% YoY)"
                />
                <DashboardCard
                  title="Advertisement"
                  Icon={FileText}
                  value="₹421.6 Cr"
                  subtitle="56.6% of target"
                />
                <DashboardCard
                  title="Trade License"
                  Icon={Briefcase}
                  value="₹421.6 Cr"
                  subtitle="88.2% of target"
                />
              </div>
            </div>

            {/* Finance Section */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <Calculator className="mr-2" size={20} />
                Finance
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <DashboardCard
                  title="Income & Expenditure"
                  Icon={Calculator}
                  value="₹421.6 Cr"
                  subtitle="Income vs Expenditure"
                />
                <DashboardCard
                  title="Assets & Liabilities"
                  Icon={Building2}
                  value="₹421.6 Cr"
                  subtitle="Assets vs Liabilities"
                />
                <DashboardCard
                  title="Budget"
                  Icon={FileSpreadsheet}
                  value="₹20,491 Cr"
                  subtitle="74% Expenditure incurred, 25% committed"
                />
              </div>
            </div>

            {/* Education Section */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <GraduationCap className="mr-2" size={20} />
                Education
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <DashboardCard
                  title="AFC"
                  Icon={Users}
                  value="2,377"
                  subtitle="87 Centers"
                />
                <DashboardCard
                  title="CFC"
                  Icon={Users}
                  value="2,377"
                  subtitle="87 Registered Schools"
                />
                <DashboardCard
                  title="Sparks Program"
                  Icon={Users}
                  value="2,377"
                  subtitle="87 Registered Schools"
                />
                <DashboardCard
                  title="SSC Results"
                  Icon={FileText}
                  value="89%"
                  subtitle="Pass percentage"
                />
              </div>
            </div>

            {/* Municipal Services */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <Wrench className="mr-2" size={20} />
                Municipal Services
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <DashboardCard
                  title="Total Service Requests"
                  Icon={FileText}
                  value="89,510"
                  subtitle=""
                />
                <DashboardCard
                  title="Today's Requests"
                  Icon={FileText}
                  value="810"
                  subtitle=""
                />
                <DashboardCard
                  title="Open Requests"
                  Icon={FileText}
                  value="33,451"
                  subtitle="91.1% within SLA, 11.1% outside SLA"
                />
                <DashboardCard
                  title="Closed Requests"
                  Icon={FileText}
                  value="33,451"
                  subtitle="91.1% within SLA, 11.1% outside SLA"
                />
              </div>
            </div>

            {/* Public Works */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <Building2 className="mr-2" size={20} />
                Public Works
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <DashboardCard
                  title="Total Works"
                  Icon={Building2}
                  value="17,519"
                  subtitle=""
                />
                <DashboardCard
                  title="Target Works"
                  Icon={Building2}
                  value="12,451"
                  subtitle="78.9% from total"
                />
              </div>
            </div>

            {/* Networks */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <Activity className="mr-2" size={20} />
                Networks
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <DashboardCard
                  title="Drainage Network"
                  Icon={Activity}
                  value="Coming Soon"
                  subtitle=""
                />
                <DashboardCard
                  title="Road Network"
                  Icon={FileText}
                  value="Coming Soon"
                  subtitle=""
                />
                <DashboardCard
                  title="Water Network"
                  Icon={Database}
                  value="Coming Soon"
                  subtitle=""
                />
              </div>
            </div>

            {/* Council Meetings */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <Users2 className="mr-2" size={20} />
                Council Meetings
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <DashboardCard
                  title="MPL Council"
                  Icon={Users2}
                  value="67"
                  subtitle="Last Meeting: 26 AUG, 2018"
                />
                <DashboardCard
                  title="Standing Committee"
                  Icon={Users2}
                  value="67"
                  subtitle="Last Meeting: 26 AUG, 2018"
                />
                <DashboardCard
                  title="Contract Committee"
                  Icon={Users2}
                  value="67"
                  subtitle="Last Meeting: 26 AUG, 2018"
                />
                <DashboardCard
                  title="MPL Corporation"
                  Icon={Users2}
                  value="67"
                  subtitle="Last Meeting: 26 AUG, 2018"
                />
              </div>
            </div>

            {/* Drone Based Monitoring */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                {/* <Drone className="mr-2" size={20} /> */}
                Drone Based Monitoring and Ranking
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <DashboardCard
                  title="Green Space"
                  Icon={TreePine}
                  value="2,377"
                  subtitle="87.2 Per sqkm"
                />
                <DashboardCard
                  title="Roads quality"
                  Icon={FileText}
                  value="154679.2 km"
                  subtitle="96.5% of total"
                />
                <DashboardCard
                  title="Building compliance"
                  Icon={Building}
                  value="400"
                  subtitle="Authorized & Compliant"
                />
                <DashboardCard
                  title="Blackspots"
                  Icon={Construction}
                  value="45%"
                  subtitle="87 Cleaned during drone flight"
                />
              </div>
            </div>

            {/* LCMS Rollout */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <FileSpreadsheet className="mr-2" size={20} />
                LCMS Rollout
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <DashboardCard
                  title="Target"
                  Icon={FileSpreadsheet}
                  value="17,519"
                  subtitle=""
                />
                <DashboardCard
                  title="Records"
                  Icon={FileSpreadsheet}
                  value="12,451"
                  subtitle=""
                />
                <DashboardCard
                  title="Collection"
                  Icon={FileSpreadsheet}
                  value="1,451"
                  subtitle=""
                />
              </div>
            </div>

            {/* HR */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <Users2 className="mr-2" size={20} />
                HR
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <DashboardCard
                  title="Total Employees"
                  Icon={Users2}
                  value="17,691"
                  subtitle="94% Regular, 84% Working"
                />
                <DashboardCard
                  title="Total Leaves"
                  Icon={FileText}
                  value="17,691"
                  subtitle="ON% EL/CL, 17% ML/CCL"
                />
              </div>
            </div>

            {/* Asset Management */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <Building2 className="mr-2" size={20} />
                Asset Management
              </h2>
              <div className="grid grid-cols-1 gap-4">
                <DashboardCard
                  title="Coming Soon"
                  Icon={Building2}
                  value=""
                  subtitle=""
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default function IntegratedMAUDDashboardPage() {
  return (
    <Dashboard />
  )
}
