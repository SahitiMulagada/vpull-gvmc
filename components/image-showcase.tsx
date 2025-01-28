'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import galleryData from '../data/gallery.json'

interface ShowcaseImage {
  src: string
  alt: string
  title: string
  description: string
}

const showcaseImages: ShowcaseImage[] = galleryData.showcaseImages

export default function ImageShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const scrollToInitiatives = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const element = document.querySelector('.key-initiatives-section')
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 100
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      })
    }
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % showcaseImages.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative overflow-hidden -mt-16 pb-16">
      {/* SVG Background Pattern */}
      <div className="absolute inset-0 z-0">
        <svg
          className="w-full h-full opacity-5"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#4CAF50', stopOpacity: 0.2 }} />
              <stop offset="100%" style={{ stopColor: '#2196F3', stopOpacity: 0.2 }} />
            </linearGradient>
            <pattern id="pattern1" width="4" height="4" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="url(#grad1)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pattern1)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 gap-8 items-center max-w-7xl mx-auto">
          {/* Image Container */}
          <div className="relative h-[300px] sm:h-[400px] md:h-[462px] w-full rounded-2xl overflow-hidden shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.7 }}
                className="absolute inset-0"
              >
                <Image
                  src={showcaseImages[currentIndex].src}
                  alt={showcaseImages[currentIndex].alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Text Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white">
                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.5 }}
                    className="text-xl sm:text-2xl font-bold mb-2"
                  >
                    {showcaseImages[currentIndex].title}
                  </motion.h3>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="text-xs sm:text-sm text-gray-200"
                  >
                    {showcaseImages[currentIndex].description}
                  </motion.p>
                </div>

                {/* Navigation Dots */}
                <div className="absolute bottom-4 right-4 flex space-x-2">
                  {showcaseImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentIndex
                          ? 'bg-white scale-125'
                          : 'bg-white/50 hover:bg-white/75'
                      }`}
                      aria-label={`Go to image ${index + 1}`}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Creative Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
           
          </motion.div>
        </div>
      </div>
    </section>
  )
}
