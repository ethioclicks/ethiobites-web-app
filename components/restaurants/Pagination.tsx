'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import clsx from 'clsx';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  isLoading = false,
}: PaginationProps) {
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;
    const halfRange = Math.floor(maxVisible / 2);

    if (totalPages <= maxVisible) {
      for (let i = 0; i < totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(0);

      // Calculate start and end of middle range
      let start = Math.max(1, currentPage - halfRange);
      let end = Math.min(totalPages - 2, start + maxVisible - 3);

      // Adjust start if end is too close to totalPages
      if (end === totalPages - 2) {
        start = Math.max(1, end - maxVisible + 3);
      }

      // Add dots if needed
      if (start > 1) {
        pages.push('...');
      }

      // Add page numbers
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      // Add dots if needed
      if (end < totalPages - 2) {
        pages.push('...');
      }

      // Always show last page
      pages.push(totalPages - 1);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="flex items-center justify-center gap-2 py-8">
      {/* Previous Button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 0 || isLoading}
        className={clsx(
          'inline-flex items-center justify-center',
          'h-10 w-10 rounded-lg',
          'border border-gray-300 bg-white',
          'hover:bg-gray-50 hover:border-gray-400',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white',
          'transition-all duration-200'
        )}
        aria-label="Previous page"
      >
        <ChevronLeft className="h-4 w-4 text-gray-600" />
      </button>

      {/* Page Numbers */}
      <div className="flex items-center gap-1">
        {pageNumbers.map((page, idx) => {
          if (page === '...') {
            return (
              <span key={`dots-${idx}`} className="px-2 text-gray-400">
                ...
              </span>
            );
          }

          const pageNum = page as number;
          const isActive = pageNum === currentPage;

          return (
            <button
              key={pageNum}
              onClick={() => onPageChange(pageNum)}
              disabled={isLoading}
              className={clsx(
                'inline-flex items-center justify-center',
                'h-10 w-10 rounded-lg',
                'transition-all duration-200',
                'font-medium text-sm',
                isActive
                  ? 'bg-orange-600 text-white border border-orange-600'
                  : 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-400',
                'disabled:opacity-50 disabled:cursor-not-allowed'
              )}
              aria-label={`Go to page ${pageNum + 1}`}
              aria-current={isActive ? 'page' : undefined}
            >
              {pageNum + 1}
            </button>
          );
        })}
      </div>

      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages - 1 || isLoading}
        className={clsx(
          'inline-flex items-center justify-center',
          'h-10 w-10 rounded-lg',
          'border border-gray-300 bg-white',
          'hover:bg-gray-50 hover:border-gray-400',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white',
          'transition-all duration-200'
        )}
        aria-label="Next page"
      >
        <ChevronRight className="h-4 w-4 text-gray-600" />
      </button>

      {/* Page Info */}
      <span className="ml-4 text-sm text-gray-600">
        Page <span className="font-semibold">{currentPage + 1}</span> of{' '}
        <span className="font-semibold">{totalPages}</span>
      </span>
    </div>
  );
}
