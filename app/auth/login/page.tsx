'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { LogIn, UserPlus, Building2, Users, Landmark, Heart, GraduationCap, User } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { FcGoogle } from 'react-icons/fc'
import { GoogleLogin, googleLogout } from '@react-oauth/google'
import { jwtDecode } from "jwt-decode"
import { GoogleOAuthProvider } from '@react-oauth/google'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import service from '@/app/store/baseapiservice';

// import '../../app/globals.css';

const categories = [
  {
    id: 'business',
    name: 'Business/Private Sector',
    icon: Building2,
    description: 'For companies and private sector organizations',
    fields: [
      { id: 'orgName', label: 'Organization Name', type: 'text', required: true },
      { id: 'gst', label: 'GST Number (if available)', type: 'text', required: false },
      { id: 'website', label: 'Website', type: 'url', required: false },
      { id: 'officeAddress', label: 'Office Address', type: 'textarea', required: true },
      { id: 'phone', label: 'Contact Number', type: 'tel', required: true },
      { id: 'email', label: 'Business Email', type: 'email', required: true },
      { id: 'addressProof', label: 'Address Proof', type: 'file', required: true, accept: '.pdf,.jpg,.png' },
      { id: 'incorporation', label: 'Incorporation Certificate', type: 'file', required: true, accept: '.pdf' }
    ]
  },
  {
    id: 'civil-society',
    name: 'Civil Society',
    icon: Users,
    description: 'For civil society organizations and community groups',
    fields: [
      { id: 'orgName', label: 'Organization Name', type: 'text', required: true },
      { id: 'regNumber', label: 'Registration Number', type: 'text', required: true },
      { id: 'website', label: 'Website', type: 'url', required: false },
      { id: 'address', label: 'Address', type: 'textarea', required: true },
      { id: 'phone', label: 'Contact Number', type: 'tel', required: true },
      { id: 'email', label: 'Email', type: 'email', required: true },
      { id: 'registration', label: 'Registration Certificate', type: 'file', required: true, accept: '.pdf' }
    ]
  },
  {
    id: 'government',
    name: 'Government',
    icon: Landmark,
    description: 'For government departments and agencies',
    fields: [
      { id: 'department', label: 'Department Name', type: 'text', required: true },
      { id: 'designation', label: 'Designation', type: 'text', required: true },
      { id: 'employeeId', label: 'Employee ID', type: 'text', required: true },
      { id: 'officialEmail', label: 'Official Email', type: 'email', required: true },
      { id: 'office', label: 'Office Address', type: 'textarea', required: true },
      { id: 'phone', label: 'Official Contact Number', type: 'tel', required: true },
      { id: 'idProof', label: 'Government ID Proof', type: 'file', required: true, accept: '.pdf,.jpg,.png' }
    ]
  },
  {
    id: 'ngo',
    name: 'NGO',
    icon: Heart,
    description: 'For non-governmental organizations',
    fields: [
      { id: 'orgName', label: 'Organization Name', type: 'text', required: true },
      { id: 'regNumber', label: 'NGO Registration Number', type: 'text', required: true },
      { id: 'website', label: 'Website', type: 'url', required: false },
      { id: 'address', label: 'Office Address', type: 'textarea', required: true },
      { id: 'phone', label: 'Contact Number', type: 'tel', required: true },
      { id: 'email', label: 'Email', type: 'email', required: true },
      { id: 'registration', label: 'NGO Registration Certificate', type: 'file', required: true, accept: '.pdf' },
      { id: 'addressProof', label: 'Address Proof', type: 'file', required: true, accept: '.pdf,.jpg,.png' }
    ]
  },
  {
    id: 'academic',
    name: 'Academic Institutions',
    icon: GraduationCap,
    description: 'For universities, colleges, and research institutions',
    fields: [
      { id: 'instName', label: 'Institution Name', type: 'text', required: true },
      { id: 'type', label: 'Institution Type', type: 'select', required: true, options: ['University', 'College', 'Research Institute', 'School'] },
      { id: 'website', label: 'Website', type: 'url', required: false },
      { id: 'address', label: 'Institution Address', type: 'textarea', required: true },
      { id: 'phone', label: 'Contact Number', type: 'tel', required: true },
      { id: 'email', label: 'Official Email', type: 'email', required: true },
      { id: 'accreditation', label: 'Accreditation Certificate', type: 'file', required: true, accept: '.pdf' }
    ]
  },
  {
    id: 'individual',
    name: 'Individual Volunteer',
    icon: User,
    description: 'For individual volunteers and contributors',
    fields: [
      { id: 'firstName', label: 'First Name', type: 'text', required: true },
      { id: 'lastName', label: 'Last Name', type: 'text', required: true },
      { id: 'occupation', label: 'Occupation', type: 'text', required: true },
      { id: 'address', label: 'Residential Address', type: 'textarea', required: true },
      { id: 'phone', label: 'Contact Number', type: 'tel', required: true },
      { id: 'email', label: 'Email', type: 'email', required: true },
      { id: 'idProof', label: 'ID Proof', type: 'file', required: true, accept: '.pdf,.jpg,.png' }
    ]
  }
]



