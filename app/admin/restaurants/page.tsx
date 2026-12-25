'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import Container from '@/components/layout/Container';
import { Card, CardContent } from '@/components/ui/Card';
import Loading from '@/components/ui/Loading';
import { Trash2, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';

interface Restaurant {
  id: number;
  name: string;
  restaurantStatus: string;
  city: string;
  email: string;
  phone: string;
}

interface PageResponse {
  content: Restaurant[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  size: number;
}

export default function AdminRestaurantsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null);
  const [deleting, setDeleting] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }
    if (status === 'authenticated' && session) {
      if (session.accessToken) localStorage.setItem('token', session.accessToken);
      
      // Check if admin
      const roles = session.roles || [];
      if (!roles.includes('ADMIN')) {
        router.push('/dashboard');
        return;
      }

      fetchRestaurants(0);
    }
  }, [status, session, router]);

  const fetchRestaurants = async (page: number) => {
    try {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem('token');
      
      const response = await fetch(
        `/api/admin/restaurants?page=${page}&size=${pageSize}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch restaurants');
      }

      const data: PageResponse = await response.json();
      setRestaurants(data.content || []);
      setTotalPages(data.totalPages || 1);
      setCurrentPage(page);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (restaurantId: number) => {
    try {
      setDeleting(restaurantId);
      const token = localStorage.getItem('token');

      const response = await fetch(`/api/admin/restaurants/${restaurantId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to delete restaurant');
      }

      // Remove from list
      setRestaurants(restaurants.filter(r => r.id !== restaurantId));
      setDeleteConfirm(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete restaurant');
    } finally {
      setDeleting(null);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 0) {
      fetchRestaurants(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages - 1) {
      fetchRestaurants(currentPage + 1);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusColors: { [key: string]: string } = {
      APPROVED: 'bg-green-100 text-green-800',
      PENDING: 'bg-yellow-100 text-yellow-800',
      REJECTED: 'bg-red-100 text-red-800',
    };

    const colorClass = statusColors[status] || 'bg-gray-100 text-gray-800';
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${colorClass}`}>
        {status}
      </span>
    );
  };

  if (status === 'loading') {
    return (
      <>
        <Header />
        <Container>
          <div className="flex justify-center items-center min-h-[400px]">
            <Loading size="lg" />
          </div>
        </Container>
      </>
    );
  }

  return (
    <>
      <Header />
      <Container>
        <div className="py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Manage Restaurants</h1>
            <p className="text-gray-600">View and manage all restaurants on the platform</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <p className="text-red-700">{error}</p>
            </div>
          )}

          {loading ? (
            <div className="flex justify-center py-12">
              <Loading size="lg" />
            </div>
          ) : restaurants.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-gray-500">No restaurants found</p>
            </Card>
          ) : (
            <>
              <div className="overflow-x-auto mb-6">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Name</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Status</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">City</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Email</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Phone</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {restaurants.map((restaurant) => (
                      <tr key={restaurant.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{restaurant.name}</td>
                        <td className="px-6 py-4 text-sm">{getStatusBadge(restaurant.restaurantStatus)}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{restaurant.city}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{restaurant.email}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{restaurant.phone}</td>
                        <td className="px-6 py-4 text-sm">
                          {deleteConfirm === restaurant.id ? (
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handleDelete(restaurant.id)}
                                disabled={deleting === restaurant.id}
                                className="px-3 py-1 bg-red-600 text-white rounded text-xs hover:bg-red-700 disabled:opacity-50"
                              >
                                {deleting === restaurant.id ? 'Deleting...' : 'Confirm'}
                              </button>
                              <button
                                onClick={() => setDeleteConfirm(null)}
                                className="px-3 py-1 bg-gray-300 text-gray-700 rounded text-xs hover:bg-gray-400"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setDeleteConfirm(restaurant.id)}
                              className="flex items-center gap-1 px-3 py-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                              Delete
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination Controls */}
              <div className="flex items-center justify-between bg-gray-50 px-6 py-4 rounded-lg">
                <div className="text-sm text-gray-600">
                  Page {currentPage + 1} of {totalPages} ({restaurants.length} items)
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePreviousPage}
                    disabled={currentPage === 0}
                    className="p-2 text-gray-600 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded transition-colors"
                    title="Previous page"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  
                  <div className="flex gap-1">
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => fetchRestaurants(i)}
                        className={`px-3 py-1 rounded text-sm transition-colors ${
                          currentPage === i
                            ? 'bg-orange-600 text-white'
                            : 'bg-white text-gray-600 hover:bg-gray-100 border'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                  
                  <button
                    onClick={handleNextPage}
                    disabled={currentPage === totalPages - 1}
                    className="p-2 text-gray-600 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded transition-colors"
                    title="Next page"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </Container>
    </>
  );
}
