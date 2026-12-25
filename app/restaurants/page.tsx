import { Metadata } from 'next';
import Header from '@/components/layout/Header';
import RestaurantListView from '@/components/restaurants/RestaurantListView';

export const metadata: Metadata = {
  title: 'Restaurants | EthioBites',
  description: 'Browse and discover amazing restaurants. Find your next favorite dining experience.',
  openGraph: {
    title: 'Restaurants | EthioBites',
    description: 'Browse and discover amazing restaurants.',
    type: 'website',
  },
};

export default function RestaurantsPage() {
  return (
    <>
      <Header />
      <RestaurantListView />
    </>
  );
}
