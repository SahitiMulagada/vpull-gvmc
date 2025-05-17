// 'use server'

import { readFileSync } from 'fs'
import path from 'path'

export interface GeoFeature {
  id: string
  name: string
  nameTe?: string
  properties: any
  geometry: any
}

export interface GeoLayerData {
  id: string
  name: string
  features: GeoFeature[]
}

export async function loadGeoJsonFeatures(filePath: string): Promise<GeoFeature[]> {
  try {
    const path = filePath.startsWith('/') ? filePath : `/${filePath}`;
    
    console.log('Fetching GeoJSON from:', path);
    
    const response = await fetch(path);
    
    if (!response.ok) {
      throw new Error(`Failed to load GeoJSON: ${response.status} ${response.statusText}`);
    }
    
    const geoJson = await response.json();
    
    return geoJson.features.map((feature: any) => ({
      id: feature.id || feature.properties.id || `feature-${Math.random()}`,
      name: feature.properties.name || '',
      nameTe: feature.properties.nameTe,
      properties: feature.properties,
      geometry: feature.geometry
    }));
  } catch (error) {
    console.error('Error loading GeoJSON:', error);
    return [];
  }
}
