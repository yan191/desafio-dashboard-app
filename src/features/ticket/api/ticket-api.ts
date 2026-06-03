import type {
  Ticket,
  TicketCategory,
  TicketStatus,
} from '@/types/ticket.types';

export type GetTicketsParams = {
  page: number;
  perPage: number;
  search?: string;
  status?: TicketStatus;
  category?: TicketCategory;
};

type GetTicketsResponse = {
  first: number;
  prev: number | null;
  next: number | null;
  last: number;
  pages: number;
  items: number;
  data: Ticket[];
};

type UpdateTicketStatusParams = {
  ticketId: string;
  status: TicketStatus;
};

type AddTicketCommentParams = {
  ticket: Ticket;
  text: string;
};

const API_URL = 'http://localhost:3001';
const TICKETS_ENDPOINT = `${API_URL}/tickets`;

export async function getTickets({
  page,
  perPage,
  search,
  status,
  category,
}: GetTicketsParams): Promise<GetTicketsResponse> {
  const params = new URLSearchParams();

  if (status) {
    params.set('status', status);
  }

  if (category) {
    params.set('categoria', category);
  }

  const response = await fetch(
    `${TICKETS_ENDPOINT}?${params.toString()}`,
    {
      cache: 'no-store',
    },
  );

  if (!response.ok) {
    throw new Error('Erro ao buscar chamados');
  }

  const tickets = (await response.json()) as Ticket[];

  const normalizedSearch =
    search?.trim().toLowerCase();

  const filteredTickets = normalizedSearch
    ? tickets.filter((ticket) => {
        const title =
          ticket.titulo.toLowerCase();

        const ticketNumber =
          ticket.numero.toLowerCase();

        return (
          title.includes(normalizedSearch) ||
          ticketNumber.includes(normalizedSearch)
        );
      })
    : tickets;

  const totalItems = filteredTickets.length;
  const totalPages = Math.ceil(totalItems / perPage);
  const startIndex = (page - 1) * perPage;
  const endIndex = startIndex + perPage;

  const paginatedTickets =
    filteredTickets.slice(startIndex, endIndex);

  return {
    first: 1,
    prev: page > 1 ? page - 1 : null,
    next: page < totalPages ? page + 1 : null,
    last: totalPages,
    pages: totalPages,
    items: totalItems,
    data: paginatedTickets,
  };
}

export async function updateTicketStatus({
  ticketId,
  status,
}: UpdateTicketStatusParams): Promise<void> {
  const response = await fetch(
    `${TICKETS_ENDPOINT}/${ticketId}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    },
  );

  if (!response.ok) {
    throw new Error('Erro ao atualizar status do chamado');
  }
}

export async function getTicketById(
  ticketId: string,
): Promise<Ticket | null> {
  const response = await fetch(
    `${TICKETS_ENDPOINT}/${ticketId}`,
    {
      cache: 'no-store',
    },
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error('Erro ao buscar detalhes do chamado');
  }

  return response.json();
}

export async function addTicketComment({
  ticket,
  text,
}: AddTicketCommentParams): Promise<Ticket> {
  const newComment = {
    id: crypto.randomUUID(),
    autor: {
      id: 'current-user',
      nome: 'Usuário autenticado',
    },
    texto: text,
    criadoEm: new Date().toISOString(),
  };

  const response = await fetch(
    `${TICKETS_ENDPOINT}/${ticket.id}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        comentarios: [
          ...ticket.comentarios,
          newComment,
        ],
        atualizadoEm: new Date().toISOString(),
      }),
    },
  );

  if (!response.ok) {
    throw new Error('Erro ao adicionar comentário');
  }

  return response.json();
}