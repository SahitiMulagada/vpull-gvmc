// This is a server component that generates static paths
export async function generateStaticParams() {
  // TODO: Replace this with your actual event IDs from your data source
  // For now, we'll generate paths for events with IDs 1-10 as an example
  const eventIds = Array.from({ length: 10 }, (_, i) => (i + 1).toString());

  return eventIds.map((id) => ({
    id: id,
  }));
}

// Re-export the client component
export { default } from './page';
