import { writeFileSync } from "node:fs";

const STATUS = [
  "aberto",
  "em_andamento",
  "aguardando",
  "resolvido",
  "fechado",
];

const CATEGORIES = [
  "ti",
  "rh",
  "financeiro",
  "facilities",
  "outros",
];

const PRIORITIES = [
  "baixa",
  "media",
  "alta",
  "urgente",
];

const TITLES = [
  "Computador não liga",
  "Erro ao acessar VPN",
  "Solicitação de férias",
  "Reembolso de despesas",
  "Ar-condicionado com defeito",
  "Troca de monitor",
  "Problema na impressora",
  "Solicitação de crachá",
  "Acesso ao ERP",
  "Dúvida sobre benefícios",
  "Falha no e-mail corporativo",
  "Pedido de notebook",
  "Atualização cadastral",
  "Reserva de sala",
  "Pagamento pendente",
];

const REQUESTERS = [
  { id: "u1", nome: "João Silva", email: "joao@empresa.com" },
  { id: "u2", nome: "Maria Souza", email: "maria@empresa.com" },
  { id: "u3", nome: "Pedro Santos", email: "pedro@empresa.com" },
  { id: "u4", nome: "Ana Lima", email: "ana@empresa.com" },
  { id: "u5", nome: "Lucas Costa", email: "lucas@empresa.com" },
];

const ASSIGNEES = [
  { id: "a1", nome: "Carlos TI" },
  { id: "a2", nome: "Fernanda RH" },
  { id: "a3", nome: "Juliana Financeiro" },
  { id: "a4", nome: "Marcos Facilities" },
];

const randomItem = (items) =>
  items[Math.floor(Math.random() * items.length)];

const randomDate = (daysBack = 90) => {
  const date = new Date();

  date.setDate(
    date.getDate() - Math.floor(Math.random() * daysBack),
  );

  return date.toISOString();
};

const createComment = (id) => ({
  id: `c${id}`,
  autor: randomItem(ASSIGNEES),
  texto: "Chamado analisado pela equipe responsável.",
  criadoEm: randomDate(),
});

const createTicket = (index) => {
  const commentsCount = Math.floor(Math.random() * 4);

  return {
    id: String(index),
    numero: `CHM-${String(index).padStart(5, "0")}`,
    titulo: randomItem(TITLES),
    descricao: `Descrição detalhada do chamado ${index}.`,
    status: randomItem(STATUS),
    categoria: randomItem(CATEGORIES),
    prioridade: randomItem(PRIORITIES),
    solicitante: randomItem(REQUESTERS),
    responsavel:
      Math.random() > 0.2
        ? randomItem(ASSIGNEES)
        : null,
    criadoEm: randomDate(),
    atualizadoEm: randomDate(),
    comentarios: Array.from(
      { length: commentsCount },
      (_, commentIndex) =>
        createComment(`${index}-${commentIndex + 1}`),
    ),
  };
};

const tickets = Array.from(
  { length: 40 },
  (_, index) => createTicket(index + 1),
);

writeFileSync(
  "db.json",
  JSON.stringify({ tickets }, null, 2),
  "utf8",
);

console.log(
  `✅ db.json gerado com ${tickets.length} tickets`,
);