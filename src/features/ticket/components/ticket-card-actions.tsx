'use client';

import { EllipsisVertical } from '@gravity-ui/icons';
import {
  Button,
  Dropdown,
  Header,
  Label,
  toast,
} from '@heroui/react';
import { useRouter } from 'next/navigation';

import { updateTicketStatus } from '@/features/ticket/api/ticket-api';
import type {
  Ticket,
  TicketStatus,
} from '@/types/ticket.types';
import { getNextStatuses } from '@/utils/get-next-statuses';

import {
  TICKET_STATUS,
} from '../constants/ticket-labels';

type TicketCardActionsProps = {
  ticket: Ticket;
};

const CLOSED_STATUSES: TicketStatus[] = [
  'fechado',
  'resolvido',
];

const CLOSED_STATUS: TicketStatus =
  'fechado';

export function TicketCardActions({
  ticket,
}: TicketCardActionsProps) {
  const router = useRouter();
  const {
    id,
    status: currentStatus,
  } = ticket;
  const isClosed = CLOSED_STATUSES.includes(
    currentStatus,
  );
  const detailsUrl =
  `/dashboard/chamados/${id}`;

  const nextStatuses = getNextStatuses(
    currentStatus,
  );

  const handleViewDetails = () => {
    router.push(detailsUrl);
  };

  const updateStatus = async (
    nextStatus: TicketStatus,
  ) => {
    try {
      await updateTicketStatus({
        ticketId: id,
        status: nextStatus,
      });
  
      router.refresh();
    } catch (error) {
      toast.danger('Não foi possível atualizar o status.')
    }
  };

  return (
    <Dropdown>
      <Button
        aria-label="Ações do chamado"
        variant="ghost"
        size="sm"
        isIconOnly
      >
        <EllipsisVertical className="size-4" />
      </Button>

      <Dropdown.Popover>
        <Dropdown.Menu>
            <Dropdown.Section>
                <Header>Geral</Header>
                <Dropdown.Item
                    onAction={handleViewDetails}
                >
                    <Label>Ver detalhes</Label>
                </Dropdown.Item>
            </Dropdown.Section>

          {nextStatuses.length > 0 && (
            <Dropdown.Section>
              <Header>Alterar status</Header>
              {nextStatuses.map(
                (nextStatus) => (
                  <Dropdown.Item
                    key={nextStatus}
                    onAction={() => updateStatus(nextStatus)}
                  >
                    <Label>{
                      TICKET_STATUS.labels[
                        nextStatus
                      ]
                    }</Label>
                  </Dropdown.Item>
                ),
              )}
            </Dropdown.Section>
          )}

          {!isClosed && (
            <Dropdown.Item
                onAction={() =>
                  updateStatus(CLOSED_STATUS)
                }
                variant="danger"
            >
              <Label>Fechar chamado</Label>
            </Dropdown.Item>
          )}
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}