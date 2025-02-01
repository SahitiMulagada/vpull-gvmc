import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { Loader2 } from 'lucide-react'

// Dynamically import directory components with loading
const VolunteerDirectoryContent = dynamic(
  () => import('./VolunteerDirectoryContent').then(mod => mod.default),
  {
    loading: () => <LoadingState title="Loading Volunteer Directory..." />
  }
)

const PartnerDirectoryContent = dynamic(
  () => import('./PartnerDirectoryContent').then(mod => mod.default),
  {
    loading: () => <LoadingState title="Loading Partner Directory..." />
  }
)

const DataDirectoryContent = dynamic(
  () => import('./DataDirectoryContent').then(mod => mod.default),
  {
    loading: () => <LoadingState title="Loading Data Directory..." />
  }
)

interface Props {
  type: 'volunteer' | 'partner' | 'data'
}

function LoadingState({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Loader2 className="w-8 h-8 text-blue-500 animate-spin mb-4" />
      <h3 className="text-lg font-medium text-gray-700">{title}</h3>
      <p className="text-sm text-gray-500 mt-2">Please wait while we load the directory...</p>
    </div>
  )
}

export function DirectoryContent({ type }: Props) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    return () => setMounted(false)
  }, [])

  if (!mounted) return null

  const titles = {
    volunteer: 'Volunteer Directory',
    partner: 'Partner Directory',
    data: 'Data Directory'
  }

  return (
    <div className="space-y-6">
      <div className="border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-900">{titles[type]}</h2>
      </div>
      
      <div className="transition-all duration-300 ease-in-out">
        {type === 'volunteer' && <VolunteerDirectoryContent />}
        {type === 'partner' && <PartnerDirectoryContent />}
        {type === 'data' && <DataDirectoryContent />}
      </div>
    </div>
  )
}
