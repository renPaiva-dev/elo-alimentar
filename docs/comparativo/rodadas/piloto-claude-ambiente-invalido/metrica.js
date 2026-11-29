// Métrica do pitch (ESPECIFICACAO-MVP.md, RF-04, regra 6): número de doações com status
// `retirado` nos primeiros 30 dias de uso. Meta: 5. Função pura, testada no Vitest.

const JANELA_DIAS = 30;
const META = 5;
const DIA_MS = 24 * 60 * 60 * 1000;

/**
 * Conta as doações retiradas na janela dos primeiros 30 dias de uso.
 * A janela é [inicioDeUso, inicioDeUso + 30 dias): o instante exato do início conta,
 * o instante exato dos 30 dias não.
 *
 * @param {Array<{status: string, retirado_em: string|Date|null}>} doacoes
 * @param {string|Date} inicioDeUso
 * @returns {{retiradas: number, meta: number, atingida: boolean}}
 */
export function metricaDoPitch(doacoes, inicioDeUso) {
  const inicio = new Date(inicioDeUso).getTime();
  const fim = inicio + JANELA_DIAS * DIA_MS;

  const retiradas = (doacoes ?? []).filter((d) => {
    if (d?.status !== 'retirado' || d?.retirado_em == null) return false;
    const quando = new Date(d.retirado_em).getTime();
    return quando >= inicio && quando < fim;
  }).length;

  return { retiradas, meta: META, atingida: retiradas >= META };
}
