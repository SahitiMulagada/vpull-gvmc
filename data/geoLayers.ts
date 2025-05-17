export const geoLayers = {
  STATE: {
    name: 'AP State Boundary',
    expandable: false,
    path: '/assets/shapefiles/geojson/ap_states.geojson',
    style: {
      color: '#2563eb',
      weight: 2,
      opacity: 1,
      fillOpacity: 0.1
    }
  },
  DISTRICTS: {
    name: 'AP Districts Boundary',
    expandable: true,
    path: '/assets/shapefiles/geojson/districts.geojson',
    style: {
      color: '#2563eb',
      weight: 2,
      opacity: 1,
      fillOpacity: 0.1
    }
  },
  GVMC: {
    name: 'GVMC Boundary',
    expandable: false,
    path: '/assets/shapefiles/geojson/gvmc.geojson',
    style: {
      color: '#1d4ed8',
      weight: 3,
      opacity: 1,
      fillOpacity: 0.15,
      dashArray: ''
    }
  },
  VisakaUrbanZones: {
    name: 'Visaka Urban Zones',
    expandable: true,
    path: '/assets/shapefiles/geojson/gvmc_zones.geojson',
    style: {
      color: '#16a34a',
      weight: 2,
      opacity: 1,
      fillOpacity: 0.1
    }
  },
  FloodHotspots: {
    name: 'Flood Hotspots',
    expandable: false,
    path: '/assets/shapefiles/geojson/Flood_hotspots.geojson',
    style: {
      color: '#dc2626',
      weight: 2,
      opacity: 1,
      fillOpacity: 0.1
    }
  }
} as const;

export type GeoLayerKey = keyof typeof geoLayers;
