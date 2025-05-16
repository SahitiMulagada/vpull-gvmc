export function generateStaticParams() {
  // Return expected partner IDs plus empty case
  return [
    { prtnr_id: [] }, // matches /get-involved/partners/profile
    { prtnr_id: ['1'] }, // matches /get-involved/partners/profile/1
    { prtnr_id: ['2'] },
    // other IDs...
  ]
}

export default function PartnerProfile({ params }) {
  // Check if params.prtnr_id exists and handle accordingly
  // ...
} 