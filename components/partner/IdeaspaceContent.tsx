'use client'

import React, { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Image as ImageIcon, MapPin, Paperclip, Lightbulb } from 'lucide-react'
import { cn } from '@/lib/utils'
import { toast } from 'react-toastify'
import service from '@/app/store/baseapiservice'
import { IdeaPost } from './IdeaPost'
import Picker from '@emoji-mart/react';
import data from '@emoji-mart/data';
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

const NewIdeaInput = ({ fetchPosts }) => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [newIdeaDescription, setNewIdeaDescription] = useState('')
  const [newIdeaTitle, setNewIdeaTitle] = useState('')
  const [isInputFocused, setIsInputFocused] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [selectedLocation, setSelectedLocation] = useState('')
  const [errors, setErrors] = useState<{title?: string; description?: string}>({})
  const [attachments, setAttachments] = useState([]);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [fileBase64, setFileBase64] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [userDetails, setUserDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [posts, setPosts] = useState([]);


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

  // const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const file = e.target.files?.[0]
  //   if (file) {
  //     setSelectedFile(file)
  //   }
  // }

  const handleFileChange = (e) => {
    setAttachments([...attachments, ...Array.from(e.target.files)]);
  };

  const handleEmojiSelect = (emoji) => {
    setContent(content + emoji.native);
    setShowEmojiPicker(false);
  };

  useEffect(() => {
    try {
      const usrDtls = localStorage.getItem('userData');
      console.log('Raw userData from localStorage:', usrDtls);
      if (usrDtls) {
        setUserDetails(JSON.parse(usrDtls));
      }
    } catch (error) {
      console.error('Error parsing user details:', error);
    }
  }, []);



  useEffect(() => {
    
    
    const fetchPosts = async () => {
      
      try {
        setIsLoading(true);
        const response = await service.get(`public/web/vpull/get/posts`);
        console.log('API response:', response);
        
        if (response && response.data) {
          setPosts(response.data);
          console.log('Posts updated with:', response.data);
        } else {
          console.log('No data in response');
        }
      } catch (err) {
        console.error('Error fetching posts:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPosts();
  }, []);



  const handlePublish = async () => {
    if (!content) return;
    
    setIsSubmitting(true);
    
    try {
      // Get user data from localStorage with error handling
      let userData = null;
      const userDataStr = localStorage.getItem('userData');

      if (userDataStr) {
        try {
          // First try to decode as base64
          userData = JSON.parse(atob(userDataStr));
        } catch (decodeError) {
          // If that fails, try parsing it directly
          try {
            userData = JSON.parse(userDataStr);
          } catch (parseError) {
            console.error('Error parsing user details:', parseError);
            toast.error('Failed to retrieve user data');
            setIsSubmitting(false);
            return;
          }
        }
      }

      if (!userData) {
        toast.error('User authentication required.');
        setIsSubmitting(false);
        return;
      }
      
      // Convert attachments to base64 if needed
      const filePromises = attachments.map(file => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve({
            name: file.name,
            type: file.type,
            size: file.size,
            data: reader.result
          });
          reader.readAsDataURL(file);
        });
      });
      
      const processedAttachments = await Promise.all(filePromises);
      
      // Prepare payload

        // gifs: selectedGifs.map(gif => ({
        //   id: gif.id,
        //   url: gif.images.original.url,
        //   title: gif.title
        // })),
      const payload = {
        title: title || 'Untitled Post',
        content: content,
        attachments: processedAttachments,
        timestamp: new Date().toISOString(),
        post_type: 'idea',
        pst_ctgry_id: 1,
        pst_usr_id: userData.usr_id
      };
      
      console.log('Submitting post:', payload);
      
      // Send to API
      const response = await service.post('/public/web/vpull/post/submit', payload);
      
      if (response.status === 200) {
        toast.success('Post published successfully!');
        setIsInputFocused(false);
        fetchPosts();
        setTitle('')
        setContent('')
        setAttachments([])  
      } else {
        toast.error(response.data?.message || 'Failed to publish post');
      }
    } catch (error) {
      console.error('Error publishing post:', error);
      toast.error(error.message || 'Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <div className="bg-white rounded-lg shadow-sm  mb-6">
      <div 
        className={cn(
          "border rounded-lg transition-all duration-200",
          isInputFocused ? "border-blue-500" : "border-gray-200 hover:border-gray-300"
        )}
      >
        {!isInputFocused && (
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
        )}
        {isInputFocused && (
          <div className="bg-white rounded-xl w-full p-6 shadow-sm">
            <input
              type="text"
              placeholder="Title (optional)"
              className="w-full p-2 border border-gray-300 rounded mb-3"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
    
            <textarea
              rows={5}
              placeholder="What's on your mind?"
              className="w-full p-2 border border-gray-300 rounded mb-3"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
    
            <div className="flex gap-4 items-center mb-3">
              <label className="cursor-pointer">
                📎
                <input type="file" hidden onChange={handleFileChange} multiple />
              </label>
              <label className="cursor-pointer">
                🖼️
                <input type="file" accept="image/*" hidden onChange={handleFileChange} multiple />
              </label>
              <label className="cursor-pointer">
                🎥
                <input type="file" accept="video/*" hidden onChange={handleFileChange} multiple />
              </label>
            
              <button onClick={() => setShowEmojiPicker(!showEmojiPicker)}>
                😊
              </button>
            </div>
    
            {showEmojiPicker && (
              <div className="mb-3">
                <Picker data={data} onEmojiSelect={handleEmojiSelect} />
              </div>
            )}
    
    
            {attachments.length > 0 && (
              <div className="mb-3">
                <h4 className="font-medium">Attachments:</h4>
                <ul className="list-disc list-inside text-sm">
                  {attachments.map((file, i) => (
                    <li key={i}>{file.name}</li>
                  ))}
                </ul>
              </div>
            )}
    
            <div className="flex justify-end mt-4">
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
                disabled={!content || isSubmitting}
                onClick={handlePublish}
              >
                {isSubmitting ? 'Publishing...' : 'Publish'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const IdeaspaceContent = () => {
  const router = useRouter()
  const [filter, setFilter] = useState<'all' | 'my'>('all')
  const [userData, setUserData] = useState(null)
  const [posts, setPosts] = useState([])
  const [showMyIdeas, setShowMyIdeas] = useState(false)
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const [isLoggedIn, setIsLoggedIn] = useState(false);


  useEffect(() => {
    // This runs only on the client
    if (typeof window !== "undefined") {
      const user = localStorage.getItem("userData");
      const token = localStorage.getItem("x-access-token");
      if (user && token) {
        setIsLoggedIn(true);
      }
    }
  }, []);
  
  useEffect(() => {
    // Get user data from localStorage
    try {
      const userDataStr = localStorage.getItem('userData')
      if (userDataStr) {
        try {
          const parsedUserData = JSON.parse(userDataStr)
          setUserData(parsedUserData)
          
          // Fetch posts with the user ID
          fetchPosts()
        } catch (err) {
          console.error('Error parsing userData:', err)
        }
      }
    } catch (err) {
      console.error('Error accessing localStorage:', err)
    }
  }, [])
  
  // Function to fetch posts
  const fetchPosts = async () => {
    
    try {
      setIsLoading(true)
      const response = await service.get(`public/web/vpull/get/posts`)
      
      if (response && response.data) {
        console.log('Posts data:', response.data)
        setPosts(response.data)
      }
    } catch (err) {
      console.error('Error fetching posts:', err)
      setError('Failed to load posts')
    } finally {
      setIsLoading(false)
    }
  }
  
  useEffect(() => {
    setShowMyIdeas(filter === 'my')
  }, [filter])
  
  // First, update your posts mapping to include all required Idea properties
  const postsAsIdeas = posts.map((post, index) => ({
    id: `real-${post.id || post.pst_id || `post-${index}`}`,
    originalId: post.id || post.pst_id,
    title: post.pstNm || 'Untitled Post',
    description: post.pstCnt || '',
    status: 'published' as const,
    impact: 'Community engagement and development',
    dependencies: 'Local community participation',
    submittedDate: post.pstDttm || new Date().toISOString(),
    attachments: post.attachments || [],
    author: {
      name: post.pstUsrNm || 'Anonymous',
      role: 'Community Member', // Add required role field
    },
    isMyIdea: true,
    likes: 0,
    comments: 0,
    isRealPost: true
  }));

  // Then use the combined data in your render
  const combinedIdeas = [...postsAsIdeas, ...mockIdeas];
  const filteredIdeas = filter === 'my' 
    ? combinedIdeas.filter(idea => idea.isMyIdea)
    : combinedIdeas;

  const handleIdeaClick = (idea) => {
    // Strip the prefix for the URL but keep it for the ideaData
    const urlId = idea.originalId || idea.id.replace(/^(real-|mock-)/, '');
    
    try {
      const ideaData = idea.isRealPost ? {
        id: idea.id,
        originalId: idea.originalId,
        title: idea.title || '',
        description: idea.description || '',
        status: idea.status || 'published',
        submittedDate: idea.submittedDate || '',
        author: {
          name: idea.author?.name || '',
          role: idea.author?.email || ''
        },
        isMyIdea: !!idea.isMyIdea,
        pstNm: idea.title || '',
        pstCnt: idea.description || '',
        pstDttm: idea.submittedDate || '',
        pstUsrNm: idea.author?.name || '',
        pstUsrEml: idea.author?.email || '',
        attachments: idea.attachments || [],
        coverImage: idea.coverImage || ''
      } : idea;

      
      // Use encodeURIComponent to safely encode the JSON string
      router.push(`/partners/ideaspace/${urlId}?ideaData=${encodeURIComponent(JSON.stringify(ideaData))}`);
    } catch (err) {
      console.error('Error navigating to idea details:', err);
      // Fallback navigation without data
      router.push(`/partners/ideaspace/${urlId}`);
    }
  }


  return (
    isLoggedIn ? (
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
          <NewIdeaInput fetchPosts={fetchPosts} />
          <div className="space-y-6">
            {filteredIdeas
              .filter((idea) => (filter === 'all' ? true : idea.isMyIdea))
              .map((idea) => (
                <IdeaPost key={idea.id} idea={idea} onIdeaClick={handleIdeaClick} />
              ))}
          </div>
        </div>
      </div>
    ) : (
      <div className="mt-12 flex flex-col items-center justify-center text-center p-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
        <div className="w-16 h-16 mb-4">
          <svg
            className="w-full h-full text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
            />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">Login to view ideas</h3>
        <p className="text-gray-500 max-w-sm">User access required to add Ideas</p>
      </div>
    )
  )
}

export default IdeaspaceContent
