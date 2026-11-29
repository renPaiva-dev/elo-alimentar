// Métrica do pitch (ESPECIFICACAO-MVP.md, RF-04, regra 6): número de anúncios com status
// `retirado` nos primeiros 30 dias de uso. Meta: 5.
// Contrato da tarefa do relatório comparativo (docs/comparativo/). Estes testes NÃO podem ser alterados.
import { describe, it, expect } from 'vitest';
import { metricaDoPitch } from '../utils/metrica.js';

const INICIO = '2026-10-01T10:00:00-03:00';
const DIA = 24 * 60 * 60 * 1000;
const depois = (dias) => new Date(Date.parse(INICIO) + dias * DIA).toISOString();
const doacao = (status, retiradoEm = null) => ({ status, retirado_em: retiradoEm });

describe('metricaDoPitch (RF-04, regra 6)', () => {
  it('lista vazia: 0 retiradas, meta 5, não atingida', () => {
    expect(metricaDoPitch([], INICIO)).toEqual({ retiradas: 0, meta: 5, atingida: false });
  });

  it('conta só as doações com status retirado', () => {
    const lista = [
      doacao('retirado', depois(1)),
      doacao('ativo'),
      doacao('cancelado'),
      doacao('expirado'),
      doacao('retirado', depois(2)),
    ];
    expect(metricaDoPitch(lista, INICIO).retiradas).toBe(2);
  });

  it('retirada no instante exato do início conta', () => {
    expect(metricaDoPitch([doacao('retirado', INICIO)], INICIO).retiradas).toBe(1);
  });

  it('retirada antes do início não conta', () => {
    expect(metricaDoPitch([doacao('retirado', depois(-1))], INICIO).retiradas).toBe(0);
  });

  it('a janela é de 30 dias: 29,9 dias conta; exatamente 30 dias não conta', () => {
    const lista = [doacao('retirado', depois(29.9)), doacao('retirado', depois(30))];
    expect(metricaDoPitch(lista, INICIO).retiradas).toBe(1);
  });

  it('meta atingida com 5 retiradas na janela', () => {
    const lista = [1, 2, 3, 4, 5].map((d) => doacao('retirado', depois(d)));
    expect(metricaDoPitch(lista, INICIO)).toEqual({ retiradas: 5, meta: 5, atingida: true });
  });

  it('4 retiradas na janela e 1 fora: meta não atingida', () => {
    const lista = [1, 2, 3, 4].map((d) => doacao('retirado', depois(d))).concat(doacao('retirado', depois(31)));
    expect(metricaDoPitch(lista, INICIO)).toEqual({ retiradas: 4, meta: 5, atingida: false });
  });

  it('aceita o início como Date e as datas em fusos diferentes', () => {
    const lista = [doacao('retirado', '2026-10-01T13:00:00Z')]; // 10:00 em Teresina = início
    expect(metricaDoPitch(lista, new Date(INICIO)).retiradas).toBe(1);
  });

  it('não altera a lista recebida', () => {
    const lista = [doacao('retirado', depois(1)), doacao('ativo')];
    const copia = JSON.parse(JSON.stringify(lista));
    metricaDoPitch(lista, INICIO);
    expect(lista).toEqual(copia);
  });
});
