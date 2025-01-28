'use client'

import { useState } from 'react'

interface LocationFiltersProps {
  onGetData: (filters: {
    district: string;
    mandal: string;
    gramPanchayat: string;
  }) => void;
}

export default function LocationFilters({ onGetData }: LocationFiltersProps) {
  const [district, setDistrict] = useState('')
  const [mandal, setMandal] = useState('')
  const [gramPanchayat, setGramPanchayat] = useState('')

  // Sample data - replace with actual data
  const districts = ['Visakhapatnam', 'Krishna', 'Guntur', 'East Godavari']
  const mandals = ['Mandal 1', 'Mandal 2', 'Mandal 3']
  const gramPanchayats = ['GP 1', 'GP 2', 'GP 3']

  const handleGetData = () => {
    onGetData({
      district,
      mandal,
      gramPanchayat
    })
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="grid md:grid-cols-4 gap-4 items-end">
        <div>
          <label htmlFor="district" className="block text-sm font-medium text-gray-700 mb-1">
            District
          </label>
          <select
            id="district"
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select District</option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="mandal" className="block text-sm font-medium text-gray-700 mb-1">
            Mandal
          </label>
          <select
            id="mandal"
            value={mandal}
            onChange={(e) => setMandal(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Mandal</option>
            {mandals.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="gramPanchayat" className="block text-sm font-medium text-gray-700 mb-1">
            Gram Panchayat
          </label>
          <select
            id="gramPanchayat"
            value={gramPanchayat}
            onChange={(e) => setGramPanchayat(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Gram Panchayat</option>
            {gramPanchayats.map((gp) => (
              <option key={gp} value={gp}>
                {gp}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleGetData}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 flex items-center justify-center gap-2"
        >
          Get Data
        </button>
      </div>
    </div>
  )
}
