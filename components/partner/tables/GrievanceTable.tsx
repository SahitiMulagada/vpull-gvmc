import { useState } from 'react';
// import { GrievanceCards } from '../GrievanceCards'
import { Grievance } from '../types'
import { useRouter } from 'next/navigation';

interface CardData {
  id: string;
  title: string;
  count: number;
  icon: JSX.Element;
  gradient: string;
  bgGradient: string;
}

export function GrievanceTable() {
  // const sampleGrievances: Grievance[] = [
  //   { id: 'GR001', subject: 'Water Supply Issue', status: 'Open', date: '2024-03-15' },
  //   { id: 'GR002', subject: 'Street Light Not Working', status: 'In Progress', date: '2024-03-14' },
  //   { id: 'GR003', subject: 'Garbage Collection', status: 'Resolved', date: '2024-03-12' },
  // ]

  const [activeCard, setActiveCard] = useState<string>('registered');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    category: '',
    city: '',
    sachivalayam: '',
    problem: '',
    images: [] as File[],
    documents: [] as File[]
  });

  // Sample data for dropdowns
  const categories = ['Water Supply', 'Roads', 'Sanitation', 'Street Lights', 'Others'];
  const cities = ['Vijayawada', 'Guntur', 'Visakhapatnam', 'Tirupati'];
  const sachivalayams = ['Sachivalayam 1', 'Sachivalayam 2', 'Sachivalayam 3'];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'images' | 'documents') => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setFormData(prev => ({
        ...prev,
        [type]: [...prev[type], ...files]
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add your form submission logic here
    setIsModalOpen(false);
  };

  const router = useRouter();

  const handleTicketClick = (ticketId: string) => {
    router.push(`/citizen/grievances/ticketdetails?ticketId=${ticketId}`);
  };

  const cards: CardData[] = [
    {
      id: 'registered',
      title: 'Registered',
      count: 25,
      gradient: 'from-blue-400 to-blue-600',
      bgGradient: 'from-blue-50 via-blue-50/80 to-white',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      id: 'inprogress',
      title: 'In Progress',
      count: 15,
      gradient: 'from-amber-400 to-amber-600',
      bgGradient: 'from-amber-50 via-amber-50/80 to-white',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      id: 'redressed',
      title: 'Redressed',
      count: 10,
      gradient: 'from-green-400 to-green-600',
      bgGradient: 'from-green-50 via-green-50/80 to-white',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      id: 'reopened',
      title: 'Reopened',
      count: 5,
      gradient: 'from-purple-400 to-purple-600',
      bgGradient: 'from-purple-50 via-purple-50/80 to-white',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
    },
  ];

  const grievanceData = [
    {
      id: 1,
      ticketId: "2000035817",
      category: "category one",
      subCategory: "sub-category one",
      createdOn: "20-01-2025",
      status: 'Open',
    },
    {
      id: 2,
      ticketId: "2000035816",
      category: "category Two",
      subCategory: "sub-category Two",
      createdOn: "20-01-2025",
      status: 'In Progress',
    
    },
    {
      id: 3,
      ticketId: "2000035815",
      category: "category Two",
      subCategory: "sub-category Two",
      createdOn: "20-01-2025",
      status: 'Resolved',
    },
    {
      id: 4,
      ticketId: "2000035814",
      category: "category Two",
      subCategory: "sub-category Two",
      createdOn: "20-01-2025",
      status: 'In Progress',
    }
  ];

  return (
    <>
      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6 pb-4 border-b">
              <div>
                <h2 className="text-2xl font-semibold text-gray-800">Add New Grievance</h2>
                <p className="text-sm text-gray-500 mt-1">Please fill in the details below to submit your grievance</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* File Upload Section */}
              <div className="bg-gray-50 p-4 rounded-lg border border-dashed border-gray-300">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Upload Files
                  </label>
                  <p className="text-xs text-gray-500">
                    Upload images (.jpg, .png) or documents (.pdf, .doc, .docx)
                  </p>
                  <div className="mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md hover:border-blue-500 transition-colors duration-200">
                    <div className="space-y-1 text-center">
                      <svg
                        className="mx-auto h-12 w-12 text-gray-400"
                        stroke="currentColor"
                        fill="none"
                        viewBox="0 0 48 48"
                      >
                        <path
                          d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m0 0l4-4m-4 4l-4 4m8-12V12a4 4 0 00-4-4h-12"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <div className="flex text-sm text-gray-600">
                        <label className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500">
                          <span>Upload files</span>
                          <input
                            type="file"
                            multiple
                            accept="image/*,.pdf,.doc,.docx"
                            onChange={(e) => handleFileChange(e, 'images')}
                            className="sr-only"
                          />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs text-gray-500">Up to 10 files</p>
                    </div>
                  </div>
                  {formData.images.length > 0 && (
                    <div className="mt-2">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Selected files:</h4>
                      <div className="flex flex-wrap gap-2">
                        {formData.images.map((file, index) => (
                          <div
                            key={index}
                            className="flex items-center bg-blue-50 text-blue-700 text-sm rounded-full px-3 py-1"
                          >
                            <span className="truncate max-w-[150px]">{file.name}</span>
                            <button
                              type="button"
                              onClick={() => {
                                const newFiles = [...formData.images];
                                newFiles.splice(index, 1);
                                setFormData(prev => ({ ...prev, images: newFiles }));
                              }}
                              className="ml-2 text-blue-500 hover:text-blue-700"
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Dropdowns Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    City
                  </label>
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select City</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Sachivalayam
                  </label>
                  <select
                    name="sachivalayam"
                    value={formData.sachivalayam}
                    onChange={handleInputChange}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select Sachivalayam</option>
                    {sachivalayams.map((sachivalayam) => (
                      <option key={sachivalayam} value={sachivalayam}>
                        {sachivalayam}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Problem Description */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Describe Your Problem
                </label>
                <textarea
                  name="problem"
                  value={formData.problem}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Please provide detailed information about your grievance..."
                  required
                />
              </div>

              {/* Submit Button */}
              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="mr-3 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  {/* <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                    />
                  </svg> */}
                  Submit Grievance
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grievanceCardssctn">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card) => (
            <div
              key={card.id}
              onClick={() => setActiveCard(card.id)}
              className={`group relative flex items-center space-x-4 p-4 rounded-lg border transition-all duration-300
                  ${activeCard === card.id
                  ? `border-${card.gradient.split('-')[1]}-200 shadow-lg bg-gradient-to-br ${card.bgGradient}`
                  : `border-gray-100 bg-gradient-to-br ${card.bgGradient} hover:shadow-sm hover:border-${card.gradient.split('-')[1]}-200`
                }`}
            >
              <div className={`flex-shrink-0 rounded-lg p-2.5 transition-all duration-200
                  ${activeCard === card.id
                  ? `bg-gradient-to-br ${card.gradient} text-white shadow-lg`
                  : `bg-gradient-to-br ${card.gradient} text-white hover:shadow-md`
                }`}>
                {card.icon}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className={`text-sm font-medium truncate transition-colors duration-200
                    ${activeCard === card.id
                    ? `text-${card.gradient.split('-')[1]}-700`
                    : `text-${card.gradient.split('-')[1]}-600`
                  }`}>
                  {card.title}
                </h3>
                <div className="flex items-center space-x-1">
                  <span className={`text-2xl font-bold
                      ${activeCard === card.id
                      ? `text-${card.gradient.split('-')[1]}-900`
                      : 'text-gray-700'
                    }`}>
                    {card.count}
                  </span>
                  <span className={`text-sm
                      ${activeCard === card.id
                      ? `text-${card.gradient.split('-')[1]}-600`
                      : 'text-gray-500'
                    }`}>
                    cases
                  </span>
                </div>
              </div>

              <div className={`absolute right-2 top-1/2 -translate-y-1/2 w-1.5 h-8 rounded-full transition-all duration-300
                  ${activeCard === card.id
                  ? `bg-gradient-to-b ${card.gradient}`
                  : 'bg-transparent'
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6 mb-8 mt-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Grievances</h2>
          <button
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
            onClick={() => setIsModalOpen(true)}
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            Add Grievance
          </button>
        </div>
        <table className="w-full">
          <thead>
            <tr className="text-left text-sm text-gray-500">
              <th className="pb-3">Sno</th>
              <th className="pb-3">Ticket ID</th>
              <th className="pb-3">Category</th>
              <th className="pb-3">Sub-category</th>
              <th className="pb-3">Created On</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {grievanceData.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="py-3">{item.id}</td>
                <td className="py-3">
                  <button
                    className="text-blue-600 hover:underline focus:outline-none"
                    onClick={() => handleTicketClick(item.ticketId)}
                  >
                    {item.ticketId}
                  </button>
                </td>
                <td className="py-3">{item.category}</td>
                <td className="py-3">{item.subCategory}</td>
                <td className="py-3">{item.createdOn}</td>
                <td className="py-3">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  item.status === 'Open' ? 'bg-yellow-100 text-yellow-800' :
                  item.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {item.status}
                </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}