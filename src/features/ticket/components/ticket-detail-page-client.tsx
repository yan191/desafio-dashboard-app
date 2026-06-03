'use client';

import type { Ticket } from '@/types/ticket.types';

import { TicketDetailHeader } from './ticket-detail-header';
import { TicketDetailInfo } from './ticket-detail-info';
import { TicketCommentsList } from './ticket-comments-list';
import { TicketCommentForm } from './ticket-comment-form';
import { Separator } from '@heroui/react';

type TicketDetailPageClientProps = {
  ticket: Ticket;
};

export function TicketDetailPageClient({
  ticket,
}: TicketDetailPageClientProps) {
  return (
    <div className="flex flex-col gap-6">
      <TicketDetailHeader ticket={ticket} />

      <TicketDetailInfo ticket={ticket} />

      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold text-black">
          Histórico
        </h2>

        <TicketCommentsList comments={ticket.comentarios} />
      </section>

      <Separator />

      <footer className="mb-6">
        <TicketCommentForm ticket={ticket} />
      </footer>
    </div>
  );
}