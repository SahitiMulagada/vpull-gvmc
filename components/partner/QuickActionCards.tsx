'use client'

import { useRouter, usePathname } from 'next/navigation'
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
import { useState, useEffect } from 'react'
import { DirectoryContent } from './DirectoryContent'

interface DirectoryState {
  volunteer: boolean;
  partner: boolean;
  data: boolean;
}

export function QuickActionCards() {
  const pathname = usePathname();
  const [activeDirectories, setActiveDirectories] = useState<DirectoryState>({
    volunteer: false,
    partner: false,
    data: false
  });
  const [selectedDirectory, setSelectedDirectory] = useState<keyof DirectoryState | null>(null);

  // Determine active card based on current path
  const isActive = (path: string) => pathname.includes(path);

  const toggleDirectory = (key: keyof DirectoryState) => {
    // If clicking the same directory, toggle it off
    if (selectedDirectory === key) {
      setSelectedDirectory(null);
      setActiveDirectories(prev => ({
        volunteer: false,
        partner: false,
        data: false
      }));
    } else {
      // Select new directory
      setSelectedDirectory(key);
      setActiveDirectories({
        volunteer: key === 'volunteer',
        partner: key === 'partner',
        data: key === 'data'
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Main Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          href="/partners/contributions"
          className={cn(
            "group block p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
            isActive('contributions') 
              ? "bg-white border-2 border-blue-500 shadow-blue-100"
              : "bg-gradient-to-br from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700"
          )}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className={cn(
              "text-lg font-semibold",
              isActive('contributions') ? "text-blue-500" : "text-white"
            )}>
              My Contributions
            </h3>
            <Award className={cn(
              "h-6 w-6 transform group-hover:scale-110 transition-transform",
              isActive('contributions') ? "text-blue-500" : "text-white"
            )} />
          </div>
          <p className={isActive('contributions') ? "text-blue-600/70" : "text-blue-100"}>
            Track and manage your contributions to the community
          </p>
        </Link>

        <Link
          href="/partners/ideaspace"
          className={cn(
            "group block p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
            isActive('ideaspace') 
              ? "bg-white border-2 border-yellow-500 shadow-yellow-100"
              : "bg-gradient-to-br from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600"
          )}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className={cn(
              "text-lg font-semibold",
              isActive('ideaspace') ? "text-yellow-500" : "text-white"
            )}>
              Ideaspace
            </h3>
            <Lightbulb className={cn(
              "h-6 w-6 transform group-hover:scale-110 transition-transform",
              isActive('ideaspace') ? "text-yellow-500" : "text-white"
            )} />
          </div>
          <p className={isActive('ideaspace') ? "text-yellow-600/70" : "text-yellow-100"}>
            Share and explore innovative ideas for urban development
          </p>
        </Link>

        <Link
          href="/partners/campaigns"
          className={cn(
            "group block p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
            isActive('campaigns') 
              ? "bg-white border-2 border-purple-500 shadow-purple-100"
              : "bg-gradient-to-br from-purple-400 to-pink-500 hover:from-purple-500 hover:to-pink-600"
          )}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className={cn(
              "text-lg font-semibold",
              isActive('campaigns') ? "text-purple-500" : "text-white"
            )}>
              Campaigns
            </h3>
            <Megaphone className={cn(
              "h-6 w-6 transform group-hover:scale-110 transition-transform",
              isActive('campaigns') ? "text-purple-500" : "text-white"
            )} />
          </div>
          <p className={isActive('campaigns') ? "text-purple-600/70" : "text-purple-100"}>
            View and participate in ongoing community campaigns
          </p>
        </Link>

        <Link
          href="/partners/volunteer-options"
          className={cn(
            "group block p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
            isActive('volunteer-options') 
              ? "bg-white border-2 border-green-500 shadow-green-100"
              : "bg-gradient-to-br from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600"
          )}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className={cn(
              "text-lg font-semibold",
              isActive('volunteer-options') ? "text-green-500" : "text-white"
            )}>
              Volunteer Options
            </h3>
            <Users className={cn(
              "h-6 w-6 transform group-hover:scale-110 transition-transform",
              isActive('volunteer-options') ? "text-green-500" : "text-white"
            )} />
          </div>
          <p className={isActive('volunteer-options') ? "text-green-600/70" : "text-green-100"}>
            Find opportunities to volunteer and make a difference
          </p>
        </Link>
      </div>

      {/* Directory Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
           href="/partners/volunteer-directory"
          className={cn(
            "group flex items-center justify-between p-4 rounded-lg shadow-lg transition-all duration-300",
            "bg-gradient-to-r from-blue-400 to-cyan-500 hover:from-blue-500 hover:to-cyan-600",
            "transform hover:-translate-y-1 border-2",
            activeDirectories.volunteer 
              ? "ring-4 ring-blue-200 shadow-xl scale-[1.02] font-bold border-blue-300" 
              : "border-transparent"
          )}
        >
          <h3 className="text-lg font-semibold text-white">Volunteer Directory</h3>
          <UsersRound className="h-6 w-6 text-white transform group-hover:rotate-12 transition-transform" />
        </Link>

        <Link
           href="/partners/partner-directory"
          className={cn(
            "group flex items-center justify-between p-4 rounded-lg shadow-lg transition-all duration-300",
            "bg-gradient-to-r from-indigo-400 to-violet-500 hover:from-indigo-500 hover:to-violet-600",
            "transform hover:-translate-y-1 border-2",
            activeDirectories.partner 
              ? "ring-4 ring-indigo-200 shadow-xl scale-[1.02] font-bold border-indigo-300" 
              : "border-transparent"
          )}
        >
          <h3 className="text-lg font-semibold text-white">Partner Directory</h3>
          <Building2 className="h-6 w-6 text-white transform group-hover:rotate-12 transition-transform" />
        </Link>

        <Link
           href="/partners/data-directory"
          className={cn(
            "group flex items-center justify-between p-4 rounded-lg shadow-lg transition-all duration-300",
            "bg-gradient-to-r from-fuchsia-400 to-pink-500 hover:from-fuchsia-500 hover:to-pink-600",
            "transform hover:-translate-y-1 border-2",
            activeDirectories.data 
              ? "ring-4 ring-pink-200 shadow-xl scale-[1.02] font-bold border-pink-300" 
              : "border-transparent"
          )}
        >
          <h3 className="text-lg font-semibold text-white">Data Directory</h3>
          <Database className="h-6 w-6 text-white transform group-hover:rotate-12 transition-transform" />
        </Link>
      </div>

      {/* Directory Content */}
      <div className="relative">
        {selectedDirectory && (
          <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 to-transparent h-8 -top-8" />
        )}
        
        {selectedDirectory === 'volunteer' && (
          <div className="mt-8 transform transition-all duration-300 ease-in-out animate-fadeIn">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-blue-200">
              <DirectoryContent type="volunteer" />
            </div>
          </div>
        )}

        {selectedDirectory === 'partner' && (
          <div className="mt-8 transform transition-all duration-300 ease-in-out animate-fadeIn">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-indigo-200">
              <DirectoryContent type="partner" />
            </div>
          </div>
        )}

        {selectedDirectory === 'data' && (
          <div className="mt-8 transform transition-all duration-300 ease-in-out animate-fadeIn">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-pink-200">
              <DirectoryContent type="data" />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}