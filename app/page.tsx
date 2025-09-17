'use client'

import { useState } from 'react'
import ChatInterface from '@/components/ChatInterface'
import ProductRecommendations from '@/components/ProductRecommendations'
import { Message, Snowboard } from '@/types'
import { generateBotResponse, initialChatState, ChatState } from '@/utils/chatLogic'

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm here to help you find the perfect snowboard. Let's start with your skill level - are you a beginner, intermediate, advanced, or expert rider?",
      sender: 'bot',
      timestamp: new Date(),
    }
  ])
  const [recommendations, setRecommendations] = useState<Snowboard[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [chatState, setChatState] = useState<ChatState>(initialChatState)

  const handleSendMessage = (message: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text: message,
      sender: 'user',
      timestamp: new Date(),
    }
    
    setMessages((prev: Message[]) => [...prev, newMessage])
    setIsTyping(true)

    // Generate bot response with improved logic
    setTimeout(() => {
      const botResponse = generateBotResponse(message, messages, chatState)
      const newBotMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse.text,
        sender: 'bot',
        timestamp: new Date(),
      }
      
      setMessages((prev: Message[]) => [...prev, newBotMessage])
      setRecommendations(botResponse.recommendations)
      setChatState(botResponse.newState)
      setIsTyping(false)
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-snow-white to-blue-50">
      <div className="container mx-auto px-4 py-4 lg:py-8">
        <h1 className="text-2xl lg:text-4xl font-bold text-center text-snow-gray mb-6 lg:mb-8">
          🏂 Snowboard Recommendation Chatbot
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 lg:gap-6 h-[calc(100vh-120px)] lg:h-[calc(100vh-200px)]">
          {/* Chat Interface - 60% width on desktop (3/5 columns) */}
          <div className="lg:col-span-3 bg-white rounded-lg shadow-lg p-4 lg:p-6 flex flex-col min-h-0">
            <ChatInterface 
              messages={messages}
              onSendMessage={handleSendMessage}
              isTyping={isTyping}
            />
          </div>
          
          {/* Recommendations Panel - 40% width on desktop (2/5 columns) */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-4 lg:p-6 flex flex-col min-h-0">
            <ProductRecommendations recommendations={recommendations} />
          </div>
        </div>
      </div>
    </div>
  )
}
