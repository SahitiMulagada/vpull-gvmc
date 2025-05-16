import IdeaDetailClient from '@/components/partners/IdeaDetailClient'

// Sample idea data - replace with your actual data source
const ideasData = {
  '1': { 
    id: '1',
    title: 'Smart Street Lighting System',
    // your other idea properties
  },
  '2': { 
    id: '2',
    title: 'Community Recycling Centers',
    // your other idea properties
  },
  '3': { 
    id: '3',
    title: 'Urban Farming Initiative',
    // your other idea properties
  }
  // Add all other ideas that need to be pre-rendered
}

export function generateStaticParams() {
  // Return all idea IDs that should be pre-rendered
  return Object.keys(ideasData).map(id => ({ 
    id 
  }))
}

export default function IdeaDetailPage({ params }) {
  // Get the idea data
  const idea = ideasData[params.id]
  
  // Render the client component with the idea data
  return <IdeaDetailClient idea={idea} />
}
