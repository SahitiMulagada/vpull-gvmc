'use client'

import { useState, useEffect } from 'react'
import { Save, Send, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { cn } from '../../../lib/utils'
import SimpleCaptcha from '../../../components/auth/SimpleCaptcha'
import OTPInput from '../../../components/auth/OTPInput'
import { PartnerPageLayout } from '../../../components/partner/PartnerPageLayout'
import { usePartner } from '../../../contexts/PartnerContext'

type UpdateMode = 'profile' | 'password' | 'phone'

interface ProfileData {
  firstName: string
  lastName: string
  phone: string
  email: string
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
    email: 'john@example.com'
  })

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const [newPhone, setNewPhone] = useState('')

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    // Add profile update logic
    alert('Profile updated successfully!')
  }

  const handlePasswordUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isCaptchaVerified) {
      alert('Please complete the captcha')
      return
    }
    // Add password update logic
    alert('Password updated successfully!')
  }

  const handlePhoneUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!showOTP) {
      setShowOTP(true)
      // Send OTP logic here
      return
    }
    // Verify OTP and update phone
    alert('Phone number updated successfully!')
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

                    <div className="mt-6">
                      <SimpleCaptcha onVerify={setIsCaptchaVerified} />
                    </div>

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
                      <label className="block text-sm font-medium text-gray-700">Current Mobile Number</label>
                      <input
                        type="tel"
                        value={profileData.phone}
                        disabled
                        className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50 shadow-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">New Mobile Number</label>
                      <div className="mt-1 flex rounded-md shadow-sm">
                        <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                          +91
                        </span>
                        <input
                          type="tel"
                          value={newPhone}
                          onChange={(e) => setNewPhone(e.target.value)}
                          maxLength={10}
                          placeholder="Enter 10 digit mobile number"
                          className="flex-1 block w-full rounded-none rounded-r-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    {showOTP && (
                      <div className="mt-6">
                        <label className="block text-sm font-medium text-gray-700 mb-4">
                          Enter 4-digit OTP sent to {newPhone}
                        </label>
                        <div className="flex gap-2 max-w-xs">
                          {[...Array(4)].map((_, index) => (
                            <input
                              key={index}
                              type="text"
                              maxLength={1}
                              className="w-12 h-12 text-center text-xl font-semibold border-gray-300 rounded-md focus:border-blue-500 focus:ring-blue-500"
                              // Add OTP input logic here
                            />
                          ))}
                        </div>
                        <p className="mt-2 text-sm text-gray-500">
                          Didn't receive OTP? <button type="button" className="text-blue-600 hover:text-blue-700">Resend</button>
                        </p>
                      </div>
                    )}

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                      >
                        {showOTP ? (
                          <>
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Verify & Update
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2" />
                            Send OTP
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