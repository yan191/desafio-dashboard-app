import { Card } from '@heroui/react';

import type { Ticket } from '@/types/ticket.types';
import { formatDate } from '@/utils/format-date';

type TicketComment =
  Ticket['comentarios'][number];

type TicketCommentsListProps = {
  comments: TicketComment[];
};

export function TicketCommentsList({
  comments,
}: TicketCommentsListProps) {
  if (!comments.length) {
    return (
      <p className="text-sm text-gray-500">
        Nenhum comentário registrado até o momento.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {comments.map((comment) => (
        <Card key={comment.id}>
          <Card.Content className="flex flex-col gap-2">
            <div>
              <p className="font-medium text-black">
                {comment.autor.nome}
              </p>

              <p className="text-xs text-gray-500">
                {formatDate(comment.criadoEm)}
              </p>
            </div>

            <p className="text-sm text-gray-700">
              {comment.texto}
            </p>
          </Card.Content>
        </Card>
      ))}
    </div>
  );
}