export default function LoginPage() {
  const searchParams = useSearchParams()
  const [isLogin, setIsLogin] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [formData, setFormData] = useState<Record<string, any>>({})
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()


  useEffect(() => {
    // Check if we should show the registration tab
    const tab = searchParams.get('tab')
    if (tab === 'register') {
      setIsLogin(false)
      setShowForgotPassword(false)
    }
  }, [searchParams])

  useEffect(() => {
    // Check if user is already logged in
    const userData = localStorage.getItem('userData');
    const gglUsrDtls = localStorage.getItem('gglUsrDtls');
    
    if (userData || gglUsrDtls) {
      // User is already logged in, redirect to ideaspace or dashboard
      router.push('/partners/ideaspace');
    }
  }, [router]); // Only run on component mount and when router changes

  const handleInputChange = (fieldId: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [fieldId]: value
    }))
  }

  const handleFileChange = (fieldId: string, file: File | null) => {
    setFormData(prev => ({
      ...prev,
      [fieldId]: file
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
  }

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle password reset logic
    console.log('Reset password for:', formData.email)
  }

  const handleGoogleLogin = () => {
    // Handle Google login
    toast.success('Google login successful')
  }


  const handleGoogleSuccess = (credentialResponse: any) => {
    if (credentialResponse?.credential) {
      const decoded: any = jwtDecode(credentialResponse.credential)
      console.log('Google Response Decoded:', decoded)

      const userData = {
        user_name: decoded.name,
        email: decoded.email,
        picture: decoded.picture,
        ggl_usr_id: decoded.sub,
        // ggl_res: decoded,
        app: 'web'
      }

      localStorage.setItem('gglUsrDtls', btoa(JSON.stringify(userData)));
      console.log(userData, "gglUsrDtls");


    
        setIsLoading(true)
        
        const rte = `auth2/ss/vpull/google/login`;
    
        service.post(rte, userData)
          .then((response) => {
            console.log(response, "responsemmmmmmmmmmm")
    
            if (response.status === 200 && response.data) {
              localStorage.setItem('userData', JSON.stringify(response.data))
              toast.success('Google login successful')
              router.push('/partners/ideaspace')
            } else {
              toast.error(response.data.message || 'Something went wrong')
            }
          })
          .catch((error) => {
            console.error('Goole Authentication Error:', error)
            const errorMessage = error.message || 'Something went wrong'
            toast.error(errorMessage)
          })
          .finally(() => {
            setIsLoading(false)
          })




      
    }
  }


  const handleGoogleFailure = () => {
    toast.error('Google login failed')
  }


  const selectedCategoryData = selectedCategory ? categories.find(c => c.id === selectedCategory) : null

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="relative pt-20">
        {/* Logo */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <Image
            src="/assets/logos/vpull_logo.png"
            alt="V-PULL Logo"
            width={120}
            height={120}
            className="rounded-full shadow-lg"
          />
        </div>

        <PageHeader
          title={isLogin ? "Login to V-PULL" : "Register to V-PULL"}
          subtitle={isLogin ? "Welcome back" : "Join our community"}
          icon={isLogin ? LogIn : UserPlus}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            {/* Login/Register Toggle */}
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => {
                  setIsLogin(true)
                  setShowForgotPassword(false)
                }}
                className={`flex-1 px-6 py-4 text-center font-medium ${isLogin && !showForgotPassword
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
                  }`}
              >
                Login
              </button>
              <button
                onClick={() => {
                  setIsLogin(false)
                  setShowForgotPassword(false)
                }}
                className={`flex-1 px-6 py-4 text-center font-medium ${!isLogin
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
                  }`}
              >
                Register
              </button>
            </div>

            <div className="p-8">
              {isLogin ? (
                showForgotPassword ? (
                  <form onSubmit={handleForgotPassword} className="max-w-md mx-auto">
                    <h3 className="text-lg font-medium text-gray-900 mb-6">
                      Reset Password
                    </h3>
                    <div className="space-y-6">
                      <div>
                        <label htmlFor="reset-email" className="block text-sm font-medium text-gray-700">
                          Email
                        </label>
                        <input
                          type="email"
                          id="reset-email"
                          required
                          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                          onChange={(e) => handleInputChange('email', e.target.value)}
                        />
                      </div>
                      <div>
                        <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                          Send Reset Link
                        </button>
                      </div>
                      <div className="text-center">
                        <button
                          type="button"
                          onClick={() => setShowForgotPassword(false)}
                          className="text-sm text-blue-600 hover:text-blue-500"
                        >
                          Back to login
                        </button>
                      </div>
                    </div>
                  </form>
                ) : (
                  <div className=" mx-auto">
                    {/* <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                          onChange={(e) => handleInputChange('email', e.target.value)}
                        />
                      </div>
                      <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                          Password
                        </label>
                        <input
                          type="password"
                          id="password"
                          required
                          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                          onChange={(e) => handleInputChange('password', e.target.value)}
                        />
                      </div>
                      <div className="flex items-center justify-end">
                        <button
                          type="button"
                          onClick={() => setShowForgotPassword(true)}
                          className="text-sm text-blue-600 hover:text-blue-500"
                        >
                          Forgot password?
                        </button>
                      </div>
                      <div>
                        <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                          Sign In
                        </button>
                      </div>
                    </form> */}


                    {/* <div className="relative flex items-center">
                      <div className="flex-grow border-t border-gray-300"></div>
                      <span className="flex-shrink mx-4 text-gray-400">or</span>
                      <div className="flex-grow border-t border-gray-300"></div>
                    </div> */}


<div className="flex h-[400px] mbl_lgn">
      {/* Left Section - Illustration */}
      <div className="w-1/2 bg-gray-100 flex items-center justify-center p-10 mbl_mb_10 mbl_lgn_wdt mbl_ht_180">
        <img
          src="/assets/login.svg" // replace with your actual image path
          alt="Login Illustration"
          className="max-w-full h-auto"
        />
      </div>

      {/* Right Section - Sign In */}
      <div className="w-1/2 flex items-center justify-center bg-white mbl_lgn_wdt">
        <div className="text-center space-y-6">
          <h2 className="text-3xl font-bold mbl_tl">Welcome, Login to V-PULL</h2>
          <p className="text-gray-600">Sign in using your Google account</p>
          <GoogleOAuthProvider clientId="1090149182451-8lbiqfad26oes5nekcde1n3kukghj2ug.apps.googleusercontent.com">

<GoogleLogin
  onSuccess={handleGoogleSuccess}
  onError={handleGoogleFailure}
/>

</GoogleOAuthProvider>
        </div>
      </div>
    </div>

                   
                  </div>
                )
              ) : (
                <div className="max-w-4xl mx-auto">
                  <h3 className="text-lg font-medium text-gray-900 mb-6">
                    Select your category to register
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((category) => {
                      const Icon = category.icon
                      return (
                        <motion.button
                          key={category.id}
                          onClick={() => setSelectedCategory(category.id)}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={`p-6 rounded-xl border-2 text-left transition-colors ${selectedCategory === category.id
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-200 hover:border-blue-200'
                            }`}
                        >
                          <div className="flex items-start space-x-4">
                            <div className={`p-3 rounded-lg ${selectedCategory === category.id
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-600'
                              }`}>
                              <Icon className="w-6 h-6" />
                            </div>
                            <div>
                              <h4 className="text-base font-medium text-gray-900">
                                {category.name}
                              </h4>
                              <p className="mt-1 text-sm text-gray-500">
                                {category.description}
                              </p>
                            </div>
                          </div>
                        </motion.button>
                      )
                    })}
                  </div>

                  {selectedCategoryData && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-8 max-w-2xl mx-auto"
                    >
                      <h3 className="text-lg font-medium text-gray-900 mb-6">
                        Complete your registration
                      </h3>
                      <form onSubmit={handleSubmit} className="space-y-6">
                        {selectedCategoryData.fields.map((field) => (
                          <div key={field.id}>
                            <label htmlFor={field.id} className="block text-sm font-medium text-gray-700">
                              {field.label} {field.required && <span className="text-red-500">*</span>}
                            </label>
                            {field.type === 'textarea' ? (
                              <textarea
                                id={field.id}
                                required={field.required}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                rows={3}
                                onChange={(e) => handleInputChange(field.id, e.target.value)}
                              />
                            ) : field.type === 'select' ? (
                              <select
                                id={field.id}
                                required={field.required}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                onChange={(e) => handleInputChange(field.id, e.target.value)}
                              >
                                <option value="">Select {field.label}</option>
                                {field.options?.map((option) => (
                                  <option key={option} value={option}>{option}</option>
                                ))}
                              </select>
                            ) : field.type === 'file' ? (
                              <input
                                type="file"
                                id={field.id}
                                required={field.required}
                                accept={field.accept}
                                className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                onChange={(e) => handleFileChange(field.id, e.target.files?.[0] || null)}
                              />
                            ) : (
                              <input
                                type={field.type}
                                id={field.id}
                                required={field.required}
                                className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                                onChange={(e) => handleInputChange(field.id, e.target.value)}
                              />
                            )}
                          </div>
                        ))}
                        <div>
                          <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                            Password <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="password"
                            id="password"
                            required
                            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            onChange={(e) => handleInputChange('password', e.target.value)}
                          />
                        </div>
                        <div>
                          <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                            Create Account
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}