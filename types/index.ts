export interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

export interface Snowboard {
  id: string
  name: string
  brand: string
  price: number
  image: string
  description: string
  purchaseUrl: string
  specs: {
    length: string
    flex: string
    shape: string
    skillLevel: string
  }
  detailedSpecs?: {
    camber: string
    width: string
    weight: string
    sidecut: string
    stance: string
    core: string
    base: string
    edges: string
    bindingCompatibility: string
  }
  features?: string[]
  terrain?: string[]
  ridingStyle?: string[]
}

export interface UserPreferences {
  skillLevel?: 'beginner' | 'intermediate' | 'advanced' | 'expert'
  ridingStyle?: 'freestyle' | 'freeride' | 'all-mountain' | 'powder'
  height?: number
  weight?: number
  budget?: {
    min: number
    max: number
  }
}
