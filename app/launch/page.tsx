'use client'

import { useRouter } from 'next/navigation'
import LaunchScreen from '@/components/LaunchScreen'

export default function LaunchPage() {
  const router = useRouter()
  
  const handleLaunchComplete = () => {
    // Navigate to home page after launch animation completes
    router.push('/')
  }
  
  return (
    <LaunchScreen onComplete={handleLaunchComplete} />
  )
} 