'use client'

import { useRouter } from 'next/navigation'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Idea {
  id: string
  title: string
  status: 'under_review' | 'published' | 'implemented'
}

interface ProfilePanelProps {
  isOpen: boolean
  onClose: () => void
  profile: {
    name: string
    role: string
    avatar?: string
    bio?: string
    expertise?: string[]
    ideas: {
      submitted: Idea[]
      published: Idea[]
      implemented: Idea[]
    }
    joinedDate: string
  }
}

export function ProfilePanel({ isOpen, onClose, profile }: ProfilePanelProps) {
  const router = useRouter()

  const handleIdeaClick = (id: string) => {
    router.push(`/partners/ideaspace/${id}`)
    onClose()
  }

  return (
    <div
      className={cn(
        "fixed inset-y-0 right-0 w-[500px] bg-white shadow-xl transform transition-transform duration-300 ease-in-out",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}
    >
      <div className="h-full flex flex-col">
        {/* Fixed Header */}
        <div className="fixed top-0 right-0 w-[500px] bg-white z-10 pt-20 px-6 pb-4 border-b">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold">Profile</h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto pt-36 px-6 pb-6">
          <div className="text-center mb-6">
            <div className="w-24 h-24 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              {profile.avatar ? (
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <span className="text-3xl font-semibold text-blue-600">
                  {profile.name[0]}
                </span>
              )}
            </div>
            <h4 className="text-xl font-semibold text-gray-900">{profile.name}</h4>
            <p className="text-gray-600 mb-1">{profile.role}</p>
            <p className="text-sm text-gray-500">Member since {profile.joinedDate}</p>
          </div>

          <div className="space-y-6">
            {profile.bio && (
              <div>
                <h5 className="text-sm font-medium text-gray-700 mb-2">About</h5>
                <p className="text-gray-600">{profile.bio}</p>
              </div>
            )}

            {profile.expertise && (
              <div>
                <h5 className="text-sm font-medium text-gray-700 mb-2">Expertise</h5>
                <div className="flex flex-wrap gap-2">
                  {profile.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-semibold text-gray-900">
                  {profile.ideas.submitted.length}
                </div>
                <div className="text-sm text-gray-600">Submitted</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-semibold text-gray-900">
                  {profile.ideas.published.length}
                </div>
                <div className="text-sm text-gray-600">Published</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-semibold text-gray-900">
                  {profile.ideas.implemented.length}
                </div>
                <div className="text-sm text-gray-600">Implemented</div>
              </div>
            </div>

            <div className="space-y-4">
              {profile.ideas.submitted.length > 0 && (
                <div>
                  <h5 className="text-sm font-medium text-gray-700 mb-2">Submitted Ideas</h5>
                  <div className="space-y-2">
                    {profile.ideas.submitted.map((idea) => (
                      <button
                        key={idea.id}
                        onClick={() => handleIdeaClick(idea.id)}
                        className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md"
                      >
                        {idea.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {profile.ideas.published.length > 0 && (
                <div>
                  <h5 className="text-sm font-medium text-gray-700 mb-2">Published Ideas</h5>
                  <div className="space-y-2">
                    {profile.ideas.published.map((idea) => (
                      <button
                        key={idea.id}
                        onClick={() => handleIdeaClick(idea.id)}
                        className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md"
                      >
                        {idea.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {profile.ideas.implemented.length > 0 && (
                <div>
                  <h5 className="text-sm font-medium text-gray-700 mb-2">Implemented Ideas</h5>
                  <div className="space-y-2">
                    {profile.ideas.implemented.map((idea) => (
                      <button
                        key={idea.id}
                        onClick={() => handleIdeaClick(idea.id)}
                        className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-md"
                      >
                        {idea.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
