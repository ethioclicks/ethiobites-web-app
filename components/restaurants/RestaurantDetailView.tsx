'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getRestaurantDetail, RestaurantDetail } from '@/lib/api/restaurants';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { AlertCircle, Loader2, ArrowLeft, MapPin, Phone, Mail, Globe, Calendar } from 'lucide-react';

interface RestaurantDetailViewProps {
  restaurantPublicId: string;
}

export default function RestaurantDetailView({ restaurantPublicId }: RestaurantDetailViewProps) {
  const [restaurant, setRestaurant] = useState<RestaurantDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRestaurant = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getRestaurantDetail(restaurantPublicId);
        setRestaurant(data);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to load restaurant';
        setError(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRestaurant();
  }, [restaurantPublicId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-orange-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600 text-lg">Loading restaurant details...</p>
        </div>
      </div>
    );
  }

  if (error || !restaurant) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            href="/restaurants"
            className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 mb-8 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Restaurants
          </Link>

          <div className="p-6 bg-red-50 border border-red-200 rounded-lg flex items-center gap-4">
            <AlertCircle className="text-red-600 w-8 h-8 flex-shrink-0" />
            <div>
              <h2 className="text-xl font-semibold text-red-900 mb-1">Error Loading Restaurant</h2>
              <p className="text-red-700">{error || 'Restaurant not found'}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            href="/restaurants"
            className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Restaurants
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Banner Image */}
        {restaurant.bannerImageUrl && (
          <div className="relative h-96 w-full rounded-xl overflow-hidden mb-8 shadow-lg">
            <Image
              src={restaurant.bannerImageUrl}
              alt={restaurant.name}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Restaurant Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            {/* Logo */}
            {restaurant.logoUrl && (
              <div className="relative h-32 w-32 flex-shrink-0 rounded-full overflow-hidden border-4 border-white shadow-lg">
                <Image
                  src={restaurant.logoUrl}
                  alt={restaurant.name}
                  fill
                  className="object-cover"
                />
              </div>
            )}

            {/* Title and Basic Info */}
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{restaurant.name}</h1>
              <CardDescription className="text-lg text-gray-600 mb-4">
                {restaurant.description}
              </CardDescription>

              {/* Tags */}
              {restaurant.tag && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {restaurant.tag.split(',').map((tag, idx) => (
                    <span
                      key={idx}
                      className="inline-block px-4 py-1 bg-orange-100 text-orange-700 font-medium rounded-full text-sm"
                    >
                      {tag.trim()}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Information Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Location Card */}
          <Card variant="default">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-orange-600" />
                Location
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-gray-700">
              {restaurant.street && (
                <p className="font-medium">{restaurant.street}</p>
              )}
              <p>
                {restaurant.city}
              </p>
            </CardContent>
          </Card>

          {/* Contact Card */}
          <Card variant="default">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-orange-600" />
                Contact
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {restaurant.phone && (
                <div>
                  <p className="text-sm text-gray-600 font-medium mb-1">Phone</p>
                  <a
                    href={`tel:${restaurant.phone}`}
                    className="text-orange-600 hover:text-orange-700 font-medium transition-colors"
                  >
                    {restaurant.phone}
                  </a>
                </div>
              )}
              {restaurant.email && (
                <div>
                  <p className="text-sm text-gray-600 font-medium mb-1">Email</p>
                  <a
                    href={`mailto:${restaurant.email}`}
                    className="text-orange-600 hover:text-orange-700 font-medium transition-colors break-all"
                  >
                    {restaurant.email}
                  </a>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Website Card */}
          {restaurant.website && (
            <Card variant="default">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-orange-600" />
                  Website
                </CardTitle>
              </CardHeader>
              <CardContent>
                <a
                  href={restaurant.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-600 hover:text-orange-700 font-medium transition-colors break-all"
                >
                  {restaurant.website}
                </a>
              </CardContent>
            </Card>
          )}

          {/* Registration Info */}
          {restaurant.registerDate && (
            <Card variant="default">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-orange-600" />
                  Registration Date
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 font-medium">
                  {new Date(restaurant.registerDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          {restaurant.phone && (
            <a
              href={`tel:${restaurant.phone}`}
              className="flex-1 inline-block px-6 py-3 bg-orange-600 text-white font-medium rounded-lg hover:bg-orange-700 transition-colors text-center"
            >
              Call Restaurant
            </a>
          )}
          {restaurant.email && (
            <a
              href={`mailto:${restaurant.email}`}
              className="flex-1 inline-block px-6 py-3 bg-orange-100 text-orange-600 font-medium rounded-lg hover:bg-orange-200 transition-colors text-center"
            >
              Send Email
            </a>
          )}
          {restaurant.website && (
            <a
              href={restaurant.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-block px-6 py-3 border-2 border-orange-600 text-orange-600 font-medium rounded-lg hover:bg-orange-50 transition-colors text-center"
            >
              Visit Website
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
