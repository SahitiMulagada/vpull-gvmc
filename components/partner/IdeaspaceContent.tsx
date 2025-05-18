'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, X, Upload, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'
import { sectionConfigs } from '@/lib/partner-sections'
import { toast } from 'react-toastify'
import service from '@/app/store/baseapiservice';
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

   const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [gifs, setGifs] = useState([]);
  const [gifSearchTerm, setGifSearchTerm] = useState('');
  const [gifResults, setGifResults] = useState([]);
  const [showGifSearch, setShowGifSearch] = useState(false);
  const [selectedGifs, setSelectedGifs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [posts, setPosts] = useState([]);
  const [userDetails, setUserDetails] = useState(null);

  const handleFileChange = (e) => {
    setAttachments([...attachments, ...Array.from(e.target.files)]);
  };

  const handleEmojiSelect = (emoji) => {
    setContent(content + emoji.native);
    setShowEmojiPicker(false);
  };

  const handleGifChange = (e) => {
    setGifs([...gifs, ...Array.from(e.target.files)]);
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }
  
  const handleFileUploadChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFileBase64(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }
  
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
      if (!userDetails) {
        console.log('Skipping fetchPosts: No userData available');
        return;
      }
      
      const userId = userDetails.usr_id;
      if (!userId) {
        console.log('Skipping fetchPosts: No user ID found in userData', userDetails);
        return;
      }
      
      try {
        console.log(`Fetching posts for user ID: ${userId}`);
        setIsLoading(true);
        const response = await service.get(`public/web/vpull/get/posts/${userId}`);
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
        onClose();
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

  // const searchGifs = async () => {
  //   if (!gifSearchTerm) return;
    
  //   try {
  //     // Replace with your actual GIPHY API key
  //     const GIPHY_API_KEY = 'YOUR_GIPHY_API_KEY'; 
  //     const response = await fetch(
  //       `https://api.giphy.com/v1/gifs/search?api_key=${GIPHY_API_KEY}&q=${gifSearchTerm}&limit=15`
  //     );
      
  //     const data = await response.json();
  //     setGifResults(data.data);
  //   } catch (error) {
  //     console.error('Error searching GIFs:', error);
  //     toast.error('Failed to load GIFs');
  //   }
  // };

  // const selectGif = (gif) => {
  //   setSelectedGifs([...selectedGifs, gif]);
  //   setShowGifSearch(false);
  // };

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
                {/* <div className="flex-1 overflow-y-auto p-6">
                  <form className="max-w-3xl mx-auto space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Title
                      </label>
                      <input
                        type="text"
                        name="title"
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Enter idea title"
                        value={formData.title}
                        onChange={handleChange}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Description
                      </label>
                      <textarea
                        name="description"
                        rows={4}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Describe your idea in detail"
                        value={formData.description}
                        onChange={handleChange}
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
                              <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".pdf,.doc,.docx" onChange={handleFileUploadChange} />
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
                </div> */}

<div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl w-full max-w-2xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Create Post</h2>
          <button onClick={onClose}>&times;</button>
        </div>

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
          {/* <button 
            type="button" 
            onClick={() => setShowGifSearch(!showGifSearch)}
            className="cursor-pointer text-blue-600 hover:text-blue-800"
          >
            GIF
          </button> */}
          <button onClick={() => setShowEmojiPicker(!showEmojiPicker)}>
            😊
          </button>
        </div>

        {showEmojiPicker && (
          <div className="mb-3">
            <Picker data={data} onEmojiSelect={handleEmojiSelect} />
          </div>
        )}

        {/* {showGifSearch && (
          <div className="mb-3 p-3 border rounded">
            <div className="flex mb-2">
              <input
                type="text"
                placeholder="Search for GIFs..."
                className="flex-1 p-2 border rounded-l"
                value={gifSearchTerm}
                onChange={(e) => setGifSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && searchGifs()}
              />
              <button
                onClick={searchGifs}
                className="px-3 py-2 bg-blue-500 text-white rounded-r"
              >
                Search
              </button>
            </div>
            
            {gifResults.length > 0 && (
              <div className="grid grid-cols-3 gap-2 mt-2 overflow-y-auto max-h-60">
                {gifResults.map((gif) => (
                  <div 
                    key={gif.id} 
                    className="cursor-pointer hover:opacity-80"
                    onClick={() => selectGif(gif)}
                  >
                    <img 
                      src={gif.images.fixed_height_small.url} 
                      alt={gif.title}
                      className="w-full h-auto rounded"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {selectedGifs.length > 0 && (
          <div className="mb-3">
            <h4 className="font-medium">Selected GIFs:</h4>
            <div className="flex flex-wrap gap-2 mt-2">
              {selectedGifs.map((gif, i) => (
                <div key={i} className="relative">
                  <img 
                    src={gif.images.fixed_height_small.url} 
                    alt={gif.title}
                    className="w-24 h-auto rounded"
                  />
                  <button
                    className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center"
                    onClick={() => setSelectedGifs(selectedGifs.filter((_, index) => index !== i))}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )} */}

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
    </div>

                {/* Panel Footer */}
                {/* <div className="border-t p-6">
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
                </div> */}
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
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [posts, setPosts] = useState([])
  const [userData, setUserData] = useState(null)
  
  // Fetch user data and posts on component mount
  useEffect(() => {
    // Get user data from localStorage
    try {
      const userDataStr = localStorage.getItem('userData')
      if (userDataStr) {
        try {
          const parsedUserData = JSON.parse(userDataStr)
          setUserData(parsedUserData)
          
          // Fetch posts with the user ID
          fetchPosts(parsedUserData.usr_id)
        } catch (err) {
          console.error('Error parsing userData:', err)
        }
      }
    } catch (err) {
      console.error('Error accessing localStorage:', err)
    }
  }, [])
  
  // Function to fetch posts
  const fetchPosts = async (userId) => {
    if (!userId) {
      console.error('No user ID available')
      return
    }
    
    try {
      setIsLoading(true)
      console.log(`Fetching posts for user ID: ${userId}`)
      const response = await service.get(`public/web/vpull/get/posts/${userId}`)
      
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
  
  // Combine mock ideas with real posts for display
  const allPosts = [
    ...posts.map((post, index) => ({
      // Use array index as fallback for undefined IDs
      id: `real-${post.id || post.pst_id || `post-${index}`}`, 
      originalId: post.id || post.pst_id,
      title: post.pstNm || 'Untitled Post',
      description: post.pstCnt || '',
      status: 'published',
      submittedDate: post.pstDttm || new Date().toISOString(),
      attachments: post.attachments || [],
      coverImage: post.pstCvrImg || '',
      author: {
        name: post.pstUsrNm || 'Anonymous',
        email: post.pstUsrEml || ''
      },
      isMyIdea: true, 
      isRealPost: true
    })), 
    ...mockIdeas.map(idea => ({
      ...idea,
      id: `mock-${idea.id}`
    }))
  ]
  
  const filteredIdeas = showMyIdeas
    ? allPosts.filter(idea => idea.isMyIdea)
    : allPosts.filter(idea => idea.status === 'published')
    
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
              onClick={() => handleIdeaClick(idea)}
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
