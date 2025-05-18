'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import LightGallery from 'lightgallery/react';
import { Dialog } from '@headlessui/react';
import { cn } from '@/lib/utils';
import 'lightgallery/css/lightgallery.css';
import 'lightgallery/css/lg-zoom.css';
import 'lightgallery/css/lg-thumbnail.css';
import { Calendar, Clock, Mail, Phone, User, Eye, Facebook, Twitter, Instagram, Youtube, X } from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'
import { FacebookEmbed, InstagramEmbed, TwitterEmbed as XEmbed, YouTubeEmbed } from 'react-social-media-embed'
import dynamic from 'next/dynamic'
import lgZoom from 'lightgallery/plugins/zoom';
import lgThumbnail from 'lightgallery/plugins/thumbnail';
import { PageHeader } from '../common/PageHeader';

// Placeholder component for loading state
const PlaceholderEmbed = ({ url }) => (
  <div className="flex items-center justify-center flex-col">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
    <p className="text-gray-500 text-sm">Loading from {url}...</p>
  </div>
)


interface SocialFeed {
  id: string;
  type: 'image' | 'video';
  thumbnail: string;
  url: string;
  title?: string;
}
type SocialPlatform = 'facebook' | 'twitter' | 'instagram' | 'youtube';

// Add interface for component props
interface IdeaDetailClientProps {
  idea?: any;  // Make it optional since we also get data from URL
}

