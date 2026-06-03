import { notFound } from 'next/navigation';

import { getTicketById } from '@/features/ticket/api/ticket-api';
import { TicketDetailPageClient } from '@/features/ticket/components/ticket-detail-page-client';

type TicketDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function TicketDetailPage({
  params,
}: TicketDetailPageProps) {
  const { id } = await params;

  const ticket = await getTicketById(id);

  if (!ticket) {
    notFound();
  }

  return (
    <TicketDetailPageClient ticket={ticket} />
  );
}