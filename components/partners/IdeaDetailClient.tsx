'use client'

import { useRouter } from 'next/navigation'
// Import your necessary components

export default function IdeaDetailClient({ idea }) {
  const router = useRouter()
  
  if (!idea) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Idea Not Found</h1>
          <button 
            onClick={() => router.back()}
            className="text-blue-600 hover:text-blue-700"
          >
            Back to Ideas
          </button>
        </div>
      </div>
    )
  }
  
  // Your existing component UI code
  return (
    <div>
      {/* Your existing UI */}
    </div>
  )
} 