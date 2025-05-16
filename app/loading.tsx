'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

export default function LaunchScreen() {
  const [progress, setProgress] = useState(0)
  const router = useRouter()
  
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/home')
    }, 3000) // Redirect after 3 seconds
    
    // Animate progress bar
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 5
      })
    }, 150)
    
    return () => {
      clearTimeout(timer)
      clearInterval(interval)
    }
  }, [router])
  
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
          TERI Climate Action Portal
        </motion.h1>
        
        <motion.p
          className="text-xl text-blue-100 mb-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          Transforming Visakhapatnam with sustainable solutions
        </motion.p>
        
        {/* Progress bar */}
        <motion.div
          className="w-full h-2 bg-blue-400 bg-opacity-30 rounded-full mb-4 overflow-hidden"
          initial={{ width: "100%", opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <motion.div 
            className="h-full bg-white rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </motion.div>
        
        <motion.p
          className="text-sm text-blue-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          Loading resources...
        </motion.p>
      </div>
    </div>
  )
}
