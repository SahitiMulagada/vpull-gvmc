'use client'

import React, { useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import MainLayout from '@/components/layouts/MainLayout'
import LightGallery from "lightgallery/react"
import lgZoom from "lightgallery/plugins/zoom"
import lgThumbnail from "lightgallery/plugins/thumbnail"
import "lightgallery/css/lightgallery.css"
import "lightgallery/css/lg-zoom.css"
import "lightgallery/css/lg-thumbnail.css"
import lgVideo from 'lightgallery/plugins/video';


export default function GalleryPage() {
  const { language } = useLanguage()
  const [activeTab, setActiveTab] = useState('photos')

  const galleryImages = [
    { src: "/assets/VPULL1.jpg", alt: "V-PULL Event 1", gridClass: "grid-item-large" },
    { src: "/assets/VPULL2.JPG", alt: "V-PULL Event 2", gridClass: "grid-item-tall" },
    { src: "/assets/VPULL3.png", alt: "V-PULL Event 3", gridClass: "grid-item-tall" },
    { src: "/assets/VPULL4.jpg", alt: "V-PULL Event 4", gridClass: "grid-item-wide" },
    { src: "/assets/VPULL5.jpg", alt: "V-PULL Event 5", gridClass: "grid-item-wide" },
    { src: "/assets/VPULL6.jpg", alt: "V-PULL Event 6", gridClass: "grid-item" },
    { src: "/assets/VPULL7.JPG", alt: "V-PULL Event 7", gridClass: "grid-item-large" },
    { src: "/assets/VPULL8.jpg", alt: "V-PULL Event 8", gridClass: "grid-item-tall" },
    { src: "/assets/VPULL9.jpg", alt: "V-PULL Event 9", gridClass: "grid-item-wide" },
    { src: "/assets/VPULL10.jpg", alt: "V-PULL Event 10", gridClass: "grid-item-wide" },
    { src: "/assets/VPULL11.jpg", alt: "V-PULL Event 11", gridClass: "grid-item" },
    { src: "/assets/VPULL12.jpg", alt: "V-PULL Event 12", gridClass: "grid-item-wide" },
    { src: "/assets/VPULL13.jpg", alt: "V-PULL Event 13", gridClass: "grid-item" },
  ]

  const galleryVideos = [
    {
      src: "/assets/01MunicipalCorporation.mp4",
      poster: "/assets/01MunicipalCorporation.png",
      title: "Vizag Municipal Corporation",
      gridClass: "grid-item-large",
      type: "video/mp4"
    },
    {
      src: "/assets/02Usease_Gnanapuramarea(Janmela).mp4",
      poster: "/assets/02Usease_Gnanapuramarea(Janmela).png",
      title: "Gnanapuram area (Janmela)",
      gridClass: "grid-item-wide",
      type: "video/mp4"
    },
    {
      src: "/assets/03Community_Garden.mp4",
      poster: "/assets/03Community_Garden.png",
      title: "Community Garden",
      gridClass: "grid-item-tall",
      type: "video/mp4"
    },
    {
      src: "/assets/04Vizag_City.mp4",
      poster: "/assets/04Vizag_City.png",
      title: "Vizag city",
      gridClass: "grid-item-wide",
      type: "video/mp4"
    },
    {
      src: "/assets/05Vizag_City.mp4",
      poster: "/assets/05Vizag_City.png",
      title: "Vizag city",
      gridClass: "grid-item-wide",
      type: "video/mp4"
    },
    {
      src: "/assets/paint_vp.mp4",
      poster: "/assets/paint_vp.png",
      title: "Teri Engaging with Vizag Municipal Corporation",
      gridClass: "grid-item-wide",
      type: "video/mp4"
    },
    {
      src: "/assets/city_vizag.mp4",
      poster: "/assets/city_vizag.png",
      title: "Vizag city",
      gridClass: "grid-item-wide",
      type: "video/mp4"
    },
  ]

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-10" style={{ marginTop: '100px' }}>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            {language === 'en' ? 'Media Gallery' : 'మీడియా గ్యాలరీ'}
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {language === 'en'
              ? 'Browse through our collection of photos and videos showcasing V-PULL activities and initiatives across Visakhapatnam.'
              : 'విశాఖపట్నం అంతటా V-PULL కార్యకలాపాలు మరియు చొరవలను ప్రదర్శించే మా ఫోటోలు మరియు వీడియోల సేకరణను బ్రౌజ్ చేయండి.'}
          </p>
        </div>

        {/* Replace the tabs section with this */}
        <div className="flex justify-between items-center mb-10">
          {/* Left aligned heading */}
          <div>
            <h2 className="text-2xl font-medium tracking-tight text-gray-900">
              <span className="relative">
                <span className="relative z-10">Capturing moments that define our journey</span>
                {/* <span className="absolute bottom-1 left-0 w-full h-3 bg-blue-100 rounded-sm"></span> */}
              </span>
            </h2>
          </div>

          {/* Right aligned tabs */}
          <div className="inline-flex rounded-md" role="group">
            <button
              type="button"
              className={`px-6 py-2.5 text-sm font-medium rounded-l-lg transition-colors ${activeTab === 'photos'
                ? 'bg-[#2563eb] text-white'
                : 'bg-white text-[#2d2d2d] border border-[#2563eb] hover:bg-blue-50'
                }`}
              onClick={() => setActiveTab('photos')}
            >
              {language === 'en' ? 'Photos' : 'ఫోటోలు'}
            </button>
            <button
              type="button"
              className={`px-6 py-2.5 text-sm font-medium rounded-r-lg transition-colors ${activeTab === 'videos'
                ? 'bg-[#2563eb] text-white'
                : 'bg-white text-[#2d2d2d] border border-[#2563eb] hover:bg-blue-50'
                }`}
              onClick={() => setActiveTab('videos')}
            >
              {language === 'en' ? 'Videos' : 'వీడియోలు'}
            </button>
          </div>
        </div>

        {/* Photos Content */}
        {activeTab === 'photos' && (
          <LightGallery
            speed={500}
            plugins={[lgThumbnail, lgZoom]}
            elementClassNames="gallery-grid"
          >
            {galleryImages.map((img, index) => (
              <a
                key={index}
                href={img.src}
                className={`gallery-img ${img.gridClass}`}
                data-sub-html={`<h4>${img.alt}</h4>`}
              >
                <img src={img.src} alt={img.alt} />
              </a>
            ))}
          </LightGallery>
        )}

        {/* Video Gallery Section */}
        {/* Videos Content */}
        {activeTab === 'videos' && (
         <LightGallery
         speed={500}
         plugins={[lgVideo, lgThumbnail]}
         elementClassNames="gallery-grid"
       >
         {galleryVideos.map((video, index) => (
           <a
             key={index}
             className={`gallery-img ${video.gridClass} video-thumbnail`}
             data-sub-html={`<h4>${video.title}</h4>`}
             data-poster={video.poster}
             data-lg-size="1280-720"
             data-html={`video${index}`}
             data-video={JSON.stringify({
               source: [
                 {
                   src: video.src,
                   type: video.type || "video/mp4"
                 }
               ],
               attributes: {
                 preload: false,
                 controls: true,
                 autoplay: true,
                 playsinline: true
               }
             })}
           >
             <img src={video.poster} alt={video.title} />
             <div className="play-button">
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12 text-white drop-shadow-lg">
                 <path d="M8 5.14v14l11-7-11-7z" />
               </svg>
             </div>
           </a>
         ))}
       </LightGallery>
       
        )}
      </div>
    </MainLayout>
  )
} 