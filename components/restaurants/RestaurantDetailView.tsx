'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getRestaurantDetail, RestaurantDetail, getRestaurantMenus, Menu, FoodItem } from '@/lib/api/restaurants';
import { Loader2, Search, X, Clock, Leaf } from 'lucide-react';

function LocationIcon() {
  return (
    <svg className="h-3.5 w-3.5 text-orange-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="h-3.5 w-3.5 text-orange-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24 11.36 11.36 0 003.56.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.56a1 1 0 01-.24 1.02l-2.21 2.21z" />
    </svg>
  );
}

function FallbackFoodIcon() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-white/5 text-gray-500">
      <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 11h18M5 11a7 7 0 0114 0M4 15h16a1 1 0 011 1 3 3 0 01-3 3H6a3 3 0 01-3-3 1 1 0 011-1z" />
      </svg>
    </div>
  );
}

interface RestaurantDetailViewProps {
  restaurantPublicId: string;
}

type MenuId = string | number;

export default function RestaurantDetailView({ restaurantPublicId }: RestaurantDetailViewProps) {
  const [restaurant, setRestaurant] = useState<RestaurantDetail | null>(null);
  const [menus, setMenus] = useState<Menu[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [menusLoading, setMenusLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeCategoryId, setActiveCategoryId] = useState<MenuId | null>(null);
  const [search, setSearch] = useState('');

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

  useEffect(() => {
    const fetchMenus = async () => {
      setMenusLoading(true);
      try {
        const menusData = await getRestaurantMenus(restaurantPublicId);
        setMenus(menusData);
        // Set first menu as active
        if (menusData.length > 0) {
          setActiveCategoryId(menusData[0].id);
        }
      } catch (err) {
        console.error('Error fetching menus:', err);
      } finally {
        setMenusLoading(false);
      }
    };

    if (restaurantPublicId) {
      fetchMenus();
    }
  }, [restaurantPublicId]);

  // Filter food items based on active category and search
  const activeFoods = useMemo(() => {
    if (!menus || menus.length === 0) return [];
    const activeMenu = menus.find(m => m.id === activeCategoryId);
    if (!activeMenu) return [];
    
    const foods = activeMenu.foodItems || [];
    if (!search.trim()) return foods;
    
    const searchLower = search.toLowerCase();
    return foods.filter(food => 
      food.name.toLowerCase().includes(searchLower) ||
      food.description?.toLowerCase().includes(searchLower)
    );
  }, [menus, activeCategoryId, search]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0B1220] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-orange-500 animate-spin mx-auto mb-4" />
          <p className="text-gray-400 text-lg">Loading restaurant details...</p>
        </div>
      </div>
    );
  }

  if (error || !restaurant) {
    return (
      <div className="min-h-screen bg-[#0B1220]">
        <div className="max-w-5xl mx-auto px-4 py-12">
          <Link
            href="/restaurants"
            className="text-orange-500 hover:text-orange-400 font-medium mb-8 inline-block"
          >
            ← Back to Restaurants
          </Link>
          <div className="p-6 bg-red-500/10 border border-red-500/30 rounded-lg">
            <p className="text-red-400">{error || 'Restaurant not found'}</p>
          </div>
        </div>
      </div>
    );
  }

  const address = [restaurant.street, restaurant.city].filter(Boolean).join(', ');

  return (
    <div className="min-h-screen bg-[#0B1220]">
      {/* Header Section */}
      <header className="relative">
        {/* Banner */}
        <div className="relative h-56 w-full overflow-hidden sm:h-64">
          {restaurant.bannerImageUrl ? (
            <img
              src={restaurant.bannerImageUrl}
              alt={restaurant.name}
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-[#1b2436] to-[#0B1220]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1220]/80 via-[#0B1220]/40 to-[#0B1220]" />

          {/* Navigation bar */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-orange-500 to-orange-600 text-xs font-bold text-white">
                EB
              </span>
              <span className="text-sm font-bold uppercase tracking-wide text-white">
                EthioBites
              </span>
            </Link>
            <nav className="flex items-center gap-6">
              <Link href="/restaurants" className="text-white/60 hover:text-white text-sm font-medium transition-colors">
                Restaurants
              </Link>
              <Link href="/" className="text-white/60 hover:text-white text-sm font-medium transition-colors">
                Home
              </Link>
            </nav>
          </div>
        </div>

        {/* Details overlapping banner */}
        <div className="relative z-10 mx-auto -mt-16 max-w-5xl px-4">
          <div className="flex items-end gap-3">
            {restaurant.logoUrl && (
              <img
                src={restaurant.logoUrl}
                alt={`${restaurant.name} logo`}
                className="h-20 w-20 flex-shrink-0 rounded-2xl border-2 border-orange-500 object-cover shadow-lg"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            )}
            <div className="min-w-0 pb-1">
              <h1 className="truncate text-2xl font-bold text-white">
                {restaurant.name}
              </h1>
            </div>
          </div>

          {restaurant.description && (
            <p className="mt-2 line-clamp-2 text-sm text-gray-300">
              {restaurant.description}
            </p>
          )}

          <div className="mt-3 flex flex-wrap gap-2">
            {address && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-xs text-gray-200">
                <LocationIcon />
                {address}
              </span>
            )}
            {restaurant.phone && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-xs text-gray-200">
                <PhoneIcon />
                {restaurant.phone}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Search Bar */}
      <div className="mt-6 mx-auto max-w-5xl px-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search menu items..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500/50"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="h-5 w-5 text-gray-400 hover:text-white" />
            </button>
          )}
        </div>
      </div>

      {/* Category Tabs */}
      {menus.length > 0 && (
        <nav className="mt-4 border-b border-white/5">
          <div className="mx-auto flex max-w-5xl items-center gap-1 overflow-x-auto px-4 py-3">
            {menus.map((menu) => (
              <button
                key={menu.id}
                onClick={() => {
                  setActiveCategoryId(menu.id);
                  setSearch('');
                }}
                className={`whitespace-nowrap rounded-full px-5 py-2 text-sm font-bold uppercase tracking-wide transition ${
                  menu.id === activeCategoryId
                    ? 'bg-orange-500 text-white shadow'
                    : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                {menu.name}
              </button>
            ))}
          </div>
        </nav>
      )}

      {/* Menu Items Grid */}
      <main className="mx-auto max-w-5xl px-4 py-5 pb-16">
        {menusLoading ? (
          <div className="text-center py-12">
            <Loader2 className="w-12 h-12 text-orange-500 animate-spin mx-auto mb-4" />
            <p className="text-gray-400">Loading menu items...</p>
          </div>
        ) : menus.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400">No menus available yet</p>
          </div>
        ) : activeFoods.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400">
              {search ? 'No items match your search' : 'No items in this menu'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {activeFoods.map((food) => (
              <FoodItemCardDark key={food.id} food={food} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

function FoodItemCardDark({ food }: { food: FoodItem }) {
  const [imageError, setImageError] = useState(false);
  const prepStr = food.estimatedPrepTime
    ? `${food.estimatedPrepTime} min`
    : '--';

  return (
    <button
      type="button"
      className="flex flex-col overflow-hidden rounded-2xl bg-[#111a2b] text-left shadow-md ring-1 ring-white/5 transition hover:ring-orange-500/40 focus:outline-none focus:ring-2 focus:ring-orange-500/60"
    >
      <div className="relative h-36 w-full">
        {food.imageUrls && food.imageUrls.length > 0 && !imageError ? (
          <img
            src={food.imageUrls[0]}
            alt={food.name}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <FallbackFoodIcon />
        )}

        <div className="absolute left-2 top-2 flex gap-1">
          {food.isVegetarian && (
            <span className="rounded-full bg-green-600/90 px-2 py-0.5 text-xs font-medium text-white flex items-center gap-1">
              <Leaf className="h-3 w-3" />
              Veg
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-3">
        <h3 className="truncate text-sm font-bold text-white">{food.name}</h3>
        {food.description && (
          <p className="mt-1 line-clamp-2 text-xs text-gray-400">
            {food.description}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between pt-3 text-sm">
          <span className="font-bold text-orange-500">
            ${food.price.toFixed(2)}
          </span>
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <Clock className="h-3.5 w-3.5" />
            {prepStr}
          </span>
        </div>
      </div>
    </button>
  );
}
