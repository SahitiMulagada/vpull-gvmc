'use client'

import { DashboardLayout } from '@/components/partner/DashboardLayout'
import { DirectoryContent } from '@/components/partner/DirectoryContent'

export default function DataDirectoryPage() {
  return (
    <DashboardLayout>
      <DirectoryContent type="data" />
    </DashboardLayout>
  )
}
