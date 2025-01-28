'use client'

import { FileText, Search, Download, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

interface Tender {
  id: string
  title: string
  referenceNumber: string
  publishDate: string
  closingDate: string
  department: string
  documentLink: string
  description: string
}

interface TendersListProps {
  tenders: Tender[]
}

export default function TendersList({ tenders }: TendersListProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const tendersPerPage = 10
  const totalTenders = tenders.length
  const totalPages = Math.ceil(totalTenders / tendersPerPage)

  // Get current tenders
  const indexOfLastTender = currentPage * tendersPerPage
  const indexOfFirstTender = indexOfLastTender - tendersPerPage
  const currentTenders = tenders.slice(indexOfFirstTender, indexOfLastTender)

  // Function to check if tender is closed
  const getTenderStatus = (closingDate: string) => {
    const today = new Date()
    const [day, month, year] = closingDate.split('-').map(Number)
    const closeDate = new Date(year, month - 1, day) // month is 0-indexed in Date constructor
    return closeDate < today ? 'Closed' : 'Active'
  }

  // Function to get status color
  const getStatusColor = (status: string) => {
    return status === 'Active' ? 'text-green-600' : 'text-red-600'
  }

  // Change page
  const paginate = (pageNumber: number) => setCurrentPage(pageNumber)

  return (
    <>
      {/* Search Section */}
      <div className="mb-8">
        <div className="flex gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search tenders by title or reference number"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <Search size={20} />
            Search
          </button>
        </div>
      </div>

      {/* Tenders List */}
      <div className="space-y-6">
        {currentTenders.map((tender) => {
          const status = getTenderStatus(tender.closingDate)
          return (
            <div
              key={tender.id}
              className="bg-white rounded-lg shadow-md p-6 border border-gray-100"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xl font-semibold text-gray-800">
                      {tender.title}
                    </h3>
                    <span className={`inline-block px-3 py-1 text-sm font-semibold ${getStatusColor(status)} bg-gray-100 rounded-full`}>
                      {status}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">{tender.description}</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Reference Number:</span>
                      <p className="font-medium">{tender.referenceNumber}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Published Date:</span>
                      <p className="font-medium">{tender.publishDate}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Closing Date:</span>
                      <p className="font-medium">{tender.closingDate}</p>
                    </div>
                    <div>
                      <span className="text-gray-500">Department:</span>
                      <p className="font-medium">{tender.department}</p>
                    </div>
                  </div>
                </div>
                <a
                  href={tender.documentLink}
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-700 ml-6"
                >
                  <Download size={20} />
                  <span>Download</span>
                </a>
              </div>
            </div>
          )
        })}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8 flex justify-between items-center">
          <div className="text-sm text-gray-700">
            Showing <span className="font-medium">{indexOfFirstTender + 1}</span> to{' '}
            <span className="font-medium">
              {Math.min(indexOfLastTender, totalTenders)}
            </span>{' '}
            of <span className="font-medium">{totalTenders}</span> results
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
            >
              <ChevronLeft size={16} />
              Previous
            </button>
            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
