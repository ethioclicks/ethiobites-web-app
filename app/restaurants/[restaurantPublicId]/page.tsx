import { Metadata } from 'next';
import { getRestaurantDetail } from '@/lib/api/restaurants';
import RestaurantDetailView from '@/components/restaurants/RestaurantDetailView';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';

interface RestaurantDetailPageProps {
  params: Promise<{ restaurantPublicId: string }>;
}

// Generate metadata for the page
export async function generateMetadata(
  { params }: RestaurantDetailPageProps
): Promise<Metadata> {
  try {
    const { restaurantPublicId } = await params;
    const restaurant = await getRestaurantDetail(restaurantPublicId);

    return {
      title: `${restaurant.name} | EthioBites`,
      description: restaurant.description || 'Discover this amazing restaurant on EthioBites',
      openGraph: {
        title: `${restaurant.name} | EthioBites`,
        description: restaurant.description || 'Restaurant details',
        type: 'website',
        images: restaurant.bannerImageUrl
          ? [
              {
                url: restaurant.bannerImageUrl,
                width: 1200,
                height: 630,
                alt: restaurant.name,
              },
            ]
          : [],
      },
    };
  } catch (error) {
    return {
      title: 'Restaurant | EthioBites',
      description: 'Restaurant details',
    };
  }
}

export default async function RestaurantDetailPage({
  params,
}: RestaurantDetailPageProps) {
  const { restaurantPublicId } = await params;

  return <RestaurantDetailView restaurantPublicId={restaurantPublicId} />;
}
