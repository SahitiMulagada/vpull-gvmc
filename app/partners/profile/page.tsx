'use client'

import { useState, useEffect } from 'react'
import { Save, Send, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { cn } from '../../../lib/utils'
import SimpleCaptcha from '../../../components/auth/SimpleCaptcha'
import OTPInput from '../../../components/auth/OTPInput'
import { PartnerPageLayout } from '../../../components/partner/PartnerPageLayout'
import { usePartner } from '../../../contexts/PartnerContext'
import { User, Upload } from 'lucide-react'
import Image from 'next/image'

type UpdateMode = 'profile' | 'password' | 'phone'

interface ProfileData {
  firstName: string
  lastName: string
  phone: string
  email: string
  aboutMe: string
  address: string
  isPublic: boolean
  profilePic: string | null
}

export default function ProfilePage() {
  const { setActiveSection } = usePartner()

  useEffect(() => {
    setActiveSection('profile')
  }, [setActiveSection])

  const [mode, setMode] = useState<UpdateMode>('profile')
  const [showOTP, setShowOTP] = useState(false)
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false)
  const [profileData, setProfileData] = useState<ProfileData>({
    firstName: 'John',
    lastName: 'Doe',
    phone: '9876543210',
    email: 'john@example.com',
    aboutMe: '',
    address: '',
    isPublic: false,
    profilePic: null
  })

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const [newPhone, setNewPhone] = useState('')

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Updating profile:', profileData)
    alert('Profile updated successfully!')
  }

  const handlePasswordUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isCaptchaVerified) {
      alert('Please complete the captcha')
      return
    }
    alert('Password updated successfully!')
  }

  const handlePhoneUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!showOTP) {
      setShowOTP(true)
      return
    }
    alert('Phone number updated successfully!')
  }

  const handleProfilePicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setProfileData(prev => ({ ...prev, profilePic: reader.result as string }))
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <PartnerPageLayout userInfo={{ firstName: 'John', lastName: 'Doe' }}>
      <div className="p-8 w-full pt-20">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-800">Profile Settings</h1>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm w-full">
            <div className="border-b border-gray-200">
              <nav className="flex -mb-px">
                <button
                  onClick={() => setMode('profile')}
                  className={cn(
                    "px-6 py-3 text-sm font-medium border-b-2 -mb-px",
                    mode === 'profile'
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  )}
                >
                  Profile Information
                </button>
                <button
                  onClick={() => setMode('password')}
                  className={cn(
                    "px-6 py-3 text-sm font-medium border-b-2 -mb-px",
                    mode === 'password'
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  )}
                >
                  Change Password
                </button>
                <button
                  onClick={() => {
                    setMode('phone')
                    setShowOTP(false)
                  }}
                  className={cn(
                    "px-6 py-3 text-sm font-medium border-b-2 -mb-px",
                    mode === 'phone'
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  )}
                >
                  Update Mobile
                </button>
              </nav>
            </div>

            <div className="p-6">
              {mode === 'profile' ? (
                <div className="max-w-2xl">
                  <form onSubmit={handleProfileUpdate} className="space-y-6">
                    {/* Profile Picture */}
                    <div className="flex items-start space-x-6">
                      <div className="relative">
                        <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-100 relative">
                          {profileData.profilePic ? (
                            <Image
                              src={profileData.profilePic}
                              alt="Profile"
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <User className="w-8 h-8 text-gray-400" />
                            </div>
                          )}
                        </div>
                        <label
                          htmlFor="profile-pic"
                          className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg cursor-pointer hover:bg-gray-50 transition-colors"
                        >
                          <Upload className="w-4 h-4 text-gray-600" />
                          <input
                            type="file"
                            id="profile-pic"
                            className="hidden"
                            accept="image/*"
                            onChange={handleProfilePicChange}
                          />
                        </label>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-medium mb-2">Profile Picture</h3>
                        <p className="text-sm text-gray-500">
                          Upload a profile picture to personalize your account. Recommended size: 400x400px
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">First Name</label>
                        <input
                          type="text"
                          value={profileData.firstName}
                          onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Last Name</label>
                        <input
                          type="text"
                          value={profileData.lastName}
                          onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">Email</label>
                      <input
                        type="email"
                        value={profileData.email}
                        disabled
                        className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50 shadow-sm"
                      />
                      <p className="mt-1 text-sm text-gray-500">Email cannot be changed</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">About Me</label>
                      <textarea
                        value={profileData.aboutMe}
                        onChange={(e) => setProfileData({...profileData, aboutMe: e.target.value})}
                        rows={4}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        placeholder="Tell us about yourself..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">Address</label>
                      <textarea
                        value={profileData.address}
                        onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                        rows={3}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        placeholder="Enter your address"
                      />
                    </div>

                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        id="isPublic"
                        checked={profileData.isPublic}
                        onChange={(e) => setProfileData({...profileData, isPublic: e.target.checked})}
                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <div>
                        <label htmlFor="isPublic" className="text-sm font-medium text-gray-700">
                          Make Profile Public
                        </label>
                        <p className="text-sm text-gray-500">
                          Allow other users to view your profile information
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                      >
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </button>
                    </div>
                  </form>
                </div>
              ) : mode === 'password' ? (
                <div className="max-w-2xl">
                  <form onSubmit={handlePasswordUpdate} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Current Password</label>
                      <input
                        type="password"
                        value={passwordData.currentPassword}
                        onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">New Password</label>
                      <input
                        type="password"
                        value={passwordData.newPassword}
                        onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">Confirm New Password</label>
                      <input
                        type="password"
                        value={passwordData.confirmPassword}
                        onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>

                    <SimpleCaptcha onVerify={() => setIsCaptchaVerified(true)} />

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                      >
                        <Save className="w-4 h-4 mr-2" />
                        Update Password
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="max-w-2xl">
                  <form onSubmit={handlePhoneUpdate} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Current Phone</label>
                      <input
                        type="tel"
                        value={profileData.phone}
                        disabled
                        className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50 shadow-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">New Phone Number</label>
                      <input
                        type="tel"
                        value={newPhone}
                        onChange={(e) => setNewPhone(e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>

                    {showOTP && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-3">
                          Enter OTP sent to your new phone number
                        </label>
                        <OTPInput length={6} onComplete={() => {}} />
                      </div>
                    )}

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                      >
                        {!showOTP ? (
                          <>
                            <Send className="w-4 h-4 mr-2" />
                            Send OTP
                          </>
                        ) : (
                          <>
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Verify & Update
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </PartnerPageLayout>
  )
}