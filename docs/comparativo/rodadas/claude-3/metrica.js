// Métrica do pitch (ESPECIFICACAO-MVP.md, RF-04, regra 6): número de anúncios com status
// `retirado` nos primeiros 30 dias de uso. Meta: 5. Função pura, testada no Vitest.

export const META_PITCH = 5;
export const JANELA_DIAS = 30;
const DIA_MS = 24 * 60 * 60 * 1000;

/**
 * Conta as doações `retirado` com `retirado_em` na janela [início, início + 30 dias).
 * O instante exato do início conta; o fim da janela (30 dias) não. Aceita o início como
 * Date ou string ISO e compara por instante, então fusos diferentes não afetam o resultado.
 */
export function metricaDoPitch(doacoes, inicioDeUso) {
  const inicio = inicioDeUso instanceof Date ? inicioDeUso.getTime() : Date.parse(inicioDeUso);
  const fim = inicio + JANELA_DIAS * DIA_MS;

  const retiradas = doacoes.filter((d) => {
    if (d.status !== 'retirado') return false;
    const em = Date.parse(d.retirado_em);
    return em >= inicio && em < fim;
  }).length;

  return { retiradas, meta: META_PITCH, atingida: retiradas >= META_PITCH };
}
