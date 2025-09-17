import { MockDataset, MockSnowboard, RecommendationRules } from '@/types/mock-data'

// Load the simplified mock dataset
export function loadMockData(): MockDataset {
  // In a real app, you would import from the JSON file
  // For now, we'll return the data from our existing snowboards.ts
  return {
    snowboards: [],
    conversationTemplates: [],
    recommendationRules: {}
  }
}

// Filter snowboards based on user preferences
export function filterSnowboards(
  snowboards: MockSnowboard[],
  preferences: {
    skillLevel?: string
    ridingStyle?: string
    budget?: { min: number; max: number }
    height?: number
    weight?: number
  }
): MockSnowboard[] {
  let filtered = [...snowboards]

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

  // Filter by riding style
  if (preferences.ridingStyle) {
    const style = preferences.ridingStyle.toLowerCase()
    if (style.includes('freestyle')) {
      filtered = filtered.filter(board => 
        board.specs.shape.includes('Twin')
      )
    } else if (style.includes('freeride') || style.includes('powder')) {
      filtered = filtered.filter(board => 
        board.specs.shape.includes('Directional')
      )
    }
  }

  // Sort by price and return top 3
  return filtered
    .sort((a, b) => a.price - b.price)
    .slice(0, 3)
}

// Get conversation template by ID
export function getConversationTemplate(
  templates: any[],
  templateId: string
): any | null {
  return templates.find(template => template.id === templateId) || null
}

// Get recommendation rules for a skill level
export function getRecommendationRules(
  rules: RecommendationRules,
  skillLevel: string
): any {
  return rules[skillLevel] || {}
}

// Calculate board length recommendation based on height
export function calculateBoardLength(height: number): string {
  if (height < 150) return '140-148cm'
  if (height < 165) return '148-158cm'
  if (height < 180) return '155-165cm'
  return '160-170cm'
}

// Get boards by price range
export function getBoardsByPriceRange(
  snowboards: MockSnowboard[],
  minPrice: number,
  maxPrice: number
): MockSnowboard[] {
  return snowboards.filter(board => 
    board.price >= minPrice && board.price <= maxPrice
  )
}

// Get boards by brand
export function getBoardsByBrand(
  snowboards: MockSnowboard[],
  brand: string
): MockSnowboard[] {
  return snowboards.filter(board => 
    board.brand.toLowerCase().includes(brand.toLowerCase())
  )
}

// Get random recommendation
export function getRandomRecommendation(
  snowboards: MockSnowboard[]
): MockSnowboard {
  const randomIndex = Math.floor(Math.random() * snowboards.length)
  return snowboards[randomIndex]
}

// Search boards by name or description
export function searchBoards(
  snowboards: MockSnowboard[],
  query: string
): MockSnowboard[] {
  const lowercaseQuery = query.toLowerCase()
  return snowboards.filter(board => 
    board.name.toLowerCase().includes(lowercaseQuery) ||
    board.brand.toLowerCase().includes(lowercaseQuery) ||
    board.description.toLowerCase().includes(lowercaseQuery)
  )
}

// Get boards by skill level
export function getBoardsBySkillLevel(
  snowboards: MockSnowboard[],
  skillLevel: string
): MockSnowboard[] {
  return snowboards.filter(board => 
    board.specs.skillLevel.toLowerCase() === skillLevel.toLowerCase()
  )
}

// Get boards by flex rating
export function getBoardsByFlex(
  snowboards: MockSnowboard[],
  flex: string
): MockSnowboard[] {
  return snowboards.filter(board => 
    board.specs.flex.toLowerCase() === flex.toLowerCase()
  )
}

// Get boards by shape
export function getBoardsByShape(
  snowboards: MockSnowboard[],
  shape: string
): MockSnowboard[] {
  return snowboards.filter(board => 
    board.specs.shape.toLowerCase().includes(shape.toLowerCase())
  )
}
