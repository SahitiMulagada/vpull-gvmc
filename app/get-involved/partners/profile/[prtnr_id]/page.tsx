import PartnerProfile from '@/components/partners/PartnerProfile'

// Sample partner profiles - replace with actual data source
const partnerProfiles = {
  'prtnr_001': {
    name: 'Tech Innovations Ltd',
    partnerNo: 'BPS001',
    category: 'Business/Private Sector',
    logo: '/logos/tech-innovations.png',
    description: 'Leading technology solutions provider specializing in smart city solutions and urban development technologies.',
    website: 'https://techinnovations.com',
    email: 'contact@techinnovations.com',
    phone: '+91 891 234 5678',
    address: 'Tech Hub, IT SEZ, Rushikonda, Visakhapatnam - 530045',
    projects: [
      'Smart Traffic Management System',
      'Urban Data Analytics Platform',
      'Citizen Engagement Portal'
    ],
    achievements: [
      'Best Smart City Solution Provider 2024',
      'ISO 9001:2015 Certified',
      'Successfully implemented solutions in 5 cities'
    ]
  },
  'prtnr_002': {
    name: 'DREAMSTEP Software Innovations Pvt. Ltd.',
    partnerNo: 'BPS002',
    category: 'Business/Private Sector',
    logo: '/logos/dreamstep.png',
    description: 'A data engineering company specializing in urban data analytics and smart city solutions.',
    website: 'https://dreamstep.com',
    email: 'contact@dreamstep.com',
    phone: '+91 891 234 5679',
    address: 'Dreamstep Tower, IT Park, Madhurawada, Visakhapatnam - 530048',
    projects: [
      'Urban Living Lab Data Platform',
      'City Analytics Dashboard',
      'Community Engagement Tools'
    ],
    achievements: [
      'Leading Data Engineering Company 2024',
      'ISO 27001 Certified',
      'Successfully delivered 20+ urban development projects'
    ]
  },
  'prtnr_005': {
    name: 'GVMC',
    partnerNo: 'GOV001',
    category: 'Government',
    logo: '/assets/logos/gvmc.png',
    description: 'Greater Visakhapatnam Municipal Corporation - The governing civic body of Visakhapatnam.',
    website: 'https://gvmc.gov.in',
    email: 'commissioner@gvmc.gov.in',
    phone: '+91 891 2746300',
    address: 'GVMC Building, Tenneti Park Road, Visakhapatnam - 530002',
    projects: [
      'Smart City Mission Implementation',
      'Urban Infrastructure Development',
      'Sustainable Development Goals'
    ],
    achievements: [
      'Best Municipal Corporation 2023',
      'Smart City Award 2024',
      'Excellence in Urban Governance'
    ]
  }
}

export function generateStaticParams() {
  // Return all partner IDs that should be pre-rendered
  return Object.keys(partnerProfiles).map(id => ({ 
    prtnr_id: id 
  }))
}

export default function PartnerProfilePage({ params }) {
  // Get the partner data
  const partner = partnerProfiles[params.prtnr_id]
  
  // Render the client component with the partner data
  return <PartnerProfile partner={partner} />
}
