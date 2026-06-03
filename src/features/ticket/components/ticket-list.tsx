import { Ticket as TicketIcon } from '@gravity-ui/icons';

import { TicketCard } from './ticket-card';

import type { Ticket } from '@/types/ticket.types';

type TicketListProps = {
  tickets: Ticket[];
};

export function TicketList({
  tickets,
}: TicketListProps) {
  const hasTickets = tickets.length > 0;

  if (!hasTickets) {
    return (
      <div className="mx-auto flex w-full max-w-lg flex-col items-center gap-4 py-12 text-center">
        <TicketIcon
          className="text-black"
          width={80}
          height={80}
        />

        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-semibold text-black">
            Nenhum chamado encontrado
          </h2>

          <p className="text-sm text-gray-600">
            Tente ajustar os filtros ou buscar por outro termo.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-5">
      {tickets.map((ticket) => (
        <TicketCard
          key={ticket.id}
          ticket={ticket}
        />
      ))}
    </div>
  );
}