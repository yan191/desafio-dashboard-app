import type { TicketStatus } from "@/types/ticket.types";

export function getNextStatuses(
  status: TicketStatus,
): TicketStatus[] {
  switch (status) {
    case "aberto":
      return ["em_andamento"];

    case "em_andamento":
      return ["aguardando", "resolvido"];

    case "aguardando":
      return ["em_andamento", "resolvido"];

    default:
      return [];
  }
}