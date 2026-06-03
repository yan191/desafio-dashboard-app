'use client';

import { useCallback, useMemo } from 'react';
import {
  usePathname,
  useRouter,
  useSearchParams,
} from 'next/navigation';

import { getPaginationPages } from '@/utils/get-pagination-pages';

type UseTicketPaginationParams = {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
};

export function useTicketPagination({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
}: UseTicketPaginationParams) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const navigateToPage = useCallback(
    (page: number) => {
      const safePage = Math.max(
        1,
        Math.min(page, totalPages || 1),
      );

      const params = new URLSearchParams(
        searchParams.toString(),
      );

      params.set('page', String(safePage));

      router.push(`${pathname}?${params.toString()}`);
    },
    [pathname, router, searchParams, totalPages],
  );

  const startItem =
    totalItems === 0
      ? 0
      : (currentPage - 1) * itemsPerPage + 1;

  const endItem = Math.min(
    currentPage * itemsPerPage,
    totalItems,
  );

  const pages = useMemo(
    () => getPaginationPages(currentPage, totalPages),
    [currentPage, totalPages],
  );

  return {
    pages,
    startItem,
    endItem,
    navigateToPage,
  };
}