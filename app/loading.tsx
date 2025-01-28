'use client'

import { Leaf, Droplet, Recycle, Trash } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Loading() {
  const [currentIcon, setCurrentIcon] = useState(0)
  const icons = [
    { icon: <Recycle className="w-12 h-12" />, color: 'text-green-600' },
    { icon: <Leaf className="w-12 h-12" />, color: 'text-green-500' },
    { icon: <Droplet className="w-12 h-12" />, color: 'text-green-400' },
    { icon: <Trash className="w-12 h-12" />, color: 'text-green-500' }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIcon((prev) => (prev + 1) % icons.length)
    }, 600)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-x-0 top-[128px] bottom-0 bg-white bg-opacity-90 backdrop-blur-sm flex items-center justify-center z-40">
      <div className="text-center relative">
        <div className="relative w-20 h-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIcon}
              initial={{ scale: 0, rotate: -180, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0, rotate: 180, opacity: 0 }}
              transition={{
                duration: 0.5,
                ease: [0.4, 0, 0.2, 1]
              }}
              className={`absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center ${icons[currentIcon].color}`}
            >
              {icons[currentIcon].icon}
            </motion.div>
          </AnimatePresence>
          <motion.div
            className="absolute -inset-4"
            animate={{
              rotate: [0, 360]
            }}
            transition={{
              duration: 3,
              ease: "linear",
              repeat: Infinity
            }}
          >
            <div className="w-full h-full rounded-full border-t-4 border-l-4 border-green-500 opacity-20"></div>
          </motion.div>
        </div>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-green-600 font-medium text-lg"
        >
          Loading...
        </motion.p>
      </div>
    </div>
  )
}
