'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import confetti from 'canvas-confetti'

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
  
  // Function to trigger confetti and balloons
  const handleLaunchClick = () => {
    // Create confetti burst
    const duration = 3000;
    const end = Date.now() + duration;
    
    // Blast confetti from the middle
    confetti({
      particleCount: 100,
      spread: 160,
      origin: { y: 0.6 }
    });
    
    // Create balloon effect from bottom of screen
    const balloonColors = ['#ff0000', '#0099ff', '#00ff00', '#ffff00', '#ff00ff'];
    
    // Launch balloons from different positions
    const interval = setInterval(() => {
      if (Date.now() > end) {
        clearInterval(interval);
        onComplete(); // Proceed to main app after animation
        return;
      }
      
      // Launch from random horizontal positions
      const x = Math.random();
      
      // Create balloon-like confetti (large, slow-moving particles)
      confetti({
        particleCount: 2,
        angle: 270,
        spread: 10,
        origin: { x, y: 1 },
        colors: [balloonColors[Math.floor(Math.random() * balloonColors.length)]],
        gravity: 0.2,
        scalar: 2, // Larger particles
        drift: Math.random() - 0.5, // Slight horizontal drift
        ticks: 300
      });
    }, 150);
    
    // Add finale blast after 2 seconds
    setTimeout(() => {
      confetti({
        particleCount: 200,
        spread: 180,
        origin: { y: 0.5, x: 0.5 }
      });
    }, 2000);
  };
  
  return (
    <div className="fixed inset-0 bg-gradient-to-b from-blue-600 to-blue-900 flex flex-col items-center justify-center z-50" style={{zIndex: 70}}>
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
          TERI Climate Action Portal - V-PULL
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
            onClick={handleLaunchClick}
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