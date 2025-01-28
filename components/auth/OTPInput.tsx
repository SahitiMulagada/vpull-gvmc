'use client'

import { useEffect, useRef, useState } from 'react'

interface OTPInputProps {
  length?: number
  onComplete?: (otp: string) => void
}

export default function OTPInput({ length = 4, onComplete }: OTPInputProps) {
  const [otp, setOtp] = useState<string[]>(new Array(length).fill(''))
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes in seconds
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return false

    const newOtp = [...otp]
    newOtp[index] = element.value
    setOtp(newOtp)

    // Move to next input if current field is filled
    if (element.value && index < length - 1) {
      inputRefs.current[index + 1]?.focus()
    }

    // Call onComplete when all fields are filled
    if (newOtp.every(val => val) && onComplete) {
      onComplete(newOtp.join(''))
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace') {
      if (!otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus()
      }
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-center space-x-4">
        {otp.map((_, index) => (
          <input
            key={index}
            type="text"
            maxLength={1}
            ref={el => inputRefs.current[index] = el}
            value={otp[index]}
            onChange={e => handleChange(e.target, index)}
            onKeyDown={e => handleKeyDown(e, index)}
            className="w-12 h-12 text-center text-2xl border-2 rounded-lg focus:border-blue-500 focus:ring-blue-500"
          />
        ))}
      </div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600">
          Valid for: {formatTime(timeLeft)}
        </span>
        <button
          type="button"
          disabled={timeLeft > 270} // Disable for first 30 seconds
          className="text-blue-600 hover:text-blue-500 disabled:opacity-50"
          onClick={() => {
            setTimeLeft(300)
            setOtp(new Array(length).fill(''))
          }}
        >
          Resend OTP
        </button>
      </div>
    </div>
  )
} 