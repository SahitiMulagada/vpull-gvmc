'use client'

import { useEffect, useState } from 'react'

interface SimpleCaptchaProps {
  onVerify: (verified: boolean) => void
}

export default function SimpleCaptcha({ onVerify }: SimpleCaptchaProps) {
  const [captchaText, setCaptchaText] = useState('')
  const [userInput, setUserInput] = useState('')
  const [isValid, setIsValid] = useState(false)

  const generateCaptcha = () => {
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    let result = ''
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setCaptchaText(result)
    setUserInput('')
    setIsValid(false)
    onVerify(false)
  }

  useEffect(() => {
    generateCaptcha()
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value.toUpperCase()
    setUserInput(input)
    const valid = input === captchaText
    setIsValid(valid)
    onVerify(valid)
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="bg-gray-100 px-4 py-2 rounded-lg select-none font-mono text-lg tracking-widest">
          {captchaText}
        </div>
        <button
          type="button"
          onClick={generateCaptcha}
          className="text-blue-600 hover:text-blue-500 text-sm"
        >
          Refresh
        </button>
      </div>
      <input
        type="text"
        value={userInput}
        onChange={handleInputChange}
        placeholder="Enter CAPTCHA"
        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
      />
      {userInput && (
        <p className={`text-sm ${isValid ? 'text-green-600' : 'text-red-600'}`}>
          {isValid ? 'CAPTCHA verified' : 'Invalid CAPTCHA'}
        </p>
      )}
    </div>
  )
} 