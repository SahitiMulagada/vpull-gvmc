'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { AlertCircle, Home, RefreshCw } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 mb-6 bg-red-100 rounded-lg">
          <AlertCircle className="w-8 h-8 text-red-500" />
        </div>
        <h1 className="mb-4 text-3xl font-bold text-gray-900">Something went wrong</h1>
        <p className="mb-8 text-lg text-gray-600">
          {error.message || "We're having trouble processing your request. Please try again."}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={reset}
            className="inline-flex items-center px-6 py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
          >
            <Home className="w-5 h-5 mr-2" />
            Go home
          </Link>
        </div>
      </div>
    </div>
  )
}
