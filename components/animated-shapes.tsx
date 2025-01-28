'use client'

import { motion } from 'framer-motion'

const levitateAnimation = {
  initial: { y: 0 },
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
}

const floatAnimation = {
  initial: { x: 0, y: 0 },
  animate: {
    x: [0, 20, 0],
    y: [0, -20, 0],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
}

const driftAnimation = {
  initial: { x: 0, y: 0 },
  animate: {
    x: [-30, 30, -30],
    y: [20, -20, 20],
    transition: {
      duration: 10,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
}

const spinAnimation = {
  initial: { rotate: 0 },
  animate: {
    rotate: 360,
    transition: {
      duration: 20,
      repeat: Infinity,
      ease: "linear"
    }
  }
}

const pulseAnimation = {
  initial: { scale: 1 },
  animate: {
    scale: [1, 1.1, 1],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
}

export default function AnimatedShapes() {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {/* Circles */}
      <motion.div
        className="absolute w-4 h-4 rounded-full bg-blue-400 opacity-30"
        style={{ top: '10%', left: '10%' }}
        variants={levitateAnimation}
        initial="initial"
        animate="animate"
      />
      <motion.div
        className="absolute w-6 h-6 rounded-full bg-green-400 opacity-30"
        style={{ top: '30%', right: '15%' }}
        variants={floatAnimation}
        initial="initial"
        animate="animate"
      />
      <motion.div
        className="absolute w-8 h-8 rounded-full bg-yellow-400 opacity-30"
        style={{ bottom: '20%', left: '20%' }}
        variants={driftAnimation}
        initial="initial"
        animate="animate"
      />
      
      {/* Squares */}
      <motion.div
        className="absolute w-5 h-5 bg-purple-400 opacity-30 rotate-45"
        style={{ top: '25%', left: '40%' }}
        variants={spinAnimation}
        initial="initial"
        animate="animate"
      />
      <motion.div
        className="absolute w-4 h-4 bg-pink-400 opacity-30"
        style={{ bottom: '35%', right: '30%' }}
        variants={pulseAnimation}
        initial="initial"
        animate="animate"
      />
      
      {/* Triangles */}
      <motion.div
        className="absolute w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[20px] border-indigo-400 opacity-30"
        style={{ top: '45%', left: '25%' }}
        variants={levitateAnimation}
        initial="initial"
        animate="animate"
      />
      <motion.div
        className="absolute w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[30px] border-teal-400 opacity-30"
        style={{ bottom: '25%', right: '45%' }}
        variants={floatAnimation}
        initial="initial"
        animate="animate"
      />
      
      {/* Diamonds */}
      <motion.div
        className="absolute w-6 h-6 bg-orange-400 opacity-30 rotate-45"
        style={{ top: '15%', right: '35%' }}
        variants={driftAnimation}
        initial="initial"
        animate="animate"
      />
      <motion.div
        className="absolute w-4 h-4 bg-red-400 opacity-30 rotate-45"
        style={{ bottom: '40%', left: '15%' }}
        variants={spinAnimation}
        initial="initial"
        animate="animate"
      />
      
      {/* Small Dots */}
      <motion.div
        className="absolute w-2 h-2 rounded-full bg-blue-300 opacity-30"
        style={{ top: '55%', right: '10%' }}
        variants={levitateAnimation}
        initial="initial"
        animate="animate"
      />
      <motion.div
        className="absolute w-2 h-2 rounded-full bg-green-300 opacity-30"
        style={{ bottom: '15%', left: '35%' }}
        variants={floatAnimation}
        initial="initial"
        animate="animate"
      />
      
      {/* Rectangles */}
      <motion.div
        className="absolute w-8 h-3 bg-purple-300 opacity-30"
        style={{ top: '35%', left: '5%' }}
        variants={pulseAnimation}
        initial="initial"
        animate="animate"
      />
      <motion.div
        className="absolute w-3 h-8 bg-yellow-300 opacity-30"
        style={{ bottom: '30%', right: '5%' }}
        variants={spinAnimation}
        initial="initial"
        animate="animate"
      />
      
      {/* Plus Signs */}
      <motion.div
        className="absolute opacity-30"
        style={{ top: '20%', right: '20%' }}
        variants={driftAnimation}
        initial="initial"
        animate="animate"
      >
        <div className="w-6 h-1.5 bg-pink-400 absolute top-1/2 -translate-y-1/2"></div>
        <div className="h-6 w-1.5 bg-pink-400 absolute left-1/2 -translate-x-1/2"></div>
      </motion.div>
    </div>
  )
}
