'use client'

import { useState } from 'react'
import { Database, Search, FileText, Download, Calendar, Tag, ExternalLink } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DataSet {
  id: string
  title: string
  description: string
  category: string
  format: string
  size: string
  lastUpdated: string
  source: string
  tags: string[]
  downloadUrl: string
}

const mockDataSets: DataSet[] = [
  {
    id: '1',
    title: 'Vizag Urban Development Statistics 2024',
    description: 'Comprehensive dataset covering urban development metrics including infrastructure, population, and civic amenities.',
    category: 'Urban Planning',
    format: 'CSV, Excel',
    size: '25 MB',
    lastUpdated: '2024-01-15',
    source: 'GVMC',
    tags: ['Infrastructure', 'Population', 'Development'],
    downloadUrl: '#'
  },
  {
    id: '2',
    title: 'Environmental Quality Indicators',
    description: 'Monthly environmental quality measurements including air quality, water quality, and green cover statistics.',
    category: 'Environment',
    format: 'JSON, CSV',
    size: '18 MB',
    lastUpdated: '2024-01-30',
    source: 'Environmental Department',
    tags: ['Air Quality', 'Water Quality', 'Green Cover'],
    downloadUrl: '#'
  },
  // Add more mock data as needed
]

export default function DataDirectoryContent() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])

  const filteredDataSets = mockDataSets.filter(dataset => {
    const matchesSearch = dataset.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dataset.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    if (selectedCategories.length === 0) return matchesSearch
    return matchesSearch && selectedCategories.includes(dataset.category)
  })

  const categories = Array.from(new Set(mockDataSets.map(d => d.category)))

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Search and Filter Section */}
        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search datasets by title or description..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategories(prev =>
                    prev.includes(category)
                      ? prev.filter(c => c !== category)
                      : [...prev, category]
                  )
                }}
                className={cn(
                  'px-3 py-1 rounded-full text-sm font-medium',
                  selectedCategories.includes(category)
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Datasets Grid */}
        <div className="space-y-6">
          {filteredDataSets.map((dataset) => (
            <div
              key={dataset.id}
              className="bg-white rounded-lg shadow-md p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <Database className="h-6 w-6 text-blue-500" />
                    <h3 className="text-lg font-semibold text-gray-900">{dataset.title}</h3>
                  </div>
                  <p className="mt-2 text-gray-600">{dataset.description}</p>
                </div>
                <a
                  href={dataset.downloadUrl}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  Download
                </a>
              </div>

              <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <FileText className="h-4 w-4" />
                  <span className="text-sm">Format: {dataset.format}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Database className="h-4 w-4" />
                  <span className="text-sm">Size: {dataset.size}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="h-4 w-4" />
                  <span className="text-sm">Updated: {dataset.lastUpdated}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <ExternalLink className="h-4 w-4" />
                  <span className="text-sm">Source: {dataset.source}</span>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 text-gray-400" />
                  <div className="flex flex-wrap gap-2">
                    {dataset.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
