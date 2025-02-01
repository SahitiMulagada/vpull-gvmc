'use client'

import { useRouter } from 'next/navigation'
import { usePartner } from '../../contexts/PartnerContext'
import { cn } from '@/lib/utils'
import { 
  Lightbulb, 
  Users, 
  Award, 
  Megaphone, 
  UsersRound, 
  Building2, 
  Database 
} from 'lucide-react'
import type { PartnerSection } from '@/contexts/PartnerContext'
import Link from 'next/link'
import { useState } from 'react'
import { DirectoryContent } from './DirectoryContent'

interface DirectoryState {
  volunteer: boolean;
  partner: boolean;
  data: boolean;
}

export function QuickActionCards() {
  const [activeDirectories, setActiveDirectories] = useState<DirectoryState>({
    volunteer: false,
    partner: false,
    data: false
  });

  const toggleDirectory = (key: keyof DirectoryState) => {
    setActiveDirectories(prev => ({
      volunteer: key === 'volunteer' ? !prev.volunteer : false,
      partner: key === 'partner' ? !prev.partner : false,
      data: key === 'data' ? !prev.data : false
    }));
  };

  return (
    <div className="space-y-6">
      {/* Main Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          href="/partners/contributions"
          className="group block p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">My Contributions</h3>
            <Award className="h-6 w-6 text-white transform group-hover:scale-110 transition-transform" />
          </div>
          <p className="text-blue-100">Track and manage your contributions to the community</p>
        </Link>

        <Link
          href="/partners/ideaspace"
          className="group block p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Ideaspace</h3>
            <Lightbulb className="h-6 w-6 text-white transform group-hover:scale-110 transition-transform" />
          </div>
          <p className="text-yellow-100">Share and explore innovative ideas for urban development</p>
        </Link>

        <Link
          href="/partners/campaigns"
          className="group block p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-purple-400 to-pink-500 hover:from-purple-500 hover:to-pink-600"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Campaigns</h3>
            <Megaphone className="h-6 w-6 text-white transform group-hover:scale-110 transition-transform" />
          </div>
          <p className="text-purple-100">View and participate in ongoing community campaigns</p>
        </Link>

        <Link
          href="/partners/volunteer"
          className="group block p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-gradient-to-br from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Volunteer Options</h3>
            <Users className="h-6 w-6 text-white transform group-hover:scale-110 transition-transform" />
          </div>
          <p className="text-green-100">Find opportunities to volunteer and make a difference</p>
        </Link>
      </div>

      {/* Directory Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          onClick={() => toggleDirectory('volunteer')}
          className={cn(
            "group flex items-center justify-between p-4 rounded-lg shadow-lg transition-all duration-300",
            "bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600",
            "transform hover:-translate-y-1",
            activeDirectories.volunteer && "ring-2 ring-white ring-offset-2 ring-offset-blue-100"
          )}
        >
          <h3 className="text-lg font-semibold text-white">Volunteer Directory</h3>
          <UsersRound className="h-6 w-6 text-white transform group-hover:rotate-12 transition-transform" />
        </button>

        <button
          onClick={() => toggleDirectory('partner')}
          className={cn(
            "group flex items-center justify-between p-4 rounded-lg shadow-lg transition-all duration-300",
            "bg-gradient-to-r from-indigo-400 to-violet-500 hover:from-indigo-500 hover:to-violet-600",
            "transform hover:-translate-y-1",
            activeDirectories.partner && "ring-2 ring-white ring-offset-2 ring-offset-indigo-100"
          )}
        >
          <h3 className="text-lg font-semibold text-white">Partner Directory</h3>
          <Building2 className="h-6 w-6 text-white transform group-hover:rotate-12 transition-transform" />
        </button>

        <button
          onClick={() => toggleDirectory('data')}
          className={cn(
            "group flex items-center justify-between p-4 rounded-lg shadow-lg transition-all duration-300",
            "bg-gradient-to-r from-fuchsia-400 to-pink-500 hover:from-fuchsia-500 hover:to-pink-600",
            "transform hover:-translate-y-1",
            activeDirectories.data && "ring-2 ring-white ring-offset-2 ring-offset-pink-100"
          )}
        >
          <h3 className="text-lg font-semibold text-white">Data Directory</h3>
          <Database className="h-6 w-6 text-white transform group-hover:rotate-12 transition-transform" />
        </button>
      </div>

      {/* Directory Content */}
      <div className="relative">
        {(activeDirectories.volunteer || activeDirectories.partner || activeDirectories.data) && (
          <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 to-transparent h-8 -top-8" />
        )}
        
        {activeDirectories.volunteer && (
          <div className="mt-8 transform transition-all duration-300 ease-in-out animate-fadeIn">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <DirectoryContent type="volunteer" />
            </div>
          </div>
        )}

        {activeDirectories.partner && (
          <div className="mt-8 transform transition-all duration-300 ease-in-out animate-fadeIn">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <DirectoryContent type="partner" />
            </div>
          </div>
        )}

        {activeDirectories.data && (
          <div className="mt-8 transform transition-all duration-300 ease-in-out animate-fadeIn">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <DirectoryContent type="data" />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}