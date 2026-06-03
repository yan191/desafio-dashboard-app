'use client';

import { Button, Chip } from '@heroui/react';
import { useRouter } from 'next/navigation';

import type { Ticket } from '@/types/ticket.types';
import {
  TICKET_STATUS,
  TICKET_PRIORITY,
} from '@/features/ticket/constants/ticket-labels';
import { ArrowLeft } from '@gravity-ui/icons';

type TicketDetailHeaderProps = {
  ticket: Ticket;
};

export function TicketDetailHeader({
  ticket,
}: TicketDetailHeaderProps) {
  const router = useRouter();
  const {
    numero,
    titulo,
    status,
    prioridade,
  } = ticket;
  const statusLabel = TICKET_STATUS.labels[status];
  const priorityLabel = TICKET_PRIORITY.labels[prioridade];
  const statusVariant = TICKET_STATUS.variants[status];
  const priorityVariant = TICKET_PRIORITY.variants[prioridade];

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex flex-col gap-2">
        <Button
          variant="ghost"
          size="sm"
          onPress={() => router.back()}
          className="w-fit"
        >
            <ArrowLeft className="size-4" />
            Voltar
        </Button>

        <div>
          <p className="text-sm text-gray-500">
            {numero}
          </p>

          <h1 className="text-2xl font-semibold text-black">
            {titulo}
          </h1>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Chip size="sm" color={statusVariant} variant="primary">
          {statusLabel}
        </Chip>

        <Chip size="sm" color={priorityVariant} variant="primary">
          {priorityLabel}
        </Chip>
      </div>
    </header>
  );
}