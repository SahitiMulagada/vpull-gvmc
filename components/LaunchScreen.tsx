'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState, useEffect } from 'react'

interface LaunchScreenProps {
  onComplete: () => void
}

export default function LaunchScreen({ onComplete }: LaunchScreenProps) {
  const [animationComplete, setAnimationComplete] = useState(false)
  
  // Track when animations are complete to show the launch button
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationComplete(true)
    }, 2000) // Show button after animations (2 seconds)
    
    return () => clearTimeout(timer)
  }, [])
  
  return (
    <div className="fixed inset-0 bg-gradient-to-b from-blue-600 to-blue-900 flex flex-col items-center justify-center z-50">
      <div className="max-w-md text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Image 
            src="/assets/V-PULL_Logo.png" 
            alt="TERI Logo" 
            width={180} 
            height={180}
            className="mx-auto mb-8"
          />
        </motion.div>
        
        <motion.h1 
          className="text-4xl font-bold text-white mb-2"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          TERI Climate Action Portal - VPULL
        </motion.h1>
        
        <motion.p
          className="text-xl text-blue-100 mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          Transforming Visakhapatnam with sustainable solutions
        </motion.p>
        
        {/* Loading animation - shown before the launch button */}
        {!animationComplete && (
          <motion.div
            className="flex justify-center space-x-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-3 h-3 rounded-full bg-white"
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1,
                  delay: i * 0.2,
                }}
              />
            ))}
          </motion.div>
        )}
        
        {/* Launch Button - appears after animations complete */}
        {animationComplete && (
          <motion.button
            onClick={onComplete}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 px-8 py-3 bg-white text-blue-800 font-bold rounded-full text-lg shadow-lg hover:bg-blue-50 transition-colors duration-300"
          >
            Launch Portal
          </motion.button>
        )}
      </div>
    </div>
  )
} 