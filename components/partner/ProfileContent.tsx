'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Camera, Upload } from 'lucide-react'
import Image from 'next/image'

interface ProfileData {
  aboutMe: string
  mobileNo: string
  address: string
  isPublic: boolean
  profilePic: string | null
}

export default function ProfileContent() {
  const [profileData, setProfileData] = useState<ProfileData>({
    aboutMe: '',
    mobileNo: '',
    address: '',
    isPublic: false,
    profilePic: null
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setProfileData(prev => ({ ...prev, [name]: value }))
  }

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfileData(prev => ({ ...prev, isPublic: e.target.checked }))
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

  const handleSave = () => {
    console.log('Saving profile data:', profileData)
    // Here you would typically make an API call to save the data
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-semibold mb-8">Profile Settings</h2>

      <div className="space-y-8">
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
                  <Camera className="w-8 h-8 text-gray-400" />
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

        {/* About Me */}
        <div className="space-y-2">
          <label htmlFor="aboutMe" className="block text-sm font-medium text-gray-700">
            About Me
          </label>
          <textarea
            id="aboutMe"
            name="aboutMe"
            rows={4}
            value={profileData.aboutMe}
            onChange={handleInputChange}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-blue-500"
            placeholder="Tell us about yourself..."
          />
        </div>

        {/* Mobile Number */}
        <div className="space-y-2">
          <label htmlFor="mobileNo" className="block text-sm font-medium text-gray-700">
            Mobile Number
          </label>
          <input
            type="tel"
            id="mobileNo"
            name="mobileNo"
            value={profileData.mobileNo}
            onChange={handleInputChange}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-blue-500"
            placeholder="Enter your mobile number"
          />
        </div>

        {/* Address */}
        <div className="space-y-2">
          <label htmlFor="address" className="block text-sm font-medium text-gray-700">
            Address
          </label>
          <textarea
            id="address"
            name="address"
            rows={3}
            value={profileData.address}
            onChange={handleInputChange}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:ring-blue-500"
            placeholder="Enter your address"
          />
        </div>

        {/* Public Profile Toggle */}
        <div className="flex items-center space-x-3">
          <input
            type="checkbox"
            id="isPublic"
            name="isPublic"
            checked={profileData.isPublic}
            onChange={handleCheckboxChange}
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

        {/* Save Button */}
        <div className="pt-4">
          <button
            type="button"
            onClick={handleSave}
            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}
