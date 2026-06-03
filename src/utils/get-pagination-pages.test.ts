import { getPaginationPages } from './get-pagination-pages';

describe('getPaginationPages', () => {
  it('deve retornar todas as páginas quando houver poucas páginas', () => {
    expect(
      getPaginationPages(1, 5),
    ).toEqual([
      1,
      2,
      3,
      4,
      5,
    ]);
  });

  it('deve incluir ellipsis em paginação grande', () => {
    expect(
      getPaginationPages(10, 20),
    ).toContain('ellipsis');
  });
});