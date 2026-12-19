'use client';

import Link from 'next/link';
import Image from 'next/image';
import { RestaurantListItem } from '@/lib/api/restaurants';
import { Card, CardContent, CardDescription } from '@/components/ui/Card';
import { MapPin, Phone, Mail } from 'lucide-react';

interface RestaurantCardProps {
  restaurant: RestaurantListItem;
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link href={`/restaurants/${restaurant.restaurantPublicId}`}>
      <Card 
        variant="elevated" 
        padding="none"
        className="h-full overflow-hidden hover:scale-105 transition-transform duration-300 cursor-pointer group"
      >
        {/* Banner Image */}
        <div className="relative h-48 w-full overflow-hidden bg-gray-200">
          {restaurant.bannerImageUrl ? (
            <Image
              src={restaurant.bannerImageUrl}
              alt={restaurant.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center">
              <span className="text-gray-400 text-sm">No image</span>
            </div>
          )}
        </div>

        {/* Logo & Content */}
        <div className="p-6">
          {/* Logo */}
          {restaurant.logoUrl && (
            <div className="mb-4 flex justify-center">
              <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-white shadow-md">
                <Image
                  src={restaurant.logoUrl}
                  alt={restaurant.name}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          )}

          {/* Name */}
          <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors">
            {restaurant.name}
          </h3>

          {/* Description */}
          <CardDescription className="mb-4 line-clamp-2 text-gray-600">
            {restaurant.description || 'Delicious food experience'}
          </CardDescription>

          {/* Location */}
          {restaurant.city && (
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
              <MapPin className="w-4 h-4" />
              <span>{restaurant.city}</span>
            </div>
          )}

          {/* Contact Info */}
          <div className="space-y-2 mb-4 text-sm">
            {restaurant.phone && (
              <div className="flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors">
                <Phone className="w-4 h-4" />
                <a href={`tel:${restaurant.phone}`}>{restaurant.phone}</a>
              </div>
            )}
            {restaurant.email && (
              <div className="flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors">
                <Mail className="w-4 h-4" />
                <a href={`mailto:${restaurant.email}`} className="truncate">
                  {restaurant.email}
                </a>
              </div>
            )}
          </div>

          {/* Tags */}
          {restaurant.tag && (
            <div className="pt-3 border-t border-gray-100">
              <div className="flex flex-wrap gap-2">
                {restaurant.tag.split(',').slice(0, 2).map((tag, idx) => (
                  <span
                    key={idx}
                    className="inline-block px-3 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded-full"
                  >
                    {tag.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Indicator */}
        <div className="px-6 pb-4 flex justify-between items-center">
          <span className="text-xs text-gray-400">View Details</span>
          <span className="text-orange-600 font-semibold text-lg group-hover:translate-x-1 transition-transform">
            →
          </span>
        </div>
      </Card>
    </Link>
  );
}
