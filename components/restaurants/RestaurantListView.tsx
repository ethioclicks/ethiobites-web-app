'use client';

import { useState, useEffect } from 'react';
import { getRestaurants, RestaurantListItem, PaginatedResponse } from '@/lib/api/restaurants';
import RestaurantCard from './RestaurantCard';
import Pagination from './Pagination';
import { AlertCircle, Loader2, Search } from 'lucide-react';

export default function RestaurantListView() {
  const [restaurants, setRestaurants] = useState<RestaurantListItem[]>([]);
  const [pagination, setPagination] = useState({
    currentPage: 0,
    totalPages: 0,
    totalElements: 0,
    size: 12,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch restaurants on page change
  const fetchRestaurants = async (page: number = 0) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await getRestaurants(page, pagination.size);
      setRestaurants(response.content);
      setPagination({
        currentPage: response.currentPage,
        totalPages: response.totalPages,
        totalElements: response.totalElements,
        size: response.size,
      });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load restaurants';
      setError(errorMessage);
      setRestaurants([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchRestaurants(0);
  }, []);

  const handlePageChange = (page: number) => {
    fetchRestaurants(page);
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter restaurants based on search term (client-side for demo)
  const filteredRestaurants = restaurants.filter(
    (restaurant) =>
      restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      restaurant.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      restaurant.city?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Discover Restaurants</h1>
          <p className="text-orange-100 text-lg max-w-2xl mx-auto">
            Explore a variety of amazing restaurants and discover your next favorite place to dine
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search Bar */}
        <div className="mb-12">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by name, cuisine, or city..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent shadow-sm"
            />
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
            <AlertCircle className="text-red-600 w-5 h-5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-red-900">Error Loading Restaurants</h3>
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-orange-600 animate-spin mb-4" />
            <p className="text-gray-600 text-lg">Loading restaurants...</p>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && filteredRestaurants.length === 0 && !error && (
          <div className="text-center py-20">
            <div className="mb-4">
              <Search className="w-16 h-16 text-gray-300 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No restaurants found</h3>
            <p className="text-gray-600">
              {searchTerm
                ? "Try adjusting your search terms"
                : "Check back later for new restaurants"}
            </p>
          </div>
        )}

        {/* Restaurants Grid */}
        {!isLoading && filteredRestaurants.length > 0 && (
          <>
            {/* Stats */}
            <div className="mb-8 flex items-center justify-between">
              <p className="text-gray-600">
                Showing <span className="font-semibold">{filteredRestaurants.length}</span> of{' '}
                <span className="font-semibold">{pagination.totalElements}</span> restaurants
              </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {filteredRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <Pagination
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                onPageChange={handlePageChange}
                isLoading={isLoading}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
