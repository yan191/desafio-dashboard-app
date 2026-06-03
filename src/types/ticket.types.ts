export type TicketStatus =
  | "aberto"
  | "em_andamento"
  | "aguardando"
  | "resolvido"
  | "fechado";

export type TicketCategory =
  | "ti"
  | "rh"
  | "financeiro"
  | "facilities"
  | "outros";

export type TicketPriority =
  | "baixa"
  | "media"
  | "alta"
  | "urgente";

export type Ticket = {
  id: string;
  numero: string;
  titulo: string;
  descricao: string;
  status: TicketStatus;
  categoria: TicketCategory;
  prioridade: TicketPriority;

  solicitante: {
    id: string;
    nome: string;
    email: string;
  };

  responsavel: {
    id: string;
    nome: string;
  } | null;

  criadoEm: string;
  atualizadoEm: string;

  comentarios: Array<{
    id: string;
    texto: string;

    autor: {
      id: string;
      nome: string;
    };

    criadoEm: string;
  }>;
};