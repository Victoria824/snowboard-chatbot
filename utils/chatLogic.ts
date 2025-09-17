import { Message, Snowboard } from '@/types'
import { getRecommendations } from '@/data/snowboards-from-json'

export interface ChatState {
  skillLevel?: 'beginner' | 'intermediate' | 'advanced' | 'expert'
  ridingStyle?: 'freestyle' | 'freeride' | 'all-mountain' | 'powder'
  height?: number
  weight?: number
  budget?: { min: number; max: number }
  currentStep: 'skill' | 'style' | 'physical' | 'budget' | 'complete'
}

export function generateBotResponse(
  userMessage: string, 
  messageHistory: Message[], 
  currentState: ChatState
): { text: string; recommendations: Snowboard[]; newState: ChatState } {
  const lowerMessage = userMessage.toLowerCase()
  let newState = { ...currentState }
  let response = ""
  let recommendations: Snowboard[] = []

  // Skill level detection
  if (lowerMessage.includes('beginner') || lowerMessage.includes('new to') || lowerMessage.includes('first time')) {
    newState.skillLevel = 'beginner'
    newState.currentStep = 'style'
    response = "Great! For beginners, I recommend softer flex boards that are forgiving and easy to control. What type of riding interests you most - freestyle (tricks, park), freeride (all-mountain), or powder riding?"
  } else if (lowerMessage.includes('intermediate') || lowerMessage.includes('some experience')) {
    newState.skillLevel = 'intermediate'
    newState.currentStep = 'style'
    response = "Perfect! Intermediate riders have more options. Are you more into freestyle (park, tricks), freeride (all-mountain), or do you prefer powder riding?"
  } else if (lowerMessage.includes('advanced') || lowerMessage.includes('experienced')) {
    newState.skillLevel = 'advanced'
    newState.currentStep = 'style'
    response = "Excellent! Advanced riders can handle stiffer boards and more aggressive shapes. What's your preferred riding style - freestyle, freeride, or powder?"
  } else if (lowerMessage.includes('expert') || lowerMessage.includes('pro')) {
    newState.skillLevel = 'expert'
    newState.currentStep = 'style'
    response = "Awesome! Expert riders can handle the most demanding boards. What type of riding do you focus on - freestyle, freeride, or big mountain/powder?"
  }

  // Riding style detection
  else if (lowerMessage.includes('freestyle') || lowerMessage.includes('park') || lowerMessage.includes('tricks')) {
    newState.ridingStyle = 'freestyle'
    newState.currentStep = 'physical'
    response = "Freestyle is awesome! For park and tricks, you'll want a twin-tip board. What's your height and weight? This helps determine the right board length."
  } else if (lowerMessage.includes('freeride') || lowerMessage.includes('all-mountain') || lowerMessage.includes('groomers')) {
    newState.ridingStyle = 'freeride'
    newState.currentStep = 'physical'
    response = "Freeride is great for versatility! All-mountain boards are perfect for that. What's your height and weight? This helps determine the right board length."
  } else if (lowerMessage.includes('powder') || lowerMessage.includes('backcountry') || lowerMessage.includes('off-piste')) {
    newState.ridingStyle = 'powder'
    newState.currentStep = 'physical'
    response = "Powder riding is incredible! You'll want a directional board with a wider nose. What's your height and weight? This helps determine the right board length."
  }

  // Physical attributes detection
  else if (lowerMessage.includes('height') || lowerMessage.includes('tall') || lowerMessage.includes('cm') || lowerMessage.includes('feet')) {
    const heightMatch = lowerMessage.match(/(\d+)/)
    if (heightMatch) {
      newState.height = parseInt(heightMatch[1])
      newState.currentStep = 'budget'
      response = `Got it! ${heightMatch[1]}cm height. What's your budget range? I can recommend boards from $200 to $800+ depending on your preferences.`
    }
  } else if (lowerMessage.includes('weight') || lowerMessage.includes('kg') || lowerMessage.includes('lbs')) {
    const weightMatch = lowerMessage.match(/(\d+)/)
    if (weightMatch) {
      newState.weight = parseInt(weightMatch[1])
      newState.currentStep = 'budget'
      response = `Perfect! ${weightMatch[1]}kg weight. What's your budget range? I can recommend boards from $200 to $800+ depending on your preferences.`
    }
  }

  // Budget detection
  else if (lowerMessage.includes('budget') || lowerMessage.includes('$') || lowerMessage.includes('price')) {
    const budgetMatch = lowerMessage.match(/\$?(\d+)/g)
    if (budgetMatch && budgetMatch.length >= 1) {
      const min = parseInt(budgetMatch[0].replace('$', ''))
      const max = budgetMatch[1] ? parseInt(budgetMatch[1].replace('$', '')) : min + 200
      newState.budget = { min, max }
      newState.currentStep = 'complete'
      
      // Generate recommendations
      recommendations = getRecommendations(newState)
      
      if (recommendations.length > 0) {
        response = `Perfect! Based on your preferences, here are my top recommendations for you. These boards match your skill level (${newState.skillLevel}), riding style (${newState.ridingStyle}), and budget ($${min}-$${max}).`
      } else {
        response = `I couldn't find boards that match all your criteria. Let me adjust the search - would you like to expand your budget range or try a different riding style?`
      }
    }
  }

  // Generate recommendations if we have enough info
  if (newState.skillLevel && newState.ridingStyle && newState.budget) {
    recommendations = getRecommendations(newState)
    if (recommendations.length === 0 && !response) {
      response = "I have your preferences, but I need a bit more info. What's your budget range for a snowboard?"
    }
  }

  // Default response if we can't understand
  if (!response) {
    if (newState.currentStep === 'skill') {
      response = "Let's start with your skill level - are you a beginner, intermediate, advanced, or expert rider?"
    } else if (newState.currentStep === 'style') {
      response = "What type of riding interests you most - freestyle (park/tricks), freeride (all-mountain), or powder riding?"
    } else if (newState.currentStep === 'physical') {
      response = "What's your height and weight? This helps me recommend the right board length for you."
    } else if (newState.currentStep === 'budget') {
      response = "What's your budget range? I can recommend boards from $200 to $800+ depending on your preferences."
    } else {
      response = "I'm here to help you find the perfect snowboard! Can you tell me about your skill level and what type of riding you enjoy?"
    }
  }

  return { text: response, recommendations, newState }
}

export const initialChatState: ChatState = {
  currentStep: 'skill'
}
