import { Building2, Users2, Landmark, GraduationCap, Heart, Users, LucideIcon } from 'lucide-react'

export type PartnerCategory = 'government' | 'ngo' | 'academic' | 'implementing' | 'community' | 'business'

export interface Partner {
  id: string
  name: string
  description: string
  logo?: string
  website?: string
  category: PartnerCategory
  details?: string[]
}

export interface CategoryInfo {
  name: string
  icon: LucideIcon
  description: string
}

export const categories: Record<PartnerCategory, CategoryInfo> = {
  government: {
    name: 'Government Partners',
    icon: Landmark,
    description: 'Municipal and government organizations working to improve urban living'
  },
  ngo: {
    name: 'NGO Partners',
    icon: Heart,
    description: 'Non-governmental organizations contributing to sustainable urban development'
  },
  academic: {
    name: 'Academic Partners',
    icon: GraduationCap,
    description: 'Educational institutions collaborating on research and innovation'
  },
  implementing: {
    name: 'Implementing Partners',
    icon: Building2,
    description: 'Organizations implementing urban development projects'
  },
  community: {
    name: 'Community Partners',
    icon: Users2,
    description: 'Local community organizations and associations'
  },
  business: {
    name: 'Business Partners',
    icon: Users,
    description: 'Private sector organizations supporting urban development'
  }
}

export const partners: Partner[] = [
  {
    id: 'teri',
    name: 'The Energy and Resources Institute (TERI)',
    description: 'Leading research institute dedicated to sustainable development',
    logo: '/assets/logos/main_teri_logo.png',
    website: 'https://www.teriin.org/cities',
    category: 'implementing',
    details: [
      'Transport and Urban Governance Division',
      'Sustainable Habitat Programme',
      'Darbari Seth Block, IHC Complex, Lodhi Road New Delhi – 110003, India',
      'Tel.: +91-11-2468 2100, Fax: +91-11-2468 2144 or 2145'
    ]
  },
  {
    id: 'unu-ehs',
    name: 'United Nations University - Institute for Environment and Human Security (UNU-EHS)',
    description: 'UN research and training institute focusing on environmental risks and sustainable development',
    category: 'implementing'
  },
  {
    id: 'gvmc',
    name: 'Greater Visakhapatnam Municipal Corporation',
    description: 'Municipal corporation responsible for the administration of Visakhapatnam city',
    category: 'government'
  },
  {
    id: 'andhra-university',
    name: 'Andhra University',
    description: 'Premier educational institution in Andhra Pradesh',
    category: 'academic'
  },
  {
    id: 'gitam',
    name: 'GITAM University',
    description: 'Leading private university in Visakhapatnam',
    category: 'academic'
  },
  {
    id: 'urban-community',
    name: 'Urban Community Development',
    description: 'Local community development organization',
    category: 'community'
  },
  {
    id: 'citizen-welfare',
    name: 'Citizen Welfare Association',
    description: 'Association working for citizen welfare and urban development',
    category: 'community'
  },
  {
    id: 'dreamstep',
    name: 'DREAMSTEP Software Innovations Pvt. Ltd.',
    description: 'A data engineering company specializing in urban development solutions',
    category: 'business'
  }
]
