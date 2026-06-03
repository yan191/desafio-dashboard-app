import { Card } from '@heroui/react';

import type { Ticket } from '@/types/ticket.types';
import { formatDate } from '@/utils/format-date';

type TicketDetailInfoProps = {
  ticket: Ticket;
};

export function TicketDetailInfo({
  ticket,
}: TicketDetailInfoProps) {
  return (
    <Card className="w-full">
      <Card.Header>
        <Card.Title>Informações do chamado</Card.Title>
      </Card.Header>

      <Card.Content className="flex flex-col gap-4">
        <p className="text-gray-700">
          {ticket.descricao}
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InfoItem label="Categoria" value={ticket.categoria} />
          <InfoItem label="Solicitante" value={ticket.solicitante.nome} />
          <InfoItem label="E-mail" value={ticket.solicitante.email} />
          <InfoItem
            label="Responsável"
            value={ticket.responsavel?.nome ?? 'Não atribuído'}
          />
          <InfoItem label="Criado em" value={formatDate(ticket.criadoEm)} />
          <InfoItem label="Atualizado em" value={formatDate(ticket.atualizadoEm)} />
        </div>
      </Card.Content>
    </Card>
  );
}

type InfoItemProps = {
  label: string;
  value: string;
};

function InfoItem({
  label,
  value,
}: InfoItemProps) {
  return (
    <div>
      <p className="text-sm text-gray-500">
        {label}
      </p>

      <p className="font-medium text-black">
        {value}
      </p>
    </div>
  );
}