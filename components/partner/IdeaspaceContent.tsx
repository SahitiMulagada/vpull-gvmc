'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, X, Upload, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'
import { sectionConfigs } from '@/lib/partner-sections'
import { toast } from 'react-toastify'
import service from '@/app/store/baseapiservice';

interface Idea {
  id: string
  title: string
  status: 'under_review' | 'published' | 'rejected'
  description: string
  impact: string
  dependencies: string
  submittedDate: string
  author: {
    name: string
    role: string
  }
  isMyIdea?: boolean
}

const mockIdeas: Idea[] = [
  {
    id: '1',
    title: 'Smart Street Lighting System',
    status: 'published',
    description: 'Implement IoT-based smart street lighting that adjusts based on time and movement',
    impact: 'Reduced energy consumption and improved safety',
    dependencies: 'IoT infrastructure, GVMC approval',
    submittedDate: '2024-01-15',
    author: {
      name: 'Priya Sharma',
      role: 'Urban Planning Expert'
    }
  },
  {
    id: '2',
    title: 'Community Recycling Centers',
    status: 'under_review',
    description: 'Set up neighborhood recycling centers with sorting facilities',
    impact: 'Better waste management and environmental sustainability',
    dependencies: 'Land allocation, Waste management system integration',
    submittedDate: '2024-01-20',
    author: {
      name: 'John Doe',
      role: 'Environmental Consultant'
    },
    isMyIdea: true
  },
  {
    id: '3',
    title: 'Urban Farming Initiative',
    status: 'published',
    description: 'Convert unused urban spaces into community gardens',
    impact: 'Food security and community engagement',
    dependencies: 'Land permits, Water supply',
    submittedDate: '2024-01-18',
    author: {
      name: 'Sarah Chen',
      role: 'Community Leader'
    }
  },
  {
    id: '4',
    title: 'Digital Citizen Services Kiosks',
    status: 'under_review',
    description: 'Install self-service kiosks for common municipal services',
    impact: 'Improved accessibility to government services',
    dependencies: 'Hardware procurement, Software development',
    submittedDate: '2024-01-22',
    author: {
      name: 'John Doe',
      role: 'Environmental Consultant'
    },
    isMyIdea: true
  },
]




