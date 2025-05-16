// export const dynamic = 'force-dynamic'
// export const revalidate = 3600 // Revalidate every hour

import { Target } from 'lucide-react'
import PageHeader from '../../../components/common/page-header'

export default function VisionMissionPage() {
  return (
    <div className="">
      <main className="flex-grow">
        <PageHeader
          title="Vision & Mission"
          icon={Target}
          breadcrumbItems={[
            { label: 'Home' },
            { label: 'About' },
            { label: 'Vision & Mission' }
          ]}
        />
        <div className="container mx-auto px-4 py-8">
          <p className="mb-4">
            Our vision is to create a clean, green, and healthy Andhra Pradesh through effective waste management and sanitation practices.
          </p>
          <p>
            Our mission is to implement innovative solutions, engage communities, and promote sustainable practices to achieve a Swachh Andhra Pradesh.
          </p>
        </div>
      </main>
    </div>
  )
}
