import { Card, Chip } from "@heroui/react";

import type { Ticket } from "@/types/ticket.types";
import { formatDate } from "@/utils/format-date";
import {
  TICKET_STATUS,
  TICKET_PRIORITY
} from "@/features/ticket/constants/ticket-labels";
import { TicketCardActions } from "./ticket-card-actions";

type TicketCardProps = {
  ticket: Ticket;
};

export function TicketCard({
  ticket,
}: TicketCardProps) {
  const {
    numero,
    titulo,
    descricao,
    categoria,
    prioridade,
    status,
    responsavel,
    atualizadoEm,
  } = ticket;

  const assignedUser =
    responsavel?.nome;

  const updatedAt =
    formatDate(atualizadoEm);

  const statusLabel =
    TICKET_STATUS.labels[status];
  const priorityLabel =
    TICKET_PRIORITY.labels[prioridade];
  
  const statusVariant =
    TICKET_STATUS.variants[status];
  const priorityVariant =
    TICKET_PRIORITY.variants[prioridade];

  return (
    <Card
      role="article"
      variant="default"
      className="w-full"
    >
      <Card.Header className="flex items-start justify-between gap-4">
        <div>
          <Card.Title>
            {numero}
          </Card.Title>

          <Card.Description>
            {titulo}
          </Card.Description>
        </div>

        <Chip
          size="sm"
          color={statusVariant}
          variant="primary"
        >
          {statusLabel}
        </Chip>
      </Card.Header>

      <Card.Content>
        <p className="line-clamp-2 text-sm text-gray-600">
          {descricao}
        </p>

        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <Chip size="sm">
            {categoria}
          </Chip>

          <Chip
            size="sm"
            color={priorityVariant}
            variant="soft"
          >
            {priorityLabel}
          </Chip>

          {assignedUser && (
            <Chip size="sm">
              {assignedUser}
            </Chip>
          )}
        </div>
      </Card.Content>

      <Card.Footer className="justify-between">
        <small className="text-gray-500">
          {updatedAt}
        </small>

        <TicketCardActions ticket={ticket} />
      </Card.Footer>
    </Card>
  );
}