import { Snowboard } from '@/types'

export const snowboardDatabase: Snowboard[] = [
  {
    id: '1',
    name: 'Burton Learn To Ride',
    brand: 'Burton',
    price: 299,
    image: 'https://images.unsplash.com/photo-1551524164-6cf2ac5313e4?w=400&h=300&fit=crop&crop=center',
    description: 'Perfect for beginners with soft flex and easy turning.',
    purchaseUrl: 'https://www.amazon.com/s?k=burton+learn+to+ride+snowboard&ref=sr_pg_1',
    specs: {
      length: '150cm',
      flex: 'Soft',
      shape: 'Directional Twin',
      skillLevel: 'Beginner'
    }
  },
  {
    id: '2',
    name: 'K2 Standard',
    brand: 'K2',
    price: 349,
    image: 'https://images.unsplash.com/photo-1551524164-6cf2ac5313e4?w=400&h=300&fit=crop&crop=center',
    description: 'Great entry-level board with forgiving flex.',
    purchaseUrl: 'https://www.amazon.com/s?k=k2+standard+snowboard&ref=sr_pg_1',
    specs: {
      length: '152cm',
      flex: 'Soft',
      shape: 'Twin',
      skillLevel: 'Beginner'
    }
  }
]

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

  // Return top 3
  return filtered.slice(0, 3)
}
