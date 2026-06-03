import { getNextStatuses } from './get-next-statuses';

describe('getNextStatuses', () => {
  it('deve retornar os próximos status para chamado aberto', () => {
    expect(
      getNextStatuses('aberto'),
    ).toEqual([
      'em_andamento',
    ]);
  });

  it('deve retornar andamento e resolvido para aguardando', () => {
    expect(
      getNextStatuses('aguardando'),
    ).toEqual([
      'em_andamento',
      'resolvido',
    ]);
  });
});