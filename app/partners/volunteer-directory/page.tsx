'use client'

import { DashboardLayout } from '@/components/partner/DashboardLayout'
import { DirectoryContent } from '@/components/partner/DirectoryContent'

export default function VolunteerDirectoryPage() {
  return (
    <DashboardLayout>
      <DirectoryContent type="volunteer" />
    </DashboardLayout>
  )
}