export default function IdeaDetailClient({ idea: propIdea }: IdeaDetailClientProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const ideaData = searchParams.get('ideaData')
  // Use prop data if provided, otherwise fall back to URL data
  const idea = propIdea || (ideaData ? JSON.parse(ideaData) : null)

  console.log('Received idea data:', idea)

  const [isLoading, setIsLoading] = useState(false)
  const [selectedPlatform, setSelectedPlatform] = useState<SocialPlatform>('facebook');
  const [selectedFeed, setSelectedFeed] = useState<SocialFeed | null>(null);
  const [socialFeeds, setSocialFeeds] = useState<Record<SocialPlatform, SocialFeed[]>>({
    facebook: [],
    twitter: [],
    instagram: [],
    youtube: []
  });
  
  // Add this definition back
  const galleryImages = idea?.attachments || []

  // Add this useEffect to manage loading state when platform changes
  useEffect(() => {
    // Start loading
    setIsLoading(true);
    
    // Set a timeout to hide the loading state after 3 seconds
    // This ensures loading screen doesn't get stuck
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);
    
    return () => clearTimeout(timer);
  }, [selectedPlatform]);

  if (!idea) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Idea Not Found</h1>
          <button
            onClick={() => router.back()}
            className="text-blue-600 hover:text-blue-700"
          >
            Back to Ideas
          </button>
        </div>
      </div>
    )
  }

  return (
    // <div>
    //   Ramyaaaaaaaaaaaaaaaaaaaaa
    //   {/* Now you can safely access idea properties */}
    //   <h1>{idea.title}</h1>
    //   <p>{idea.description}</p>
    //   <div>
    //     <span>By: {idea.author.name}</span>
    //     <span>Posted: {idea.submittedDate}</span>
    //   </div>
    //   {/* ... rest of your detail view ... */}
    // </div>












<div className="min-h-screen">
      <main className="relative overflow-hidden">
        <PageHeader
          title='Idea Details'
          breadcrumbItems={[
            { label: 'Home', href: '/' },
            { label: 'Ideaspace', href: '/partners/ideaspace' },
            { label: 'Idea Details' }
          ]}
        />

        <div className="bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                <h2 className="text-xl font-bold text-gray-900 mb-4">{idea.title}</h2>
                <div className='flex flex-col gap-4 grid grid-cols-2'>
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Author
                    </h3>
                    <p className="mt-1 text-base text-gray-900">{idea.author.name}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-500 flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Email
                    </h3>
                    <p className="mt-1 text-base text-gray-900">{idea.author.email || idea.pstUsrEml}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-500 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Date & Time
                    </h3>
                    <p className="mt-1 text-base text-gray-900">
                      {idea.submittedDate}
                    </p>
                  </div>
                </div>
                

                {/* Hero Image */}
                {idea.coverImage && (
                <div className="relative h-96 rounded-lg overflow-hidden">
                  <Image
                    src={idea.coverImage}
                    alt={idea.title}
                    fill
                    className="object-cover"
                  />
                </div>
                )}

                {/* Event Details */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <span className="inline-block px-3 py-1 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full mb-4">
                    {idea.title}
                  </span>
          
                 
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center text-gray-600">
                      <Calendar className="h-5 w-5 mr-3" />
                      <span>{new Date(idea.submittedDate).toLocaleDateString()}</span>
                    </div>

                    <div className="prose max-w-none">
                      <p className="whitespace-pre-line">{idea.description}</p>
                    </div>
                  </div>

                  {/* Image Gallery */}
                {idea.attachments.length > 0 && (
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Event Gallery</h2>
                    <div className="mt-8">
                      <LightGallery
                        speed={500}
                        plugins={[lgThumbnail, lgZoom]}
                        elementClassNames="grid grid-cols-3 gap-4"
                      >
                        {idea.attachments.map((image, index) => (
                          <a
                            key={index}
                            href={image}
                            className="relative group gallery-item"
                          >
                            <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                              <Image
                                src={image.url}
                                alt={`Gallery image ${index + 1}`}
                                fill
                                className="object-cover transition-transform group-hover:scale-105"
                              />
                              {/* Add eye icon overlay */}
                              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                                <Eye className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                              </div>
                            </div>
                          </a>
                        ))}
                      </LightGallery>
                    </div>
                  </div>
                )}
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Social Feed</h2>
                  
                  {/* Social Media Platform Selector */}
                  <div className="flex justify-center space-x-4 mb-6">
                    <button
                      onClick={() => setSelectedPlatform('facebook')}
                      className={`p-2 rounded-full transition-all ${
                        selectedPlatform === 'facebook' 
                          ? 'bg-blue-600 text-white' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Facebook className="w-6 h-6" />
                    </button>
                    <button
                      onClick={() => setSelectedPlatform('twitter')}
                      className={`p-2 rounded-full transition-all ${
                        selectedPlatform === 'twitter' 
                          ? 'bg-sky-500 text-white' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Twitter className="w-6 h-6" />
                    </button>
                    <button
                      onClick={() => setSelectedPlatform('instagram')}
                      className={`p-2 rounded-full transition-all ${
                        selectedPlatform === 'instagram' 
                          ? 'bg-pink-600 text-white' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Instagram className="w-6 h-6" />
                    </button>
                    <button
                      onClick={() => setSelectedPlatform('youtube')}
                      className={`p-2 rounded-full transition-all ${
                        selectedPlatform === 'youtube' 
                          ? 'bg-red-600 text-white' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Youtube className="w-6 h-6" />
                    </button>
                  </div>

                  {/* Social Media Feeds */}
                  <div className="w-full overflow-hidden">
                    <div className="flex justify-center">
                      {selectedPlatform === 'facebook' && (
                        <div className="w-full max-w-2xl">
                          {isLoading ? (
                            <div className="w-full h-[600px] flex items-center justify-center">
                              <PlaceholderEmbed url="https://www.facebook.com/PrajaRajadhani" />
                            </div>
                          ) : (
                            <FacebookEmbed 
                              url="https://www.facebook.com/reel/1171429861036625" 
                              width="100%" 
                              onLoad={() => setIsLoading(false)}
                              key="facebook-embed"
                              style={{ minWidth: '100%' }}
                            />
                          )}
                        </div>
                      )}

                      {selectedPlatform === 'instagram' && (
                        <div className="w-full max-w-xl">
                          {isLoading ? (
                            <div className="w-full h-[600px] flex items-center justify-center">
                              <PlaceholderEmbed url="https://www.instagram.com/prajarajadhani" />
                            </div>
                          ) : (
                            <InstagramEmbed 
                              url="https://www.instagram.com/p/C3WGHvPPxAB/"
                              width="100%"
                              captioned 
                              onLoad={() => setIsLoading(false)}
                              key="instagram-embed"
                              style={{ minWidth: '100%' }}
                            />
                          )}
                        </div>
                      )}

                      {selectedPlatform === 'twitter' && (
                        <div className="w-full max-w-xl">
                          {isLoading ? (
                            <div className="w-full h-[600px] flex items-center justify-center">
                              <PlaceholderEmbed url="https://twitter.com/PrajaRajadhani" />
                            </div>
                          ) : (
                            <XEmbed 
                              url="https://twitter.com/PrajaRajadhani/status/1858512219987702202"
                              width="100%" 
                              onLoad={() => setIsLoading(false)}
                              key="twitter-embed"
                              style={{ minWidth: '100%' }}
                            />
                          )}
                        </div>
                      )}

                      {selectedPlatform === 'youtube' && (
                        <div className="w-full max-w-xl">
                          {isLoading ? (
                            <div className="w-full h-[600px] flex items-center justify-center">
                              <PlaceholderEmbed url="https://www.youtube.com/@PrajaRajadhani" />
                            </div>
                          ) : (
                            <YouTubeEmbed 
                              url="https://www.youtube.com/embed/roouKlnXKio"
                              width="100%" 
                              height={500}
                              onLoad={() => setIsLoading(false)}
                              key="youtube-embed"
                              style={{ minWidth: '100%' }}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Feed Modal */}
      <Dialog
        open={selectedFeed !== null}
        onClose={() => setSelectedFeed(null)}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/70" aria-hidden="true" />
        
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="mx-auto max-w-4xl w-full bg-white rounded-lg overflow-hidden">
            <div className="relative aspect-video">
              {selectedFeed?.type === 'video' ? (
                <iframe
                  src={selectedFeed.url}
                  className="absolute inset-0 w-full h-full"
                  allowFullScreen
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                />
              ) : (
                <Image
                  src={selectedFeed?.thumbnail || ''}
                  alt={selectedFeed?.title || ''}
                  fill
                  className="object-contain"
                />
              )}
            </div>
            
            {selectedFeed?.title && (
              <div className="p-4 border-t">
                <h3 className="text-lg font-medium text-gray-900">
                  {selectedFeed.title}
                </h3>
              </div>
            )}
            
            <button
              onClick={() => setSelectedFeed(null)}
              className="absolute top-2 right-2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70"
            >
              <X className="w-5 h-5" />
            </button>
          </Dialog.Panel>
        </div>
      </Dialog>
</div>







  )
} 