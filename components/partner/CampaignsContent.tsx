'use client'

import { Megaphone } from 'lucide-react'

export const CampaignsContent = () => {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-50 border-2 border-blue-100 rounded-lg">
            <Megaphone className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-blue-700">Campaigns</h2>
            <p className="text-gray-600">Join and support our community campaigns</p>
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center justify-center text-center p-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
        <div className="w-16 h-16 mb-4">
          <svg className="w-full h-full text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">No Active Campaigns</h3>
        <p className="text-gray-500 max-w-sm">
          There are currently no active campaigns. Check back later for opportunities to participate in community initiatives.
        </p>
      </div>
    </div>
  )
}
