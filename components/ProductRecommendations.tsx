'use client'

import { useState } from 'react'
import { Snowboard } from '@/types'
import { Star, DollarSign, Ruler, Zap, Mountain, ExternalLink, ArrowLeft, CheckCircle } from 'lucide-react'

interface ProductRecommendationsProps {
  recommendations: Snowboard[]
}

export default function ProductRecommendations({ recommendations }: ProductRecommendationsProps) {
  const [selectedSnowboard, setSelectedSnowboard] = useState<Snowboard | null>(null)

  if (recommendations.length === 0) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-200">
          <Mountain className="w-6 h-6 text-snow-blue" />
          <h2 className="text-xl font-semibold text-snow-gray">Recommendations</h2>
        </div>
        
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <Mountain className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-lg font-medium mb-2">No recommendations yet</p>
            <p className="text-sm">Start chatting to get personalized snowboard recommendations!</p>
          </div>
        </div>
      </div>
    )
  }

  // Show detailed view if a snowboard is selected
  if (selectedSnowboard) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-200">
          <button
            onClick={() => setSelectedSnowboard(null)}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h2 className="text-xl font-semibold text-snow-gray">Board Details</h2>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="space-y-6">
            {/* Large Image */}
            <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
              <img
                src={selectedSnowboard.image}
                alt={selectedSnowboard.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Title and Price */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedSnowboard.name}</h3>
              <p className="text-lg text-gray-600 mb-2">{selectedSnowboard.brand}</p>
              <div className="flex items-center gap-2 text-2xl font-bold text-snow-blue">
                <DollarSign className="w-6 h-6" />
                <span>{selectedSnowboard.price}</span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Description</h4>
              <p className="text-gray-700 leading-relaxed">{selectedSnowboard.description}</p>
            </div>

            {/* Key Specifications */}
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Specifications</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <Ruler className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">Length: {selectedSnowboard.specs.length}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">Flex: {selectedSnowboard.specs.flex}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mountain className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">Shape: {selectedSnowboard.specs.shape}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">Level: {selectedSnowboard.specs.skillLevel}</span>
                </div>
              </div>
            </div>

            {/* Detailed Specifications */}
            {selectedSnowboard.detailedSpecs && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Detailed Specifications</h4>
                <div className="grid grid-cols-1 gap-2 text-sm">
                  {selectedSnowboard.detailedSpecs.camber && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Camber:</span>
                      <span className="font-medium">{selectedSnowboard.detailedSpecs.camber}</span>
                    </div>
                  )}
                  {selectedSnowboard.detailedSpecs.width && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Width:</span>
                      <span className="font-medium">{selectedSnowboard.detailedSpecs.width}</span>
                    </div>
                  )}
                  {selectedSnowboard.detailedSpecs.weight && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Weight:</span>
                      <span className="font-medium">{selectedSnowboard.detailedSpecs.weight}</span>
                    </div>
                  )}
                  {selectedSnowboard.detailedSpecs.sidecut && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Sidecut:</span>
                      <span className="font-medium">{selectedSnowboard.detailedSpecs.sidecut}</span>
                    </div>
                  )}
                  {selectedSnowboard.detailedSpecs.core && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Core:</span>
                      <span className="font-medium">{selectedSnowboard.detailedSpecs.core}</span>
                    </div>
                  )}
                  {selectedSnowboard.detailedSpecs.base && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Base:</span>
                      <span className="font-medium">{selectedSnowboard.detailedSpecs.base}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Features */}
            {selectedSnowboard.features && selectedSnowboard.features.length > 0 && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h4>
                <ul className="space-y-2">
                  {selectedSnowboard.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Terrain and Riding Style */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedSnowboard.terrain && selectedSnowboard.terrain.length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Terrain</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedSnowboard.terrain.map((terrain, index) => (
                      <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        {terrain}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {selectedSnowboard.ridingStyle && selectedSnowboard.ridingStyle.length > 0 && (
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Riding Style</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedSnowboard.ridingStyle.map((style, index) => (
                      <span key={index} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                        {style}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Purchase Button */}
            <div className="pt-4">
              <a
                href={selectedSnowboard.purchaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-snow-blue text-white py-3 px-6 rounded-lg hover:bg-blue-600 transition-colors text-center block flex items-center justify-center gap-2 font-medium"
              >
                Buy Now
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Show recommendations list
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-200">
        <Mountain className="w-6 h-6 text-snow-blue" />
        <h2 className="text-xl font-semibold text-snow-gray">Recommendations</h2>
        <span className="bg-snow-blue text-white text-xs px-2 py-1 rounded-full">
          {recommendations.length}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4">
        {recommendations.map((snowboard) => (
          <div
            key={snowboard.id}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => setSelectedSnowboard(snowboard)}
          >
            <div className="flex gap-4">
              {/* Image - 40% width */}
              <div className="w-2/5 flex-shrink-0">
                <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={snowboard.image}
                    alt={snowboard.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* Content - 60% width */}
              <div className="w-3/5 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">{snowboard.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{snowboard.brand}</p>
                  <p className="text-sm text-gray-700 mb-3 line-clamp-2">{snowboard.description}</p>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-snow-blue">
                      <DollarSign className="w-4 h-4" />
                      <span className="font-bold text-lg">{snowboard.price}</span>
                    </div>
                    <div className="text-xs text-gray-500">
                      {snowboard.specs.length} • {snowboard.specs.flex}
                    </div>
                  </div>
                  
                  <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg transition-colors text-sm font-medium">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
