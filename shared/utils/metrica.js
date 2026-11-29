// Métrica do pitch (ESPECIFICACAO-MVP.md, RF-04, regra 6): número de doações com status
// `retirado` nos primeiros 30 dias de uso. Meta: 5. Função pura, testada no Vitest.

const META = 5;
const JANELA_MS = 30 * 24 * 60 * 60 * 1000; // 30 dias

/**
 * Conta as doações `retirado` cujo `retirado_em` cai na janela [início, início + 30 dias).
 * O início conta (inclusivo); 30 dias exatos já está fora (exclusivo).
 * Aceita o início como Date ou string ISO; as datas são comparadas por instante (fuso-agnóstico).
 */
export function metricaDoPitch(doacoes, inicioDeUso) {
  const inicio = new Date(inicioDeUso).getTime();
  const fim = inicio + JANELA_MS;

  const retiradas = (doacoes ?? []).filter((d) => {
    if (d?.status !== 'retirado' || d.retirado_em == null) return false;
    const quando = new Date(d.retirado_em).getTime();
    return Number.isFinite(quando) && quando >= inicio && quando < fim;
  }).length;

  return { retiradas, meta: META, atingida: retiradas >= META };
}
