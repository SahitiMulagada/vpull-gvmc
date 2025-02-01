'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Send, Star, StarHalf } from 'lucide-react'
import { PartnerPageLayout } from '../../../../components/partner/PartnerPageLayout'
import { ProfilePanel } from '../../../../components/partner/ProfilePanel'
import { cn } from '@/lib/utils'

interface Comment {
  id: string
  author: {
    id: string
    name: string
    role: string
    bio?: string
    expertise?: string[]
    ideas: {
      submitted: Array<{ id: string; title: string; status: string }>
      published: Array<{ id: string; title: string; status: string }>
      implemented: Array<{ id: string; title: string; status: string }>
    }
    joinedDate: string
  }
  content: string
  timestamp: string
}

interface IdeaDetails {
  id: string
  title: string
  status: 'under_review' | 'published' | 'implemented'
  description: string
  impact: string
  dependencies: string
  submittedDate: string
  author: {
    id: string
    name: string
    role: string
    avatar?: string
    bio?: string
    expertise?: string[]
    ideas: {
      submitted: Array<{ id: string; title: string; status: string }>
      published: Array<{ id: string; title: string; status: string }>
      implemented: Array<{ id: string; title: string; status: string }>
    }
    joinedDate: string
  }
  attachments?: string[]
  comments: Comment[]
  rating: {
    average: number
    count: number
  }
}

// Mock data - replace with actual data fetching
const mockIdeaDetails: IdeaDetails = {
  id: '1',
  title: 'Smart Street Lighting System',
  status: 'published',
  description: 'Implement IoT-based smart street lighting that adjusts based on time and movement. This system will use motion sensors and light sensors to automatically adjust the brightness of street lights based on the presence of pedestrians or vehicles.',
  impact: 'This initiative will significantly reduce energy consumption while maintaining safety. The smart lighting system is expected to cut energy costs by up to 50% and reduce light pollution during low-traffic hours.',
  dependencies: 'IoT infrastructure, GVMC approval, Integration with existing power grid',
  submittedDate: '2024-01-15',
  author: {
    id: '1',
    name: 'Priya Sharma',
    role: 'Urban Planning Expert',
    bio: 'Urban planner with 10 years of experience in smart city initiatives.',
    expertise: ['Smart Cities', 'Urban Infrastructure', 'Sustainability'],
    ideas: {
      submitted: [
        { id: '1', title: 'Smart Street Lighting System', status: 'published' },
        { id: '4', title: 'Urban Mobility App', status: 'under_review' }
      ],
      published: [
        { id: '1', title: 'Smart Street Lighting System', status: 'published' }
      ],
      implemented: []
    },
    joinedDate: 'January 2023'
  },
  rating: {
    average: 4.5,
    count: 28
  },
  comments: [
    {
      id: '1',
      author: {
        id: '2',
        name: 'Rajesh Kumar',
        role: 'Civil Engineer',
        bio: 'Civil engineer specializing in urban infrastructure',
        expertise: ['Civil Engineering', 'Infrastructure', 'Project Management'],
        ideas: {
          submitted: [
            { id: '2', title: 'Smart Traffic Management', status: 'implemented' }
          ],
          published: [],
          implemented: [
            { id: '2', title: 'Smart Traffic Management', status: 'implemented' }
          ]
        },
        joinedDate: 'March 2023'
      },
      content: 'Great initiative! Have you considered solar integration for the system?',
      timestamp: '2024-01-16 14:30',
    },
    {
      id: '2',
      author: {
        id: '1',
        name: 'Priya Sharma',
        role: 'Urban Planning Expert',
        bio: 'Urban planner with 10 years of experience in smart city initiatives.',
        expertise: ['Smart Cities', 'Urban Infrastructure', 'Sustainability'],
        ideas: {
          submitted: [
            { id: '1', title: 'Smart Street Lighting System', status: 'published' },
            { id: '4', title: 'Urban Mobility App', status: 'under_review' }
          ],
          published: [
            { id: '1', title: 'Smart Street Lighting System', status: 'published' }
          ],
          implemented: []
        },
        joinedDate: 'January 2023'
      },
      content: 'Yes, we are planning to include solar panels as part of phase 2 of the implementation.',
      timestamp: '2024-01-16 15:45',
    },
  ],
}

function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 !== 0

  return (
    <div className="flex items-center gap-1">
      {[...Array(fullStars)].map((_, i) => (
        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
      ))}
      {hasHalfStar && <StarHalf className="w-5 h-5 fill-yellow-400 text-yellow-400" />}
      {[...Array(5 - Math.ceil(rating))].map((_, i) => (
        <Star key={`empty-${i}`} className="w-5 h-5 text-gray-300" />
      ))}
    </div>
  )
}

export default function IdeaDetailsPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [newComment, setNewComment] = useState('')
  const [showProfile, setShowProfile] = useState(false)
  const [selectedProfile, setSelectedProfile] = useState(mockIdeaDetails.author)

  const handleProfileClick = (profile: typeof selectedProfile) => {
    setSelectedProfile(profile)
    setShowProfile(true)
  }

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault()
    // Add comment logic here
    setNewComment('')
  }

  return (
    <PartnerPageLayout userInfo={{ firstName: 'John', lastName: 'Doe' }}>
      <div className="p-8 pt-20">
        {/* Back button */}
        <button
          onClick={() => router.back()}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Ideas
        </button>

        {/* Idea Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {mockIdeaDetails.title}
              </h1>
              <div className="flex items-center gap-6">
                <button
                  onClick={() => handleProfileClick(mockIdeaDetails.author)}
                  className="text-sm text-blue-600 hover:underline"
                >
                  {mockIdeaDetails.author.name}
                </button>
                <span className="text-sm text-gray-500">
                  {mockIdeaDetails.submittedDate}
                </span>
                <div className="flex items-center gap-2">
                  <StarRating rating={mockIdeaDetails.rating.average} />
                  <span className="text-sm text-gray-500">
                    ({mockIdeaDetails.rating.count} reviews)
                  </span>
                </div>
              </div>
            </div>
            <span className="px-3 py-1 text-sm font-medium rounded-full bg-blue-100 text-blue-800">
              {mockIdeaDetails.status.replace('_', ' ')}
            </span>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold mb-2">Description</h2>
              <p className="text-gray-600">{mockIdeaDetails.description}</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold mb-2">Impact on Visakhapatnam</h2>
              <p className="text-gray-600">{mockIdeaDetails.impact}</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold mb-2">Dependencies</h2>
              <p className="text-gray-600">{mockIdeaDetails.dependencies}</p>
            </div>
          </div>
        </div>

        {/* Comments Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-6">Comments</h2>

          {/* Add Comment Form */}
          <form onSubmit={handleSubmitComment} className="mb-8">
            <div className="flex gap-4">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                <Send className="w-4 h-4" />
                Send
              </button>
            </div>
          </form>

          {/* Comments List */}
          <div className="space-y-6">
            {[...mockIdeaDetails.comments].reverse().map((comment) => (
              <div key={comment.id} className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                  <span className="text-gray-600 font-medium">
                    {comment.author.name[0]}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <button
                      onClick={() => handleProfileClick(comment.author)}
                      className="font-medium text-gray-900 hover:text-blue-600"
                    >
                      {comment.author.name}
                    </button>
                    <span className="text-sm text-gray-500">
                      {comment.timestamp}
                    </span>
                  </div>
                  <p className="text-gray-600">{comment.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Profile Panel */}
        <ProfilePanel
          isOpen={showProfile}
          onClose={() => setShowProfile(false)}
          profile={selectedProfile}
        />
      </div>
    </PartnerPageLayout>
  )
}
