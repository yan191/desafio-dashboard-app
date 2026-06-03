'use client';

import { useState } from 'react';
import { Button, toast } from '@heroui/react';
import { useRouter } from 'next/navigation';

import type { Ticket } from '@/types/ticket.types';
import { addTicketComment } from '@/features/ticket/api/ticket-api';

type TicketCommentFormProps = {
  ticket: Ticket;
};

export function TicketCommentForm({
  ticket,
}: TicketCommentFormProps) {
  const router = useRouter();

  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    const text = comment.trim();

    if (!text) return;

    try {
      setIsSubmitting(true);

      await addTicketComment({
        ticket,
        text,
      });

      setComment('');
      router.refresh();
    } catch (error) {
      toast.danger("Erro ao adicionar o comentário.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <textarea
        value={comment}
        onChange={(event) =>
          setComment(event.target.value)
        }
        placeholder="Adicionar comentário..."
        disabled={isSubmitting}
        className="min-h-28 rounded-xl border border-gray-200 p-3 text-sm text-black outline-none focus:border-gray-400 disabled:opacity-60"
      />

      <Button
        className="w-fit"
        variant="primary"
        onPress={handleSubmit}
        isDisabled={!comment.trim() || isSubmitting}
      >
        {isSubmitting
          ? 'Adicionando...'
          : 'Adicionar comentário'}
      </Button>
    </div>
  );
}