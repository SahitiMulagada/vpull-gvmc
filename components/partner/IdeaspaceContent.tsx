'use client'

import React, { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Image as ImageIcon, MapPin, Paperclip, Lightbulb } from 'lucide-react'
import { cn } from '@/lib/utils'
import { toast } from 'react-toastify'
import service from '@/app/store/baseapiservice'
import { IdeaPost } from './IdeaPost'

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
    avatar?: string
  }
  isMyIdea?: boolean
  likes: number
  comments: number
  hasLiked?: boolean
  location?: string
  attachments?: Array<{
    name: string
    url: string
    type: 'image' | 'document'
  }>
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
      role: 'Urban Planning Expert',
      avatar: '/assets/avatars/avatar1.jpg'
    },
    likes: 24,
    comments: 5,
    hasLiked: false,
    location: 'Visakhapatnam, Zone 1',
    attachments: [
      {
        name: 'Project Diagram',
        url: '/assets/ideas/smart-lighting-diagram.jpg',
        type: 'image'
      },
      {
        name: 'Proposal Document',
        url: '/assets/ideas/smart-lighting-proposal.pdf',
        type: 'document'
      }
    ]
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
    isMyIdea: true,
    likes: 12,
    comments: 3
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
    },
    likes: 15,
    comments: 4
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
    isMyIdea: true,
    likes: 8,
    comments: 2
  },
]

const NewIdeaInput = () => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [newIdeaDescription, setNewIdeaDescription] = useState('')
  const [newIdeaTitle, setNewIdeaTitle] = useState('')
  const [isInputFocused, setIsInputFocused] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [selectedLocation, setSelectedLocation] = useState('')
  const [errors, setErrors] = useState<{title?: string; description?: string}>({})

  const validateForm = () => {
    const newErrors: {title?: string; description?: string} = {}

    if (!newIdeaTitle.trim()) {
      newErrors.title = 'Title is required'
    }

    if (newIdeaDescription.trim().length < 20) {
      newErrors.description = 'Description must be at least 20 characters long'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmitIdea = async () => {
    if (!validateForm()) return

    try {
      const userData = JSON.parse(localStorage.getItem('userData') || '{}');
      const payload = {
        title: newIdeaTitle,
        description: newIdeaDescription,
        pst_ctgy: 1,
        file: selectedFile,
        location: selectedLocation,
        user_id: userData.user_id ? userData.user_id : userData.insertId
      }
      console.log(payload, "payload")
      const res = await service.post('/public/web/vpull/idea/submit', payload)
      if (res.status === 200) {
        toast.success('Idea submitted successfully!')
        setNewIdeaTitle('')
        setNewIdeaDescription('')
        setSelectedFile(null)
        setSelectedLocation('')
        setIsInputFocused(false)
        setErrors({})
      } else {
        toast.error(res.data?.message || 'Submission failed.')
      }
    } catch (error) {
      toast.error('Failed to submit idea')
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
      <div 
        className={cn(
          "border rounded-lg transition-all duration-200",
          isInputFocused ? "border-blue-500" : "border-gray-200 hover:border-gray-300"
        )}
      >
        <textarea
          placeholder="Share your idea with the community... (minimum 20 characters)"
          className={cn(
            "w-full p-4 resize-none border-none focus:ring-0 focus:outline-none",
            errors.description && "border-red-500"
          )}
          rows={isInputFocused ? 4 : 2}
          value={newIdeaDescription}
          onChange={(e) => {
            setNewIdeaDescription(e.target.value)
            setErrors(prev => ({ ...prev, description: undefined }))
          }}
          onFocus={() => setIsInputFocused(true)}
        />
        {errors.description && (
          <p className="text-red-500 text-sm px-4">{errors.description}</p>
        )}
        {isInputFocused && (
          <div>
            <div className="px-4 pt-2">
              <input
                type="text"
                value={newIdeaTitle}
                onChange={(e) => {
                  setNewIdeaTitle(e.target.value)
                  setErrors(prev => ({ ...prev, title: undefined }))
                }}
                placeholder="Give your idea a title"
                className={cn(
                  "w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
                  errors.title && "border-red-500"
                )}
              />
              {errors.title && (
                <p className="text-red-500 text-sm mt-1">{errors.title}</p>
              )}
            </div>
            <div className="flex items-center justify-between p-4 border-t mt-2">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 text-gray-600 hover:text-blue-600"
                >
                  <ImageIcon size={20} />
                  <span>Photo</span>
                </button>
                <button
                  type="button"
                  className="flex items-center gap-2 text-gray-600 hover:text-blue-600"
                >
                  <Paperclip size={20} />
                  <span>Attachment</span>
                </button>
                <button
                  type="button"
                  className="flex items-center gap-2 text-gray-600 hover:text-blue-600"
                >
                  <MapPin size={20} />
                  <span>Location</span>
                </button>
              </div>
              <button
                onClick={handleSubmitIdea}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Submit
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        )}
      </div>
    </div>
  );
};

const IdeaspaceContent = () => {
  const router = useRouter()
  const [filter, setFilter] = useState<'all' | 'my'>('all')

  const handleIdeaClick = (id: string) => {
    router.push(`/partners/ideaspace/${id}`)
  }

  return (
    <div>
      <div className="w-full bg-white border-b mb-8">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-50 border-2 border-blue-100 rounded-lg">
                <Lightbulb className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-blue-700">Idea Space</h2>
                <p className="text-gray-600">Share and explore innovative ideas for our city</p>
              </div>
            </div>
            <div className="inline-flex rounded-lg border border-blue-600 p-1">
              <button
                onClick={() => setFilter('all')}
                className={cn(
                  'px-4 py-2 text-sm font-medium rounded-md transition-colors',
                  filter === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'text-blue-600 hover:bg-blue-50'
                )}
              >
                All Ideas
              </button>
              <button
                onClick={() => setFilter('my')}
                className={cn(
                  'px-4 py-2 text-sm font-medium rounded-md transition-colors',
                  filter === 'my'
                    ? 'bg-blue-600 text-white'
                    : 'text-blue-600 hover:bg-blue-50'
                )}
              >
                My Ideas
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4">
        <NewIdeaInput />
        <div className="space-y-6">
          {mockIdeas
            .filter((idea) => (filter === 'all' ? true : idea.isMyIdea))
            .map((idea) => (
              <IdeaPost key={idea.id} idea={idea} onIdeaClick={handleIdeaClick} />
            ))}
        </div>
      </div>
    </div>
  )
}

export default IdeaspaceContent
