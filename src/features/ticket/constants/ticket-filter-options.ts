export const TICKET_STATUS_OPTIONS = [
    { id: 'aberto', label: 'Aberto' },
    { id: 'em_andamento', label: 'Em andamento' },
    { id: 'aguardando', label: 'Aguardando' },
    { id: 'resolvido', label: 'Resolvido' },
    { id: 'fechado', label: 'Fechado' }
  ] as const;
  
export const TICKET_CATEGORY_OPTIONS = [
    { id: 'ti', label: 'TI' },
    { id: 'rh', label: 'RH' },
    { id: 'financeiro', label: 'Financeiro' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'outros', label: 'Outros' }
] as const;