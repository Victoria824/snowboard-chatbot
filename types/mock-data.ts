export interface MockSnowboard {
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
}

export interface ConversationTemplate {
  id: string
  message: string
  keywords: string[]
}

export interface RecommendationRules {
  [key: string]: {
    flex?: string[]
    priceRange?: [number, number]
    terrain?: string[]
    shape?: string[]
  }
}

export interface MockDataset {
  snowboards: MockSnowboard[]
  conversationTemplates: ConversationTemplate[]
  recommendationRules: RecommendationRules
}

export interface UserProfile {
  id: string
  name: string
  age: number
  height: number
  weight: number
  skillLevel: 'beginner' | 'intermediate' | 'advanced' | 'expert'
  ridingStyle: 'freestyle' | 'freeride' | 'all-mountain' | 'powder'
  budget: {
    min: number
    max: number
  }
  preferences: {
    terrain: string[]
    brands: string[]
    colors: string[]
  }
  conversationHistory: ConversationHistory[]
}

export interface ConversationHistory {
  timestamp: string
  message: string
  response: string
  recommendations: MockSnowboard[]
}

export interface Brand {
  name: string
  country: string
  founded: number
  specialty: string
  priceRange: string
  website: string
}

export interface TerrainType {
  name: string
  description: string
  difficulty: string
  boardRequirements: string
}

export interface SizeGuide {
  heightRanges: HeightRange[]
  weightConsiderations: WeightConsideration[]
}

export interface HeightRange {
  minHeight: number
  maxHeight: number
  boardLengths: string[]
  description: string
}

export interface WeightConsideration {
  weightRange: string
  recommendation: string
  reason: string
}

export interface ConversationFlow {
  steps: ConversationStep[]
}

export interface ConversationStep {
  step: number
  name: string
  question: string
  options?: string[]
  inputType: 'text' | 'select' | 'display'
  nextStep: string
}

export interface Analytics {
  totalUsers: number
  conversationsCompleted: number
  recommendationsGiven: number
  mostPopularBoards: PopularBoard[]
  skillLevelDistribution: Record<string, number>
  ridingStyleDistribution: Record<string, number>
}

export interface PopularBoard {
  boardId: string
  name: string
  recommendationCount: number
}

export interface CompleteMockDataset {
  snowboards: MockSnowboard[]
  userProfiles: UserProfile[]
  conversationTemplates: ConversationTemplate[]
  recommendationRules: RecommendationRules
  brands: Brand[]
  terrainTypes: TerrainType[]
  sizeGuide: SizeGuide
  conversationFlow: ConversationFlow
  analytics: Analytics
}
