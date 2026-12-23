'use client';

import Image from 'next/image';
import { FoodItem } from '@/lib/api/restaurants';
import { Card, CardContent } from '@/components/ui/Card';
import { Flame, Leaf, Clock, AlertCircle } from 'lucide-react';

interface FoodItemCardProps {
  item: FoodItem;
}

export default function FoodItemCard({ item }: FoodItemCardProps) {
  return (
    <Card variant="default" className="overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
      {/* Food Image */}
      {item.imageUrls && item.imageUrls.length > 0 && (
        <div className="relative h-40 w-full bg-gray-100 flex-shrink-0">
          <Image
            src={item.imageUrls[0]}
            alt={item.name}
            fill
            className="object-cover"
          />
          
          {/* Badges Overlay */}
          <div className="absolute top-2 right-2 flex flex-col gap-2">
            {item.isVegetarian && (
              <div className="bg-green-600 text-white p-1 rounded">
                <Leaf className="w-4 h-4" />
              </div>
            )}
            {item.spicinessLevel && item.spicinessLevel > 0 && (
              <div className="bg-red-600 text-white p-1 rounded flex items-center gap-1 px-2">
                {Array.from({ length: Math.min(item.spicinessLevel, 3) }).map((_, i) => (
                  <Flame key={i} className="w-3 h-3" />
                ))}
              </div>
            )}
          </div>

          {/* Availability Status */}
          {item.foodAvailabilityStatus && item.foodAvailabilityStatus !== 'AVAILABLE' && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="text-white font-semibold">{item.foodAvailabilityStatus}</span>
            </div>
          )}
        </div>
      )}

      {/* Content */}
      <CardContent className="p-4 flex flex-col flex-1 overflow-y-auto">
        {/* Name and Price */}
        <div className="mb-3 flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-1">
            {item.name}
          </h3>
          
          {/* Description */}
          {item.description && (
            <p className="text-sm text-gray-600 line-clamp-3 mb-2">
              {item.description}
            </p>
          )}

          {/* Tags */}
          {item.tag && (
            <div className="mb-2">
              <div className="flex flex-wrap gap-1">
                {item.tag.split(',').map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2 py-1 bg-orange-100 text-orange-700 rounded-full"
                  >
                    {tag.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Meta Information */}
        <div className="border-t border-gray-100 pt-3 mb-3 space-y-2 text-sm text-gray-600">
          {item.servingSize && (
            <p>
              <span className="font-medium text-gray-900">Serving:</span> {item.servingSize}
            </p>
          )}

          {item.estimatedPrepTime && (
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-orange-600" />
              <span>
                <span className="font-medium text-gray-900">~{item.estimatedPrepTime}</span> mins
              </span>
            </div>
          )}

          {item.allergens && (
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <span className="text-xs line-clamp-2">
                <span className="font-medium text-gray-900">Allergens:</span> {item.allergens}
              </span>
            </div>
          )}
        </div>

        {/* Price */}
        <div className="border-t border-gray-100 pt-3 mt-auto">
          <p className="text-2xl font-bold text-orange-600">
            ${item.price.toFixed(2)}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
