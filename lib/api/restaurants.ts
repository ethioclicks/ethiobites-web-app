import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export interface RestaurantListItem {
  id: number;
  name: string;
  description: string;
  city: string;
  email: string;
  phone: string;
  restaurantPublicId: string;
  slug: string;
  website: string;
  logoUrl: string;
  bannerImageUrl: string;
  tag: string;
  registerDate: string;
  foodCount: number;
}

export interface RestaurantDetail extends RestaurantListItem {
  street: string;
}

export interface FoodItem {
  id: number;
  name: string;
  description: string;
  price: number;
  tag: string;
  ingredients: string;
  isVegetarian: boolean;
  servingSize: string;
  foodAvailabilityStatus: string;
  estimatedPrepTime: number;
  allergens: string;
  spicinessLevel: number;
  imageUrls: string[];
}

export interface Menu {
  id: number;
  name: string;
  description: string;
  foodItems: FoodItem[];
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  size: number;
  hasNext: boolean;
  hasPrevious: boolean;
}

/**
 * Fetch paginated list of restaurants
 * @param page - page number (0-indexed)
 * @param size - number of items per page
 * @param sort - sort parameter (field,direction)
 */
export async function getRestaurants(
  page: number = 0,
  size: number = 12,
  sort: string = 'id,desc'
): Promise<PaginatedResponse<RestaurantListItem>> {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/public/restaurants`, {
      params: {
        page,
        size,
        sort,
      },
    });

    // Map Spring Data Page response to our interface
    return {
      content: response.data.content,
      totalElements: response.data.totalElements,
      totalPages: response.data.totalPages,
      currentPage: response.data.number,
      size: response.data.size,
      hasNext: !response.data.last,
      hasPrevious: !response.data.first,
    };
  } catch (error) {
    console.error('Failed to fetch restaurants:', error);
    throw new Error('Failed to fetch restaurants. Please try again later.');
  }
}

/**
 * Fetch restaurant details by slug
 * @param slug - the URL-friendly slug of the restaurant
 */
export async function getRestaurantDetail(
  slug: string
): Promise<RestaurantDetail> {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/api/public/restaurants/slug/${slug}`
    );
    return response.data;
  } catch (error) {
    console.error(`Failed to fetch restaurant details for ${slug}:`, error);
    throw new Error('Failed to fetch restaurant details. Please try again later.');
  }
}

/**
 * Fetch menus and food items for a restaurant by slug
 * @param slug - the URL-friendly slug of the restaurant
 */
export async function getRestaurantMenus(
  slug: string
): Promise<Menu[]> {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/api/public/restaurants/slug/${slug}/menus`
    );
    return response.data;
  } catch (error) {
    console.error(`Failed to fetch menus for restaurant ${slug}:`, error);
    throw new Error('Failed to fetch restaurant menus. Please try again later.');
  }
}
