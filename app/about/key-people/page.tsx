'use client'

import Image from 'next/image'
import keyPeopleData from '../../../data/key-people.json'
import { Users, Search, ArrowUpDown, ChevronDown, ChevronUp } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { useTheme } from '@/contexts/ThemeContext'
import { useState, useMemo } from 'react'
import { Input } from '../../../components/ui/input'

export default function KeyPeoplePage() {
  const { colors } = useTheme()
  const [searchTerm, setSearchTerm] = useState('')
  const [sortConfig, setSortConfig] = useState({ key: '', direction: '' })

  // Sort function
  const sortData = (data, key, direction) => {
    return [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1
      return 0
    })
  }

  // Handle sort
  const handleSort = (key) => {
    let direction = 'asc'
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc'
    }
    setSortConfig({ key, direction })
  }

  // Filter and sort data
  const filteredAndSortedData = useMemo(() => {
    let filtered = keyPeopleData.corporateOffice.filter(contact => 
      Object.values(contact).some(value => 
        value.toLowerCase().includes(searchTerm.toLowerCase())
      )
    )
    
    if (sortConfig.key) {
      filtered = sortData(filtered, sortConfig.key, sortConfig.direction)
    }
    
    return filtered
  }, [searchTerm, sortConfig])

  // Sort indicator component
  const SortIndicator = ({ column }) => {
    if (sortConfig.key !== column) {
      return <ArrowUpDown className="w-4 h-4 ml-1" />
    }
    return sortConfig.direction === 'asc' 
      ? <ChevronUp className="w-4 h-4 ml-1" />
      : <ChevronDown className="w-4 h-4 ml-1" />
  }

  return (
    <div className="min-h-screen">
      <main className="relative overflow-hidden pt-28" >
        <PageHeader
          title="Key People"
          icon={Users}
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'About', href: '/about' },
            { label: 'Key People' }
          ]}
        />
        
        <div className={colors.pageContent}>
          <div className="container mx-auto px-4 py-8">
            {/* Administrative Officers Section */}
            <div className="max-w-2xl mb-12">
              <div className="grid grid-cols-2 gap-6">
                {keyPeopleData.administrativeOfficers.map((officer, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden group flex flex-col h-[360px] animated-border hover:shadow-xl transition-shadow">
                    <div className="p-6 flex-grow">
                      <div className="relative w-40 h-40 mx-auto mb-4">
                        <Image
                          src={officer.image}
                          alt={officer.name}
                          fill
                          className="rounded-full object-cover"
                        />
                      </div>
                    </div>
                    <div className="px-6 py-4 relative bg-white min-h-[100px] text-center">
                      <div className="absolute inset-0 bg-gradient-to-b from-blue-600 to-blue-700 transform translate-y-full transition-transform duration-300 ease-in-out group-hover:translate-y-0"></div>
                      <div className="relative z-10 transition-colors duration-300 group-hover:text-white">
                        <h3 className="text-lg font-semibold mb-2">{officer.name}</h3>
                        <p className="text-sm group-hover:text-blue-100">{officer.position}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Corporate Office Contact Details Section */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Corporate Office Contact Details</h2>
              
              {/* Search Bar */}
              <div className="mb-4">
                <div className="relative max-w-sm">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="text"
                    placeholder="Search contacts..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
                <div className="overflow-x-auto">
                  <table className="w-full divide-y divide-gray-200">
                    <thead className={colors.tableHeader}>
                      <tr>
                        <th 
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-opacity-80 w-1/4"
                          onClick={() => handleSort('designation')}
                        >
                          <div className="flex items-center">
                            Designation
                            <SortIndicator column="designation" />
                          </div>
                        </th>
                        <th 
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-opacity-80 w-1/4"
                          onClick={() => handleSort('name')}
                        >
                          <div className="flex items-center">
                            Name
                            <SortIndicator column="name" />
                          </div>
                        </th>
                        <th 
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-opacity-80 w-1/4"
                          onClick={() => handleSort('phone')}
                        >
                          <div className="flex items-center">
                            Phone
                            <SortIndicator column="phone" />
                          </div>
                        </th>
                        <th 
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-opacity-80 w-1/4"
                          onClick={() => handleSort('email')}
                        >
                          <div className="flex items-center">
                            Email
                            <SortIndicator column="email" />
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredAndSortedData.map((contact, index) => (
                        <tr key={index} className="hover:bg-gray-50 transition-colors duration-150">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{contact.designation}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{contact.name}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{contact.phone}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <a 
                              href={`mailto:${contact.email}`}
                              className="text-blue-600 hover:text-blue-800 transition-colors duration-150"
                            >
                              {contact.email}
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
