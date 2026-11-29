# Roteiro da apresentação final — TEC-1053

Ensaio: 01/12/2026 · Apresentação e defesa: 08/12/2026 · Até 7 minutos + até 2 minutos de perguntas por integrante.
Segue o roteiro sugerido pelo professor: problema e escopo → demonstração → teste de regra → mudança feita com IA e como foi verificada → limitações.

## Antes de começar (checklist)

- [ ] Contas de demonstração prontas e produtos cadastrados conforme [`DEMONSTRACAO.md`](DEMONSTRACAO.md), com o iogurte vencendo **amanhã** em relação ao dia da apresentação.
- [ ] Nenhuma doação ativa sobrando de ensaios anteriores.
- [ ] Dois navegadores abertos: comerciante e entidade.
- [ ] Terminal aberto na pasta do projeto, já testado com `npm test`.
- [ ] Plano B sem internet: capturas das telas e a saída de `npm test` salvas.

## Roteiro (7 minutos)

| Tempo | Bloco | O que mostrar e dizer |
|---|---|---|
| 0:00–1:00 | **Problema** | A escuta de Extensão Curricular I com 2 mercadinhos de Teresina: um leva a sobra para casa e nunca doou por falta de retorno; o outro doa na rua ou faz promoção, sem ligação com entidades. Pitch: caixa gratuito que avisa o que vence e publica a doação para entidades próximas; meta de 5 retiradas no 1º mês. |
| 1:00–1:45 | **Escopo** | Fluxo principal: produto perto de vencer → Validade → Publicar doação → mural da entidade → WhatsApp → marcar como retirado. Mostrar a **lista proibida** do README (nota fiscal, pagamentos, mapa com rotas, doação de vencido…). |
| 1:45–4:00 | **Demonstração** | Passos 1 a 7 de `DEMONSTRACAO.md`, com dados fictícios. Se der tempo, o cenário de falha: prazo de retirada depois da validade é bloqueado. |
| 4:00–5:00 | **Teste de regra de negócio** | `npx vitest run backend/test/doacoes.contrato.test.js` — o cenário BDD de falha do RF-04 (prazo 03/10 10:00 com validade 02/10) devolve 400 com a mensagem exata da spec. Depois, `npm test`: 109 de 109. Lembrar que a mesma regra está repetida no banco (`publicar_doacao`), pelo Princípio do Oráculo. |
| 5:00–6:15 | **Mudança feita com IA e como foi verificada** | O experimento de 29/11 ([`comparativo/RELATORIO.md`](comparativo/RELATORIO.md)): a métrica do pitch, já especificada, foi implementada por agentes a partir de 9 testes escritos antes (RED). Claude Code: 3 de 3 rodadas, cerca de 36 s e US$ 0,46 cada, sem mexer em testes. OpenCode com modelo local de 3B: 0 de 3, porque escreveu as chamadas de ferramenta como texto. A implementação adotada passou pela suíte completa e pelo `git diff`. |
| 6:15–7:00 | **Limitações e próximos passos** | Ainda sem uso por estabelecimento ou entidade real; evidência de só 2 mercadinhos; caixa não fiscal; cadastro manual. Próximo passo: piloto com 1 mercadinho até 05/12 (plano do A07 de Extensão). |

## Preparação para a defesa individual

Cada integrante precisa explicar **a própria contribuição** e **uma decisão técnica**. Sugestões de decisão para cada um estudar:

| Integrante | Contribuição a explicar | Decisão técnica sugerida |
|---|---|---|
| Renato de Paiva Belarmino | API, banco, autenticação, telas, deploy e experimento comparativo | Por que a baixa de estoque da doação é uma função transacional no banco (`publicar_doacao`) e não duas chamadas da API (AGENTS.md, Regra 7) |
| Alisson Gabriel do Nascimento | Escuta com os mercadinhos (A04) e definição das telas dos wireframes (A05) | Por que a localização da entidade nunca sai do celular: o cálculo de distância (Haversine) é feito no navegador (RF-05, regra 4, LGPD) |
| Luiz Felipe de Lima | Artefatos A04 e A05 e wireframes que viraram a especificação | Como os achados da escuta viraram os requisitos (tabela de rastreabilidade na seção 1 da `ESPECIFICACAO-MVP.md`) |

### Perguntas prováveis da banca

- **Por que o usuário não abre o ChatGPT e resolve sozinho?** Porque o problema não é gerar texto: é registrar estoque e validade, avisar quem vende e ligar a doação a uma entidade próxima, com regras de segurança alimentar no banco.
- **O que impede vender ou doar produto vencido?** A validação na API e, de novo, no banco (gatilho de cadastro e `publicar_doacao`), com a mensagem da spec.
- **Como vocês sabem que a IA não quebrou nada?** Suíte de 109 testes com os valores do BDD, rodada antes de cada commit, e leitura do `git diff`.
- **Por que REST nível 2?** URIs no plural, verbos corretos, 201 com `Location`, 204 no DELETE, 400 com `{ "erro" }` e nenhuma mutação por GET (Aula 10).
- **Qual a maior limitação?** Ainda não houve uso real; a hipótese de que o comerciante publica sozinho só será testada no piloto.
