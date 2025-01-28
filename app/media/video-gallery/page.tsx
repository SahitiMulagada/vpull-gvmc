'use client'

import { useState } from 'react'
import { Search, Play, Video } from 'lucide-react'
// import PageHeader from '../../../components/common/page-header'
import { PageHeader } from '@/components/common/PageHeader'

const videos = [
  {
    id: 1,
    title: "Swachh Survekshan 2024 - Swachh Andhra Corporation",
    videoId: "wXGx1asdfYE",
    thumbnail: "https://i.ytimg.com/vi/wXGx1asdfYE/maxresdefault.jpg",
    description: "Swachh Survekshan 2024 promotional video highlighting the cleanliness initiatives in Andhra Pradesh."
  },
  {
    id: 2,
    title: "Clean Andhra Pradesh (CLAP) Initiative Launch",
    videoId: "KjH2mxdfGH",
    thumbnail: "https://i.ytimg.com/vi/KjH2mxdfGH/maxresdefault.jpg",
    description: "Launch event of the Clean Andhra Pradesh (CLAP) initiative for a cleaner and greener state."
  },
  {
    id: 3,
    title: "Plastic Free AP Campaign",
    videoId: "LmN3kdfJKL",
    thumbnail: "https://i.ytimg.com/vi/LmN3kdfJKL/maxresdefault.jpg",
    description: "Overview of the Plastic Free AP campaign and its implementation across the state."
  },
  {
    id: 4,
    title: "Swachh Varotsavalu Celebrations 2023",
    videoId: "PqR4mxdfNM",
    thumbnail: "https://i.ytimg.com/vi/PqR4mxdfNM/maxresdefault.jpg",
    description: "Highlights from the Swachh Varotsavalu celebrations across various municipalities."
  },
  {
    id: 5,
    title: "Source Segregation Awareness Program",
    videoId: "TvW5kdfQRS",
    thumbnail: "https://i.ytimg.com/vi/TvW5kdfQRS/maxresdefault.jpg",
    description: "Educational video on waste segregation practices for citizens."
  }
]

export default function VideoGalleryPage() {
  const [searchQuery, setSearchQuery] = useState('')
  
  const filteredVideos = videos.filter(video => 
    video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    video.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-white">
      <main className="flex-grow pt-20">
        <PageHeader
          title="Video Gallery"
          icon={Video}
          breadcrumbItems={[
            { label: 'Home' },
            { label: 'Media' },
            { label: 'Video Gallery' }
          ]}
        />
        <div className="container mx-auto px-4">
          
          {/* Search Section */}
          <div className="mb-8">
            <div className="w-full">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search videos..."
                  className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
              </div>
            </div>
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredVideos.map((video) => (
              <div key={video.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <a
                  href={`https://youtube.com/watch?v=${video.videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative"
                >
                  <div className="aspect-video relative group">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity flex items-center justify-center">
                      <Play className="text-white opacity-0 group-hover:opacity-100 transition-opacity w-16 h-16" />
                    </div>
                  </div>
                </a>
                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-2 line-clamp-2">{video.title}</h3>
                  <p className="text-gray-600 text-sm line-clamp-2">{video.description}</p>
                </div>
              </div>
            ))}
          </div>

          {filteredVideos.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">No videos found matching your search.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
