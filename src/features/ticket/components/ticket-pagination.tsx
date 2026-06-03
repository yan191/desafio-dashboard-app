'use client';

import { Pagination } from '@heroui/react';

import { useTicketPagination } from '@/hooks/use-ticket-pagination';

type TicketPaginationProps = {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
};

export function TicketPagination({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
}: TicketPaginationProps) {
  const {
    pages,
    startItem,
    endItem,
    navigateToPage,
  } = useTicketPagination({
    currentPage,
    totalPages,
    totalItems,
    itemsPerPage,
  });

  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  const goToPreviousPage = () => {
    if (isFirstPage) return;

    navigateToPage(currentPage - 1);
  };

  const goToNextPage = () => {
    if (isLastPage) return;

    navigateToPage(currentPage + 1);
  };

  if (totalPages <= 1) {
    return null;
  }

  return (
    <Pagination>
      <Pagination.Summary>
        Mostrando {startItem}-{endItem} de {totalItems} chamados
      </Pagination.Summary>

      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous
            isDisabled={isFirstPage}
            onPress={goToPreviousPage}
          >
            <Pagination.PreviousIcon />
          </Pagination.Previous>
        </Pagination.Item>

        {pages.map((page, index) =>
          page === 'ellipsis' ? (
            <Pagination.Item key={`ellipsis-${index}`}>
              <Pagination.Ellipsis />
            </Pagination.Item>
          ) : (
            <Pagination.Item key={`page-${page}`}>
              <Pagination.Link
                isActive={page === currentPage}
                onPress={() => navigateToPage(page)}
              >
                {page}
              </Pagination.Link>
            </Pagination.Item>
          ),
        )}

        <Pagination.Item>
          <Pagination.Next
            isDisabled={isLastPage}
            onPress={goToNextPage}
          >
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
}