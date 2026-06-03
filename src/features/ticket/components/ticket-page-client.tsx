import { TicketFilters } from './ticket-filters';
import { TicketList } from './ticket-list';
import { TicketPagination } from './ticket-pagination';
import { TicketSearch } from './ticket-search';

import type { Ticket } from '@/types/ticket.types';

type TicketPageClientProps = {
  tickets: Ticket[];
  page: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
};

export function TicketPageClient({
  tickets,
  page,
  totalPages,
  totalItems,
  itemsPerPage,
}: TicketPageClientProps) {
  const shouldShowPagination = totalPages > 1;

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-black">
            Chamados
          </h1>

          <p className="text-gray-600">
            Gerencie e acompanhe os chamados da equipe.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <TicketSearch />
          <TicketFilters />
        </div>
      </header>

      <TicketList tickets={tickets} />

      {shouldShowPagination && (
        <footer className="px-4 pb-6">
          <TicketPagination
            currentPage={page}
            totalPages={totalPages}
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
          />
        </footer>
      )}
    </div>
  );
}