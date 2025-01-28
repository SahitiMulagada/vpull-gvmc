'use client'

import { useState } from 'react'
import PageHeader from '../../../components/common/page-header'
import { Search, FileText, ChevronDown, ChevronUp } from 'lucide-react'
import { useTheme } from '../../../contexts/ThemeContext'

type SortField = 'number' | 'date' | 'department' | 'subject'
type SortDirection = 'asc' | 'desc'

const guidelines = [
  {
    number: 'GL-2023-001',
    date: '2023-12-01',
    department: 'Municipal Administration',
    subject: 'Guidelines for Solid Waste Management in Urban Areas',
    downloadLink: '/guidelines/gl-2023-001.pdf'
  },
  {
    number: 'GL-2023-002',
    date: '2023-11-15',
    department: 'Urban Development',
    subject: 'Best Practices for Public Sanitation Maintenance',
    downloadLink: '/guidelines/gl-2023-002.pdf'
  },
  {
    number: 'GL-2023-003',
    date: '2023-11-01',
    department: 'Community Engagement',
    subject: 'Public Participation Framework',
    downloadLink: '/guidelines/gl-2023-003.pdf'
  }
]

export default function GuidelinesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortField, setSortField] = useState<SortField>('date')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')
  const { theme } = useTheme()

  const getThemeStyles = () => {
    switch (theme) {
      case 'nature':
        return 'bg-green-50'
      case 'ocean':
        return 'bg-blue-50'
      case 'tdp':
        return 'bg-yellow-50'
      case 'bjp':
        return 'bg-orange-50'
      case 'janasena':
        return 'bg-red-50'
      default:
        return 'bg-blue-50'
    }
  }

  const getThemeTextColor = () => {
    switch (theme) {
      case 'nature':
        return 'text-green-600'
      case 'ocean':
        return 'text-blue-600'
      case 'tdp':
        return 'text-yellow-600'
      case 'bjp':
        return 'text-orange-600'
      case 'janasena':
        return 'text-red-600'
      default:
        return 'text-blue-600'
    }
  }

  const getThemeBorderColor = () => {
    switch (theme) {
      case 'nature':
        return 'border-green-200'
      case 'ocean':
        return 'border-blue-200'
      case 'tdp':
        return 'border-yellow-200'
      case 'bjp':
        return 'border-orange-200'
      case 'janasena':
        return 'border-red-200'
      default:
        return 'border-blue-200'
    }
  }

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) return <ChevronDown className="w-4 h-4" />
    return sortDirection === 'asc' ? (
      <ChevronUp className="w-4 h-4" />
    ) : (
      <ChevronDown className="w-4 h-4" />
    )
  }

  const filteredAndSortedGuidelines = guidelines
    .filter(
      (guideline) =>
        guideline.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
        guideline.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        guideline.department.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      const aValue = a[sortField]
      const bValue = b[sortField]
      const modifier = sortDirection === 'asc' ? 1 : -1

      return aValue > bValue ? modifier : -modifier
    })

  return (
    <div className="min-h-screen bg-white">
      <PageHeader
        title="Guidelines"
        icon={FileText}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Resources', href: '/resources' },
          { label: 'Guidelines' }
        ]}
      />
      
      <main className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <div className="mb-8 flex justify-end">
          <div className="relative w-full max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search by guideline number, subject, or department"
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className={`${getThemeStyles()} border-b-2 ${getThemeBorderColor()}`}>
                <tr>
                  {[
                    { field: 'number' as SortField, label: 'Guideline Number' },
                    { field: 'date' as SortField, label: 'Date' },
                    { field: 'department' as SortField, label: 'Department' },
                    { field: 'subject' as SortField, label: 'Subject' },
                    { field: null, label: 'Action' }
                  ].map((header, index) => (
                    <th
                      key={index}
                      scope="col"
                      className="px-6 py-4 text-left text-sm font-semibold text-gray-600"
                    >
                      {header.field ? (
                        <button
                          onClick={() => header.field && handleSort(header.field)}
                          className={`flex items-center space-x-1 hover:${getThemeTextColor()} transition-colors group`}
                        >
                          <span>{header.label}</span>
                          <span className={`text-gray-400 group-hover:${getThemeTextColor()}`}>
                            {getSortIcon(header.field)}
                          </span>
                        </button>
                      ) : (
                        header.label
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {filteredAndSortedGuidelines.map((guideline, index) => (
                  <tr
                    key={index}
                    className={`hover:${getThemeStyles()} transition-colors group`}
                  >
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">{guideline.number}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{guideline.date}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{guideline.department}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 max-w-md">{guideline.subject}</td>
                    <td className="px-6 py-4 text-sm">
                      <a
                        href={guideline.downloadLink}
                        className={`inline-flex items-center px-3 py-1.5 text-sm ${getThemeStyles()} ${getThemeTextColor()} rounded-lg hover:${getThemeTextColor()} hover:bg-opacity-100 hover:text-white transition-all group-hover:scale-105`}
                      >
                        <FileText className="w-4 h-4 mr-1.5" />
                        Download
                      </a>
                    </td>
                  </tr>
                ))}
                {filteredAndSortedGuidelines.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                      No results found for "{searchQuery}"
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
