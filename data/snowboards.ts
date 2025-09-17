import { Snowboard } from '@/types'

export const snowboardDatabase: Snowboard[] = [
  // Beginner boards
  {
    id: '1',
    name: 'Burton Learn To Ride',
    brand: 'Burton',
    price: 299,
    image: 'https://images.unsplash.com/photo-1551524164-6cf2ac5313e4?w=400&h=300&fit=crop&crop=center',
    description: 'Perfect for beginners with soft flex and easy turning. Features a flat-to-rocker profile for stability and confidence building.',
    purchaseUrl: 'https://www.amazon.com/s?k=burton+learn+to+ride+snowboard&ref=sr_pg_1',
    specs: {
      length: '150cm',
      flex: 'Soft',
      shape: 'Directional Twin',
      skillLevel: 'Beginner'
    },
    detailedSpecs: {
      camber: 'Flat-to-Rocker',
      width: 'Regular',
      weight: '2.8kg',
      sidecut: '8.5m',
      stance: 'Adjustable',
      core: 'Poplar',
      base: 'Extruded',
      edges: 'Steel',
      bindingCompatibility: 'Burton EST, Re:Flex, Channel'
    },
    features: [
      'Forgiving flex pattern for easy learning',
      'Flat-to-rocker profile for stability',
      'Durable construction for beginners',
      'Easy edge-to-edge transitions'
    ],
    terrain: ['Groomers', 'Beginner slopes'],
    ridingStyle: ['Learning', 'All-mountain']
  },
  {
    id: '2',
    name: 'K2 Standard',
    brand: 'K2',
    price: 349,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center',
    description: 'Great entry-level board with forgiving flex and easy-to-ride camber profile. Perfect for progressing riders.',
    purchaseUrl: 'https://www.rei.com/search?q=k2+standard+snowboard',
    specs: {
      length: '152cm',
      flex: 'Soft',
      shape: 'Twin',
      skillLevel: 'Beginner'
    },
    detailedSpecs: {
      camber: 'Rocker',
      width: 'Regular',
      weight: '2.9kg',
      sidecut: '8.2m',
      stance: 'Adjustable',
      core: 'Aspen',
      base: 'Extruded',
      edges: 'Steel',
      bindingCompatibility: '2x4, 4x4'
    },
    features: [
      'Easy turn initiation',
      'Stable at speed',
      'Forgiving edge hold',
      'Lightweight construction'
    ],
    terrain: ['Groomers', 'Park'],
    ridingStyle: ['Freestyle', 'All-mountain']
  },
  {
    id: '3',
    name: 'Rossignol Circuit',
    brand: 'Rossignol',
    price: 279,
    image: 'https://images.unsplash.com/photo-1551524164-6cf2ac5313e4?w=400&h=300&fit=crop&crop=center',
    description: 'Affordable beginner board with soft flex and rocker profile for easy turning and confidence building.',
    purchaseUrl: 'https://www.amazon.com/s?k=rossignol+circuit+snowboard&ref=sr_pg_1',
    specs: {
      length: '148cm',
      flex: 'Soft',
      shape: 'Directional',
      skillLevel: 'Beginner'
    },
    detailedSpecs: {
      camber: 'Rocker',
      width: 'Regular',
      weight: '2.7kg',
      sidecut: '8.0m',
      stance: 'Adjustable',
      core: 'Poplar',
      base: 'Extruded',
      edges: 'Steel',
      bindingCompatibility: '2x4, 4x4'
    },
    features: [
      'Budget-friendly',
      'Easy to control',
      'Stable platform',
      'Good edge hold'
    ],
    terrain: ['Groomers'],
    ridingStyle: ['All-mountain']
  },

  // Intermediate boards
  {
    id: '4',
    name: 'Capita DOA',
    brand: 'Capita',
    price: 549,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center',
    description: 'Versatile all-mountain board perfect for intermediate riders. Great for park and groomers with excellent pop and stability.',
    purchaseUrl: 'https://www.evo.com/snowboards/capita/doa-snowboard',
    specs: {
      length: '155cm',
      flex: 'Medium',
      shape: 'True Twin',
      skillLevel: 'Intermediate'
    },
    detailedSpecs: {
      camber: 'Hybrid',
      width: 'Regular',
      weight: '3.1kg',
      sidecut: '8.3m',
      stance: 'Adjustable',
      core: 'Poplar/Ash',
      base: 'Sintered',
      edges: 'Steel',
      bindingCompatibility: '2x4, 4x4'
    },
    features: [
      'True twin shape',
      'Excellent pop',
      'Stable at speed',
      'Great for tricks'
    ],
    terrain: ['Park', 'Groomers', 'All-mountain'],
    ridingStyle: ['Freestyle', 'All-mountain']
  },
  {
    id: '5',
    name: 'Burton Custom',
    brand: 'Burton',
    price: 599,
    image: 'https://images.unsplash.com/photo-1551524164-6cf2ac5313e4?w=400&h=300&fit=crop&crop=center',
    description: 'Iconic all-mountain board with perfect balance of stability and playfulness. A true classic for intermediate to advanced riders.',
    purchaseUrl: 'https://www.burton.com/us/en/p/custom-snowboard/W22-1000000001.html',
    specs: {
      length: '157cm',
      flex: 'Medium',
      shape: 'Directional Twin',
      skillLevel: 'Intermediate'
    },
    detailedSpecs: {
      camber: 'Camber',
      width: 'Regular',
      weight: '3.2kg',
      sidecut: '8.4m',
      stance: 'Adjustable',
      core: 'Poplar',
      base: 'Sintered',
      edges: 'Steel',
      bindingCompatibility: 'Burton EST, Re:Flex, Channel'
    },
    features: [
      'Proven design',
      'Versatile performance',
      'Excellent edge hold',
      'Great for all terrain'
    ],
    terrain: ['All-mountain', 'Groomers', 'Powder'],
    ridingStyle: ['All-mountain', 'Freeride']
  },
  {
    id: '6',
    name: 'Lib Tech Box Knife',
    brand: 'Lib Tech',
    price: 529,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center',
    description: 'Park-focused board with medium flex and true twin shape for freestyle riding. Perfect for rails, jumps, and tricks.',
    purchaseUrl: 'https://www.lib-tech.com/snowboards/box-knife/',
    specs: {
      length: '153cm',
      flex: 'Medium',
      shape: 'True Twin',
      skillLevel: 'Intermediate'
    },
    detailedSpecs: {
      camber: 'C2',
      width: 'Regular',
      weight: '3.0kg',
      sidecut: '8.1m',
      stance: 'Adjustable',
      core: 'Poplar',
      base: 'Sintered',
      edges: 'Magne-traction',
      bindingCompatibility: '2x4, 4x4'
    },
    features: [
      'Magne-traction edges',
      'True twin shape',
      'Park optimized',
      'Durable construction'
    ],
    terrain: ['Park', 'Groomers'],
    ridingStyle: ['Freestyle']
  },

  // Advanced boards
  {
    id: '7',
    name: 'Jones Mountain Twin',
    brand: 'Jones',
    price: 649,
    image: 'https://images.unsplash.com/photo-1551524164-6cf2ac5313e4?w=400&h=300&fit=crop&crop=center',
    description: 'High-performance all-mountain board for advanced riders. Excellent in powder and on groomers with eco-friendly construction.',
    purchaseUrl: 'https://www.jonessnowboards.com/snowboards/mountain-twin/',
    specs: {
      length: '158cm',
      flex: 'Medium-Stiff',
      shape: 'Directional Twin',
      skillLevel: 'Advanced'
    },
    detailedSpecs: {
      camber: 'Camber',
      width: 'Regular',
      weight: '3.3kg',
      sidecut: '8.6m',
      stance: 'Adjustable',
      core: 'Poplar/Bamboo',
      base: 'Sintered',
      edges: 'Steel',
      bindingCompatibility: '2x4, 4x4'
    },
    features: [
      'Eco-friendly materials',
      'Excellent powder float',
      'Stable at high speeds',
      'Great edge hold'
    ],
    terrain: ['All-mountain', 'Powder', 'Backcountry'],
    ridingStyle: ['Freeride', 'All-mountain']
  },
  {
    id: '8',
    name: 'Never Summer Proto Synthesis',
    brand: 'Never Summer',
    price: 699,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center',
    description: 'Premium all-mountain board with hybrid camber and carbon fiber construction. Built for advanced riders who demand performance.',
    purchaseUrl: 'https://www.neversummer.com/snowboards/proto-synthesis/',
    specs: {
      length: '160cm',
      flex: 'Stiff',
      shape: 'Directional',
      skillLevel: 'Advanced'
    },
    detailedSpecs: {
      camber: 'Hybrid',
      width: 'Regular',
      weight: '3.4kg',
      sidecut: '8.8m',
      stance: 'Adjustable',
      core: 'Poplar/Carbon',
      base: 'Sintered',
      edges: 'Steel',
      bindingCompatibility: '2x4, 4x4'
    },
    features: [
      'Carbon fiber construction',
      'Hybrid camber profile',
      'Premium materials',
      'High-performance design'
    ],
    terrain: ['All-mountain', 'Powder', 'Backcountry'],
    ridingStyle: ['Freeride', 'All-mountain']
  },
  {
    id: '9',
    name: 'Ride Warpig',
    brand: 'Ride',
    price: 579,
    image: 'https://images.unsplash.com/photo-1551524164-6cf2ac5313e4?w=400&h=300&fit=crop&crop=center',
    description: 'Wide, short board perfect for powder and freestyle. Unique shape for advanced riders who want something different.',
    purchaseUrl: 'https://www.ride-snowboards.com/snowboards/warpig/',
    specs: {
      length: '154cm',
      flex: 'Medium-Stiff',
      shape: 'Directional',
      skillLevel: 'Advanced'
    },
    detailedSpecs: {
      camber: 'Rocker',
      width: 'Wide',
      weight: '3.2kg',
      sidecut: '8.2m',
      stance: 'Adjustable',
      core: 'Poplar',
      base: 'Sintered',
      edges: 'Steel',
      bindingCompatibility: '2x4, 4x4'
    },
    features: [
      'Wide platform',
      'Excellent powder float',
      'Unique design',
      'Stable at speed'
    ],
    terrain: ['Powder', 'All-mountain'],
    ridingStyle: ['Freeride', 'Powder']
  },

  // Expert boards
  {
    id: '10',
    name: 'Burton Flight Attendant',
    brand: 'Burton',
    price: 799,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center',
    description: 'Premium freeride board with carbon fiber construction. Built for speed and precision on big mountain terrain.',
    purchaseUrl: 'https://www.burton.com/us/en/p/flight-attendant-snowboard/W22-1000000001.html',
    specs: {
      length: '162cm',
      flex: 'Stiff',
      shape: 'Directional',
      skillLevel: 'Expert'
    },
    detailedSpecs: {
      camber: 'Camber',
      width: 'Regular',
      weight: '3.5kg',
      sidecut: '9.0m',
      stance: 'Adjustable',
      core: 'Poplar/Carbon',
      base: 'Sintered',
      edges: 'Steel',
      bindingCompatibility: 'Burton EST, Re:Flex, Channel'
    },
    features: [
      'Carbon fiber construction',
      'High-speed stability',
      'Precision control',
      'Big mountain design'
    ],
    terrain: ['Big mountain', 'Powder', 'Backcountry'],
    ridingStyle: ['Freeride', 'Big mountain']
  },
  {
    id: '11',
    name: 'Jones Flagship',
    brand: 'Jones',
    price: 749,
    image: 'https://images.unsplash.com/photo-1551524164-6cf2ac5313e4?w=400&h=300&fit=crop&crop=center',
    description: 'Ultimate freeride board for expert riders. Designed for big mountain and backcountry with eco-friendly materials.',
    purchaseUrl: 'https://www.jonessnowboards.com/snowboards/flagship/',
    specs: {
      length: '164cm',
      flex: 'Stiff',
      shape: 'Directional',
      skillLevel: 'Expert'
    },
    detailedSpecs: {
      camber: 'Camber',
      width: 'Regular',
      weight: '3.6kg',
      sidecut: '9.2m',
      stance: 'Adjustable',
      core: 'Poplar/Bamboo',
      base: 'Sintered',
      edges: 'Steel',
      bindingCompatibility: '2x4, 4x4'
    },
    features: [
      'Eco-friendly construction',
      'Big mountain optimized',
      'Excellent powder performance',
      'High-speed stability'
    ],
    terrain: ['Big mountain', 'Backcountry', 'Powder'],
    ridingStyle: ['Freeride', 'Big mountain']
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

  // Filter by riding style (simplified)
  if (preferences.ridingStyle) {
    const style = preferences.ridingStyle.toLowerCase()
    if (style.includes('freestyle')) {
      filtered = filtered.filter(board => 
        board.specs.shape.includes('Twin') || 
        board.name.toLowerCase().includes('box') ||
        board.name.toLowerCase().includes('doa')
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
