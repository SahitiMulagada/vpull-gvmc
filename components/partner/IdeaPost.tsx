'use client'

import { MessageCircle, Share2, ThumbsUp, MapPin, FileText, Send } from 'lucide-react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { useState } from 'react'

interface Comment {
  id: string
  text: string
  author: {
    name: string
    avatar?: string
  }
  timestamp: string
}

interface IdeaPostProps {
  idea: {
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
    commentsList?: Comment[]
  }
  onIdeaClick: (id: string) => void
}

export const IdeaPost = ({ idea, onIdeaClick }: IdeaPostProps) => {
  const [showComments, setShowComments] = useState(false)
  const [newComment, setNewComment] = useState('')
  const [submittingComment, setSubmittingComment] = useState(false)

  const handleSubmitComment = async () => {
    if (!newComment.trim()) return
    
    setSubmittingComment(true)
    try {
      // TODO: Implement API call to submit comment
      // For now, we'll just simulate an API call
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Clear the input after successful submission
      setNewComment('')
      toast.success('Comment added successfully!')
    } catch (error) {
      toast.error('Failed to add comment')
    } finally {
      setSubmittingComment(false)
    }
  }
  return (
    <div className="p-6 bg-white rounded-lg shadow-sm" style={{ background: '#fffde9', border: 'solid 1px grey' }}>
      {/* Author Header */}
      <div className="flex items-center gap-3 mb-4">
        {idea.author.avatar ? (
          <Image
            src={idea.author.avatar}
            alt={idea.author.name}
            width={40}
            height={40}
            className="rounded-full"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
            <span className="text-blue-600 font-medium">
              {idea.author.name.charAt(0)}
            </span>
          </div>
        )}
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-medium text-gray-900">{idea.author.name}</h3>
            <span className="text-sm text-gray-500">{idea.author.role}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>{idea.submittedDate}</span>
            {idea.location && (
              <>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <MapPin size={14} />
                  <span>{idea.location}</span>
                </div>
              </>
            )}
          </div>
        </div>
        <span className={cn(
          "ml-auto px-2 py-1 text-xs font-medium rounded-full",
          idea.status === 'published' ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
        )}>
          {idea.status.replace('_', ' ')}
        </span>
      </div>

      {/* Content */}
      <div onClick={() => onIdeaClick(idea.id)} className="cursor-pointer">
        <h4 className="text-lg font-semibold mb-2">{idea.title}</h4>
        <p className="text-gray-600 mb-4">{idea.description}</p>

        {/* Attachments */}
        {idea.attachments && idea.attachments.length > 0 && (
          <div className="mb-4">
            <div className="grid grid-cols-2 gap-2">
              {idea.attachments
                .filter(att => att.type === 'image')
                .map((attachment, index) => (
                  <div key={index} className="relative aspect-video">
                    <Image
                      src={attachment.url}
                      alt={attachment.name}
                      fill
                      className="rounded-lg object-cover"
                    />
                  </div>
                ))}
            </div>
            {idea.attachments
              .filter(att => att.type === 'document')
              .map((attachment, index) => (
                <a
                  key={index}
                  href={attachment.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mt-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <FileText size={16} />
                  <span>{attachment.name}</span>
                </a>
              ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="space-y-4">
        <div className="flex items-center gap-6 pt-4 border-t">
          <button
            className={cn(
              "flex items-center gap-2",
              idea.hasLiked ? "text-blue-600" : "text-gray-600 hover:text-blue-600"
            )}
          >
            <ThumbsUp size={20} />
            <span>{idea.likes}</span>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setShowComments(!showComments)
            }}
            className={cn(
              "flex items-center gap-2",
              showComments ? "text-blue-600" : "text-gray-600 hover:text-blue-600"
            )}
          >
            <MessageCircle size={20} />
            <span>{idea.comments}</span>
          </button>
          <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 ml-auto">
            <Share2 size={20} />
            <span>Share</span>
          </button>
        </div>

        {/* Comments Section */}
        {showComments && (
          <div className="pt-4 border-t space-y-4" onClick={(e) => e.stopPropagation()}>
            {/* Existing Comments */}
            <div className="space-y-4">
              {idea.commentsList?.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  {comment.author.avatar ? (
                    <Image
                      src={comment.author.avatar}
                      alt={comment.author.name}
                      width={32}
                      height={32}
                      className="rounded-full"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-blue-600 font-medium text-sm">
                        {comment.author.name.charAt(0)}
                      </span>
                    </div>
                  )}
                  <div className="flex-1">
                    <div className="bg-gray-100 rounded-2xl px-4 py-2">
                      <p className="font-medium text-sm">{comment.author.name}</p>
                      <p className="text-gray-700">{comment.text}</p>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{comment.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* New Comment Input */}
            <div className="flex gap-3 items-center">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-blue-600 font-medium text-sm">U</span>
              </div>
              <div className="flex-1 flex gap-2">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Write a comment..."
                  className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleSubmitComment}
                  disabled={submittingComment || !newComment.trim()}
                  className="p-2 text-blue-600 hover:text-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
