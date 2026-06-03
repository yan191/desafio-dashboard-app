export const TICKET_STATUS = {
  labels: {
    aberto: "Aberto",
    em_andamento: "Em andamento",
    aguardando: "Aguardando",
    resolvido: "Resolvido",
    fechado: "Fechado",
  },
  variants: {
    aberto: "accent",
    em_andamento: "default",
    aguardando: "warning",
    resolvido: "success",
    fechado: "default",
  },
} as const;

export const TICKET_PRIORITY = {
  labels: {
    baixa: "Baixa",
    media: "Média",
    alta: "Alta",
    urgente: "Urgente",
  },
  variants: {
    baixa: "default",
    media: "accent",
    alta: "warning",
    urgente: "danger",
  },
} as const;