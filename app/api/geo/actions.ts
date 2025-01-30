'use server'

import { readFileSync } from 'node:fs'
import path from 'node:path'

export interface GeoFeature {
  id: string
  name: string
  nameTe?: string
  properties: any
}

export interface GeoLayerData {
  id: string
  name: string
  features: GeoFeature[]
}

export async function loadGeoJsonFeatures(filePath: string): Promise<GeoFeature[]> {
  try {
    const absolutePath = path.join(process.cwd(), 'public', filePath)
    const fileContent = readFileSync(absolutePath, 'utf-8')
    const geoJson = JSON.parse(fileContent)
    
    return geoJson.features.map((feature: any) => ({
      id: feature.id || feature.properties.id || `feature-${Math.random()}`,
      name: feature.properties.name || '',
      nameTe: feature.properties.nameTe,
      properties: feature.properties,
      geometry: feature.geometry
    }))
  } catch (error) {
    console.error('Error loading GeoJSON:', error)
    return []
  }
}