function NewIdeaPanel({ onClose }: { onClose: () => void }) {




  const [formData, setFormData] = useState({
    title: '',
    description: '',
    impact: '',
    dependencies: '',
  })
  const [fileBase64, setFileBase64] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFileBase64(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }
  
  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      const userData = JSON.parse(localStorage.getItem('userData') || '{}');
      const payload = {
        ...formData,
        pst_ctgy: 1,
        file: fileBase64,
        user_id: userData.user_id ? userData.user_id : userData.insertId
      }
      console.log(payload, "payload")
      const res = await service.post('/public/web/vpull/idea/submit', payload)
      if (res.status === 200) {
        toast.success('Idea submitted successfully!')
        onClose()
      } else {
        toast.error(res.data?.message || 'Submission failed.')
      }
    } catch (err: any) {
      console.error(err)
      toast.error(err.message || 'Something went wrong.')
    } finally {
      setIsSubmitting(false)
    }
  }


  return (
    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 z-50">
      <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="fixed inset-y-0 right-0 flex max-w-full">
            <div className="w-screen">
              <div className="flex h-full flex-col bg-white shadow-xl">
                {/* Panel Header */}
                <div className="flex items-center justify-between p-6 border-b">
                  <h3 className="text-xl font-semibold text-gray-900">Submit New Idea</h3>
                  <button
                    onClick={onClose}
                    className="p-2 rounded-lg hover:bg-gray-100"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>

                {/* Panel Content */}
                <div className="flex-1 overflow-y-auto p-6">
                  <form className="max-w-3xl mx-auto space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Title
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Enter idea title"
                        value={formData.title} onChange={handleChange} 
                      />

                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Description
                      </label>
                      <textarea
                        rows={4}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Describe your idea in detail"
                        value={formData.description} onChange={handleChange} 
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Expected Impact
                      </label>
                      <textarea
                        rows={3}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="What impact will this idea have?"
                        value={formData.impact} onChange={handleChange} 
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Dependencies
                      </label>
                      <textarea
                        rows={3}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="List any dependencies or requirements"
                        value={formData.dependencies} onChange={handleChange}  
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Supporting Documents
                      </label>
                      <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg">
                        <div className="space-y-1 text-center">
                          <Upload className="mx-auto h-12 w-12 text-gray-400" />
                          <div className="flex text-sm text-gray-600">
                            <label
                              htmlFor="file-upload"
                              className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
                            >
                              <span>Upload a file</span>
                              <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".pdf,.doc,.docx" onChange={handleFileChange} />
                            </label>
                            <p className="pl-1">or drag and drop</p>
                          </div>
                          <p className="text-xs text-gray-500">
                            PDF, DOC up to 10MB
                          </p>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>

                {/* Panel Footer */}
                <div className="border-t p-6">
                  <div className="flex gap-4 justify-end max-w-3xl mx-auto">
                    <button
                      onClick={onClose}
                      className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button onClick={handleSubmit} disabled={isSubmitting}
                      className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
                    >
                    {isSubmitting ? 'Submitting...' : 'Submit Idea'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function IdeaspaceContent() {
  const router = useRouter()
  const [showNewIdeaPanel, setShowNewIdeaPanel] = useState(false)
  const [showMyIdeas, setShowMyIdeas] = useState(false)
  const config = sectionConfigs.ideaspace
  const Icon = config.icon

  const filteredIdeas = showMyIdeas
    ? mockIdeas.filter(idea => idea.isMyIdea && ['under_review', 'published'].includes(idea.status))
    : mockIdeas.filter(idea => idea.status === 'published')

  const handleIdeaClick = (id: string) => {
    router.push(`/partners/ideaspace/${id}`)
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <div className={cn(
          'p-3 rounded-lg',
          config.colors.bg,
          config.colors.border,
          'border-2'
        )}>
          <Icon className={cn('w-6 h-6', config.colors.icon)} />
        </div>
        <div>
          <h2 className={cn(
            'text-2xl font-bold',
            { 'text-blue-700': config.colors.bg.includes('blue'),
              'text-green-700': config.colors.bg.includes('green'),
              'text-yellow-700': config.colors.bg.includes('yellow'),
              'text-purple-700': config.colors.bg.includes('purple') }
          )}>
            {config.title}
          </h2>
          <p className="text-gray-600">
            {config.description}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex gap-4">
            <button
              onClick={() => setShowMyIdeas(!showMyIdeas)}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-md",
                showMyIdeas
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50"
              )}
            >
              My Ideas
            </button>
            <button
              onClick={() => setShowNewIdeaPanel(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              <Plus className="w-4 h-4" />
              Submit New Idea
            </button>
          </div>
        </div>

        {/* Ideas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredIdeas.map((idea) => (
            <div
              key={idea.id}
              onClick={() => handleIdeaClick(idea.id)}
              className="p-6 bg-white rounded-lg border border-gray-200 hover:border-blue-200 transition-colors cursor-pointer"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-medium text-gray-900">{idea.title}</h3>
                <span className={cn(
                  "px-2 py-1 text-xs font-medium rounded-full",
                  idea.status === 'published' ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                )}>
                  {idea.status.replace('_', ' ')}
                </span>
              </div>
              <p className="text-gray-600 mb-4">{idea.description}</p>
              <div className="flex justify-between items-end">
                <div className="space-y-1 text-sm text-gray-500">
                  <p><strong>By:</strong> {idea.author.name}</p>
                  <p><strong>Submitted:</strong> {idea.submittedDate}</p>
                </div>
                {idea.isMyIdea && (
                  <span className="text-sm text-blue-600">Your idea</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Render panel only when showNewIdeaPanel is true */}
        {showNewIdeaPanel && (
          <NewIdeaPanel onClose={() => setShowNewIdeaPanel(false)} />
        )}
      </div>
    </div>
  )
}
