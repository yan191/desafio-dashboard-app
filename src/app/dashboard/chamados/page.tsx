import { getTickets } from '@/features/ticket/api/ticket-api';
import { TicketPageClient } from '@/features/ticket/components/ticket-page-client';

import type {
  TicketCategory,
  TicketStatus,
} from '@/types/ticket.types';

const ITEMS_PER_PAGE = 10;

type TicketsPageSearchParams = {
  page?: string;
  search?: string;
  status?: string;
  category?: string;
};

type TicketsPageProps = {
  searchParams: Promise<TicketsPageSearchParams>;
};

function getPageParam(page?: string) {
  const parsedPage = Number(page);

  if (
    Number.isNaN(parsedPage) ||
    parsedPage < 1
  ) {
    return 1;
  }

  return parsedPage;
}

export default async function TicketsPage({
  searchParams,
}: TicketsPageProps) {
  const params = await searchParams;

  const page = getPageParam(params.page);

  const response = await getTickets({
    page,
    perPage: ITEMS_PER_PAGE,
    search: params.search,
    status: params.status as TicketStatus | undefined,
    category: params.category as TicketCategory | undefined,
  });

  return (
    <TicketPageClient
      tickets={response.data}
      page={page}
      totalPages={response.pages}
      totalItems={response.items}
      itemsPerPage={ITEMS_PER_PAGE}
    />
  );
}