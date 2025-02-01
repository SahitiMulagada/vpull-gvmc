'use client'

import { DashboardLayout } from '@/components/partner/DashboardLayout'
import { DirectoryContent } from '@/components/partner/DirectoryContent'

export default function PartnerDirectoryPage() {
  return (
    <DashboardLayout>
      <DirectoryContent type="partner" />
    </DashboardLayout>
  )
}
