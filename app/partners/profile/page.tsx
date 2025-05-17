'use client'

import { useState, useEffect } from 'react'
import { Save, Send, CheckCircle, User, Upload } from 'lucide-react'
import Link from 'next/link'
import { cn } from '../../../lib/utils'
import SimpleCaptcha from '../../../components/auth/SimpleCaptcha'
import OTPInput from '../../../components/auth/OTPInput'
import { PartnerPageLayout } from '../../../components/partner/PartnerPageLayout'
import { usePartner } from '../../../contexts/PartnerContext'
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
  const [userDetails, setUserDetails] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [profileData, setProfileData] = useState<ProfileData>({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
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

  useEffect(() => {
    // Only access localStorage after component mounts on client
    try {
      const usrDtls = localStorage.getItem('gglUsrDtls') ? localStorage.getItem('gglUsrDtls') : localStorage.getItem('UsrDtls');
      if (usrDtls) {
        const parsedDetails = JSON.parse(atob(usrDtls));
        setUserDetails(parsedDetails);
        
        // Update the profile data with user details
        setProfileData({
          firstName: parsedDetails.given_name || parsedDetails.user_name?.split(' ')[0] || '',
          lastName: parsedDetails.family_name || parsedDetails.user_name?.split(' ')[1] || '',
          email: parsedDetails.email || '',
          phone: parsedDetails.phone || '',
          aboutMe: parsedDetails.aboutMe || '',
          address: parsedDetails.address || '',
          isPublic: parsedDetails.isPublic || false,
          profilePic: parsedDetails.picture || null
        });
      }
    } catch (error) {
      console.error('Error parsing user details:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  if (isLoading) {
    return (
      <PartnerPageLayout userInfo={{ name: 'Loading...', role: 'Partner' }}>
        <div className="flex justify-center items-center min-h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      </PartnerPageLayout>
    );
  }

  return (
    <PartnerPageLayout userInfo={{ 
      name: userDetails?.user_name || userDetails?.name || 'Guest', 
      role: 'Partner' 
    }}>
      <div className="p-8 w-full pt-20">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-800">Profile Settings</h1>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm w-full">
            <div className="p-6">
              <div className="flex flex-col md:flex-row gap-8">
                {/* Profile Image Section */}
                <div className="flex flex-col items-center space-y-4 md:w-1/3">
                  <div className="relative h-40 w-40 rounded-full overflow-hidden border-4 border-gray-100 shadow-md">
                    {profileData.profilePic ? (
                      <Image 
                        src={profileData.profilePic} 
                        alt="Profile" 
                        layout="fill" 
                        objectFit="cover"
                        unoptimized={true} // Required for external image URLs
                      />
                    ) : (
                      <div className="bg-gray-200 h-full w-full flex items-center justify-center">
                        <User className="h-20 w-20 text-gray-400" />
                      </div>
                    )}
                  </div>
                  <p className="text-lg font-medium">
                    {userDetails?.user_name || `${profileData.firstName} ${profileData.lastName}`}
                  </p>
                  <p className="text-sm text-gray-500">{userDetails?.email || profileData.email}</p>
                  
                  <label className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 cursor-pointer">
                    <Upload className="w-4 h-4 mr-2" />
                    Change Photo
                    <input
                      type="file"
                      onChange={handleProfilePicChange}
                      className="hidden"
                      accept="image/*"
                    />
                  </label>
                </div>

                {/* Profile Form Section */}
                <div className="md:w-2/3">
                  <form onSubmit={handleProfileUpdate} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">First Name</label>
                        <input
                          type="text"
                          value={profileData.firstName}
                          onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Last Name</label>
                        <input
                          type="text"
                          value={profileData.lastName}
                          onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">Email</label>
                      <input
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                        disabled={!!userDetails?.email} // Disable if from Google
                      />
                      {userDetails?.email && (
                        <p className="mt-1 text-xs text-gray-500">Email address cannot be changed for Google-linked accounts</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">Phone</label>
                      <input
                        type="tel"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">Address</label>
                      <textarea
                        value={profileData.address}
                        onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                        rows={2}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700">About Me</label>
                      <textarea
                        value={profileData.aboutMe}
                        onChange={(e) => setProfileData({...profileData, aboutMe: e.target.value})}
                        rows={4}
                        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-blue-500"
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </PartnerPageLayout>
  )
}