import { Lightbulb, Users, Award, Megaphone } from 'lucide-react'
import type { PartnerSection } from '@/contexts/PartnerContext'

interface SectionConfig {
  title: string
  description: string
  icon: any
  section: PartnerSection
  colors: {
    bg: string
    border: string
    icon: string
    activeBg: string
    activeBorder: string
    gradient: string
  }
}

// First define a base config without the extra sections
const baseConfigs = {
  ideaspace: {
    title: 'Ideaspace',
    description: 'Share and explore innovative ideas for urban development',
    icon: Lightbulb,
    section: 'ideaspace',
    colors: {
      bg: 'bg-indigo-500/10',
      border: 'border-indigo-500/20',
      icon: 'text-indigo-600',
      activeBg: 'bg-indigo-500/20',
      activeBorder: 'border-indigo-500',
      gradient: 'from-indigo-600 to-purple-600'
    }
  },
  campaigns: {
    title: 'Campaigns',
    description: 'Participate in ongoing urban improvement campaigns',
    icon: Megaphone,
    section: 'campaigns',
    colors: {
      bg: 'bg-sky-500/10',
      border: 'border-sky-500/20',
      icon: 'text-sky-600',
      activeBg: 'bg-sky-500/20',
      activeBorder: 'border-sky-500',
      gradient: 'from-sky-600 to-cyan-600'
    }
  },
  volunteer: {
    title: 'Volunteer',
    description: 'Find volunteering opportunities in your community',
    icon: Users,
    section: 'volunteer',
    colors: {
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      icon: 'text-emerald-600',
      activeBg: 'bg-emerald-500/20',
      activeBorder: 'border-emerald-500',
      gradient: 'from-emerald-600 to-green-600'
    }
  },
  contributions: {
    title: 'My Contributions',
    description: 'Track your contributions and impact',
    icon: Award,
    section: 'contributions',
    colors: {
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/20',
      icon: 'text-rose-600',
      activeBg: 'bg-rose-500/20',
      activeBorder: 'border-rose-500',
      gradient: 'from-rose-600 to-pink-600'
    }
  },
  profile: {
    title: 'Profile',
    description: 'Manage your profile settings',
    icon: Users,
    section: 'profile',
    colors: {
      bg: 'bg-gray-500/10',
      border: 'border-gray-500/20',
      icon: 'text-gray-600',
      activeBg: 'bg-gray-500/20',
      activeBorder: 'border-gray-500',
      gradient: 'from-gray-600 to-gray-700'
    }
  },
} as const;

// Then cast the entire object
export const sectionConfigs = {
  ...baseConfigs,
  'volunteer-directory': {
    title: 'Volunteer Directory',
    description: 'Browse volunteers in your community',
    icon: Users,
    section: 'volunteer-directory',
    colors: {
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/20',
      icon: 'text-cyan-600',
      activeBg: 'bg-cyan-500/20',
      activeBorder: 'border-cyan-500',
      gradient: 'from-cyan-600 to-teal-600'
    }
  },
  'partner-directory': {
    title: 'Partner Directory',
    description: 'Explore our partners network',
    icon: Users,
    section: 'partner-directory',
    colors: {
      bg: 'bg-cyan-500/10',
      border: 'border-cyan-500/20',
      icon: 'text-cyan-600',
      activeBg: 'bg-cyan-500/20',
      activeBorder: 'border-cyan-500',
      gradient: 'from-cyan-600 to-teal-600'
    }
  },
  'data-directory': {
    title: 'Data Directory',
    description: 'Access and manage data directories',
    icon: Users,
    section: 'data-directory',
    colors: {
      bg: 'bg-teal-500/10',
      border: 'border-teal-500/20',
      icon: 'text-teal-600',
      activeBg: 'bg-teal-500/20',
      activeBorder: 'border-teal-500',
      gradient: 'from-teal-600 to-emerald-600'
    }
  },
  grievances: {
    title: 'Grievances',
    description: 'Report and manage grievances',
    icon: Users,
    section: 'grievances',
    colors: {
      bg: 'bg-red-500/10',
      border: 'border-red-500/20',
      icon: 'text-red-600',
      activeBg: 'bg-red-500/20',
      activeBorder: 'border-red-500',
      gradient: 'from-red-600 to-rose-600'
    }
  },
  services: {
    title: 'Services',
    description: 'Access and manage services',
    icon: Users,
    section: 'services',
    colors: {
      bg: 'bg-teal-500/10',
      border: 'border-teal-500/20',
      icon: 'text-teal-600',
      activeBg: 'bg-teal-500/20',
      activeBorder: 'border-teal-500',
      gradient: 'from-teal-600 to-emerald-600'
    }
  },
  payments: {
    title: 'Payments',
    description: 'Manage and track payments',
    icon: Users,
    section: 'payments',
    colors: {
      bg: 'bg-teal-500/10',
      border: 'border-teal-500/20',
      icon: 'text-teal-600',
      activeBg: 'bg-teal-500/20',
      activeBorder: 'border-teal-500',
      gradient: 'from-teal-600 to-emerald-600'
    }
  }
} as Record<PartnerSection, SectionConfig>;
