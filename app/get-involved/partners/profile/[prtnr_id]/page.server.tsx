// Sample partner profiles - just for path generation
const partnerProfiles = {
  'prtnr_001': {},
  'prtnr_002': {},
  'prtnr_005': {}
}

export function generateStaticParams() {
  // Return all partner IDs that should be pre-rendered
  return Object.keys(partnerProfiles).map(id => ({ prtnr_id: id }))
}

// Re-export the client component
export { default } from './page' 