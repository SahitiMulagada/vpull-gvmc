'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { LogIn, Phone, Lock, Apple, User, X } from 'lucide-react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import OTPInput from '@/components/auth/OTPInput'
import SimpleCaptcha from '@/components/auth/SimpleCaptcha'

type FormMode = 'login' | 'register' | 'forgot'

interface RegisterFormData {
  firstName: string
  lastName: string
  gender: 'male' | 'female' | 'other'
  phone: string
  ulb: string
  password: string
}

const PHONE_REGEX = /^[6-9]\d{9}$/
const NAME_REGEX = /^[a-zA-Z\s]{2,30}$/
const PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/

export default function LoginPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [mode, setMode] = useState<FormMode>('login')
  const [showOTP, setShowOTP] = useState(false)
  const [registerData, setRegisterData] = useState<RegisterFormData>({
    firstName: '',
    lastName: '',
    gender: 'male',
    phone: '',
    ulb: '',
    password: ''
  })
  const [errors, setErrors] = useState<Partial<RegisterFormData>>({})
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false)

  const validateForm = (data: Partial<RegisterFormData>) => {
    const newErrors: Partial<RegisterFormData> = {}
    
    if (data.phone && !PHONE_REGEX.test(data.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number'
    }
    
    if (data.firstName && !NAME_REGEX.test(data.firstName)) {
      newErrors.firstName = 'Name should be 2-30 characters long, letters only'
    }
    
    if (data.lastName && !NAME_REGEX.test(data.lastName)) {
      newErrors.lastName = 'Name should be 2-30 characters long, letters only'
    }
    
    if (data.password && !PASSWORD_REGEX.test(data.password)) {
      newErrors.password = 'Password must be at least 8 characters with 1 uppercase letter and 1 number'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isCaptchaVerified) {
      alert('Please complete the captcha')
      return
    }
    router.push('/citizen/dashboard')
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setShowOTP(true)
  }

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setShowOTP(true)
  }

  const renderLoginForm = () => (
    <form className="mt-8 space-y-6" onSubmit={handleLogin}>
      <div className="rounded-md shadow-sm space-y-4">
        <div>
          <label htmlFor="phone" className="sr-only">Phone number</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
              <Phone className="h-5 w-5 text-gray-400" />
            </div>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              className="appearance-none rounded-lg relative block w-full pl-10 px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
              placeholder="Phone number"
            />
          </div>
        </div>
        <div>
          <label htmlFor="password" className="sr-only">Password</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="appearance-none rounded-lg relative block w-full pl-10 px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
              placeholder="Password"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <input
            id="remember-me"
            name="remember-me"
            type="checkbox"
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
            Remember me
          </label>
        </div>

        <button
          type="button"
          onClick={() => setMode('forgot')}
          className="text-sm font-medium text-blue-600 hover:text-blue-500"
        >
          Forgot password?
        </button>
      </div>

      <div className="flex justify-center">
        <SimpleCaptcha onVerify={setIsCaptchaVerified} />
      </div>

      <button
        type="submit"
        className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        Sign in
      </button>
    </form>
  )

  const renderRegisterForm = () => (
    <form className="mt-8 space-y-6" onSubmit={handleRegister}>
      {!showOTP ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">First Name</label>
              <input
                type="text"
                id="firstName"
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                value={registerData.firstName}
                onChange={(e) => setRegisterData({...registerData, firstName: e.target.value})}
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">Last Name</label>
              <input
                type="text"
                id="lastName"
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                value={registerData.lastName}
                onChange={(e) => setRegisterData({...registerData, lastName: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label htmlFor="gender" className="block text-sm font-medium text-gray-700">Gender</label>
            <select
              id="gender"
              required
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
              value={registerData.gender}
              onChange={(e) => setRegisterData({...registerData, gender: e.target.value as 'male' | 'female' | 'other'})}
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
            <input
              type="tel"
              id="phone"
              required
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
              value={registerData.phone}
              onChange={(e) => setRegisterData({...registerData, phone: e.target.value})}
            />
          </div>

          <div>
            <label htmlFor="ulb" className="block text-sm font-medium text-gray-700">ULB</label>
            <select
              id="ulb"
              required
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
              value={registerData.ulb}
              onChange={(e) => setRegisterData({...registerData, ulb: e.target.value})}
            >
              <option value="">Select ULB</option>
              <option value="vizag">Greater Visakhapatnam</option>
              <option value="vijayawada">Vijayawada</option>
              {/* Add more ULBs */}
            </select>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-sm text-gray-600">Enter the OTP sent to your phone number</p>
          <OTPInput
            onComplete={(otp) => {
              console.log('OTP Entered:', otp)
            }}
          />
        </div>
      )}

      <button
        type="submit"
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        {showOTP ? 'Verify OTP' : 'Register'}
      </button>
    </form>
  )

  const renderForgotPasswordForm = () => (
    <form className="mt-8 space-y-6" onSubmit={handleForgotPassword}>
      {!showOTP ? (
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
          <input
            type="tel"
            id="phone"
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            placeholder="Enter your phone number"
          />
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-sm text-gray-600">Enter the OTP sent to your phone number</p>
          <input
            type="text"
            maxLength={6}
            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            placeholder="Enter OTP"
          />
        </div>
      )}

      <button
        type="submit"
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        {showOTP ? 'Verify OTP' : 'Send OTP'}
      </button>
    </form>
  )

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg">
        <div className="text-center">
          <Image
            src="/assets/ap_govt_logo.png"
            alt="Logo"
            width={80}
            height={80}
            className="mx-auto"
          />
          <h2 className="mt-6 text-3xl font-bold text-gray-900">
            {mode === 'login' ? 'Citizen Login' : 
             mode === 'register' ? 'Register Account' : 
             'Reset Password'}
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            {mode === 'login' ? 'Access your citizen services account' :
             mode === 'register' ? 'Create a new account' :
             'Reset your password'}
          </p>
        </div>

        {mode === 'login' && renderLoginForm()}
        {mode === 'register' && renderRegisterForm()}
        {mode === 'forgot' && renderForgotPasswordForm()}

        <div className="text-center">
          {mode === 'login' ? (
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <button
                onClick={() => setMode('register')}
                className="font-medium text-blue-600 hover:text-blue-500"
              >
                Register here
              </button>
            </p>
          ) : (
            <button
              onClick={() => {
                setMode('login')
                setShowOTP(false)
              }}
              className="text-sm font-medium text-blue-600 hover:text-blue-500"
            >
              Back to login
            </button>
          )}
        </div>
      </div>
    </div>
  )
} 