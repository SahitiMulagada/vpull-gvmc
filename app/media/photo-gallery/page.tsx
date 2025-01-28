'use client'

import { useState } from 'react'
// import PageHeader from '../../../components/common/page-header'
import { PageHeader } from '@/components/common/PageHeader'
import { Camera, Image as ImageIcon, ArrowLeftCircle, XCircle } from 'lucide-react'
import Image from 'next/image'

// Sample photo groups - replace with actual data
const photoGroups = [
  {
    id: 1,
    title: 'Clean Andhra Pradesh Campaign',
    description: 'Photos from various Clean AP initiatives across the state',
    coverImage: '/images/clean-ap-1.jpg',
    images: [
      { id: 1, src: '/images/clean-ap-1.jpg', alt: 'Clean AP Campaign 1' },
      { id: 2, src: '/images/clean-ap-2.jpg', alt: 'Clean AP Campaign 2' },
    ]
  },
  {
    id: 2,
    title: 'Swachh Bharat Mission Events',
    description: 'Events and activities under Swachh Bharat Mission',
    coverImage: '/images/sbm-1.jpg',
    images: [
      { id: 3, src: '/images/sbm-1.jpg', alt: 'SBM Event 1' },
      { id: 4, src: '/images/sbm-2.jpg', alt: 'SBM Event 2' },
    ]
  }
]

export default function PhotoGalleryPage() {
  const [selectedGroup, setSelectedGroup] = useState(null)
  const [selectedImage, setSelectedImage] = useState(null)

  const openGroup = (group) => {
    setSelectedGroup(group)
    setSelectedImage(null)
  }

  const openImage = (image) => {
    setSelectedImage(image)
  }

  const closeImage = () => {
    setSelectedImage(null)
  }

  const closeGroup = () => {
    setSelectedGroup(null)
  }

  return (
    <div className="min-h-screen bg-white pt-20">
      <PageHeader
        title="Photo Gallery"
        icon={Camera}
        breadcrumbItems={[
          { label: 'Home', href: '/' },
          { label: 'Media', href: '/media' },
          { label: 'Photo Gallery' }
        ]}
      />

      <main className="container mx-auto px-4 py-8">
        {!selectedGroup && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {photoGroups.length > 0 ? (
              photoGroups.map((group) => (
                <div
                  key={group.id}
                  onClick={() => openGroup(group)}
                  className="group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="relative h-64">
                    <Image
                      src={group.coverImage}
                      alt={group.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40 transition-opacity duration-300 group-hover:bg-opacity-30" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="text-xl font-semibold mb-2">{group.title}</h3>
                      <p className="text-sm opacity-90">{group.description}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center py-16 text-gray-500">
                <ImageIcon className="w-16 h-16 mb-4 animate-pulse" />
                <h3 className="text-xl font-semibold mb-2">No Photos Available</h3>
                <p className="text-sm">Check back later for updates to our photo gallery</p>
              </div>
            )}
          </div>
        )}

        {selectedGroup && !selectedImage && (
          <div className="space-y-6">
            <button
              onClick={closeGroup}
              className="mb-6 inline-flex items-center px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-900 transition-all duration-300 transform hover:-translate-x-1 group"
            >
              <ArrowLeftCircle className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:scale-110" />
              Back to Gallery
            </button>
            <h2 className="text-2xl font-semibold mb-6">{selectedGroup.title}</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {selectedGroup.images.map((image) => (
                <div
                  key={image.id}
                  onClick={() => openImage(image)}
                  className="group cursor-pointer relative aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedImage && (
          <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
            <button
              onClick={closeImage}
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors p-2 rounded-full hover:bg-white/10"
            >
              <XCircle className="w-8 h-8" />
            </button>
            <div className="relative w-full max-w-4xl h-[80vh]">
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt}
                fill
                className="object-contain animate-fade-in"
              />
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
