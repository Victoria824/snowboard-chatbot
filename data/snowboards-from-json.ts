import { Snowboard } from '@/types'
import mockDataset from './mock-dataset.json'

// Convert JSON data to match our TypeScript interface
export const snowboardDatabase: Snowboard[] = mockDataset.snowboards.map((board: any) => ({
  id: board.id,
  name: board.name,
  brand: board.brand,
  price: board.price,
  image: board.image,
  description: board.description,
  purchaseUrl: board.purchaseUrl,
  specs: {
    length: board.specs.length,
    flex: board.specs.flex,
    shape: board.specs.shape,
    skillLevel: board.specs.skillLevel
  },
  detailedSpecs: board.detailedSpecs ? {
    camber: board.detailedSpecs.camber,
    width: board.detailedSpecs.width,
    weight: board.detailedSpecs.weight,
    sidecut: board.detailedSpecs.sidecut,
    stance: board.detailedSpecs.stance,
    core: board.detailedSpecs.core,
    base: board.detailedSpecs.base,
    edges: board.detailedSpecs.edges,
    bindingCompatibility: board.detailedSpecs.bindingCompatibility
  } : undefined,
  features: board.features,
  terrain: board.terrain,
  ridingStyle: board.ridingStyle
}))

export function getRecommendations(preferences: {
  skillLevel?: string
  ridingStyle?: string
  budget?: { min: number; max: number }
  height?: number
  weight?: number
}): Snowboard[] {
  let filtered = [...snowboardDatabase]

  // Filter by skill level
  if (preferences.skillLevel) {
    filtered = filtered.filter(board => 
      board.specs.skillLevel.toLowerCase() === preferences.skillLevel?.toLowerCase()
    )
  }

  // Filter by budget
  if (preferences.budget) {
    filtered = filtered.filter(board => 
      board.price >= preferences.budget!.min && 
      board.price <= preferences.budget!.max
    )
  }

  // Filter by riding style (simplified)
  if (preferences.ridingStyle) {
    const style = preferences.ridingStyle.toLowerCase()
    if (style.includes('freestyle')) {
      filtered = filtered.filter(board => 
        board.specs.shape.includes('Twin') || 
        board.name.toLowerCase().includes('freestyle') ||
        board.name.toLowerCase().includes('park')
      )
    } else if (style.includes('freeride') || style.includes('powder')) {
      filtered = filtered.filter(board => 
        board.specs.shape.includes('Directional') ||
        board.name.toLowerCase().includes('mountain') ||
        board.name.toLowerCase().includes('flagship')
      )
    }
  }

  // Sort by price (ascending) and return top 3
  return filtered
    .sort((a, b) => a.price - b.price)
    .slice(0, 3)
}
