# Registro de modelo e ferramenta de IA

Trabalho final TEC-1053 (2026/2), item 5 das entregas: o que foi usado, em qual tarefa, limitações observadas e quais decisões foram revisadas por pessoas. Atualizado em 29/11/2026.

## 1. Ferramentas e modelos

| Ferramenta | Modelo | Onde | Uso |
|---|---|---|---|
| **Claude Code** (CLI e extensão do VS Code) | identificado como "Claude Opus 5.5" nos commits; a execução não interativa do experimento informou `claude-opus-4-8` (padrão da conta) | nuvem, conta da equipe | toda a implementação assistida do MVP, documentação técnica e experimento comparativo |
| **OpenCode 1.19.6** | `qwen2.5-coder:3b` com contexto de 16k, via Ollama | local, notebook com 8 GB de RAM | somente como condição de comparação no experimento de 29/11/2026 |

Os nomes dos modelos estão como cada ferramenta os registrou. A equipe não usou outras ferramentas de IA no código.

## 2. Tarefas em que a IA foi usada

Todos os commits com IA têm a linha `Co-Authored-By` e foram feitos pelo líder, que operou a ferramenta.

| Data | Tarefa | Commits |
|---|---|---|
| 30/09 | Repositório inicial | `4c88940` (sem registro de IA) |
| 06/10 | API REST em camadas, RF-01 e RF-02, persistência no Supabase | `1850228` |
| 06/10 | RF-03 (alerta de validade) e documentação da Issue #01 | `f9d95b4`, `867ebf9`, `26b6913`, `c9dfb5c` |
| 18/10 | Autenticação com JWT, perfis e RLS por dono | `07f044c` |
| 18/10 | RF-04 (publicar doação, transação no banco) | `89db188` |
| 18/10 | RF-05 (mural e contatos) | `a009015` |
| 18/10 | Telas em Nuxt 4 com a API no mesmo deploy | `9fca8b5` |
| 18/10 | Spec v1.2: "Meu estabelecimento" e local de retirada | `aacd8bd` |
| 29/11 | Experimento comparativo, métrica do pitch, README, este registro e o roteiro de apresentação | branch `exp/comparativo-ia` |

Fora do código: os artefatos A06 e A07 de Extensão Curricular I foram redigidos com apoio do Claude Code e revisados pelo líder (declarado nos próprios artefatos). A atividade individual da Aula 13 também usou o Claude Code, com prompt e evidências entregues.

## 3. Como o trabalho com IA foi controlado

- **Regras escritas antes do código:** `AGENTS.md` (especificação intocável, um RF por vez, testes de sucesso e falha, sem segredos, parar diante de ambiguidade, LGPD e segurança alimentar) e `ESPECIFICACAO-MVP.md` com cenários BDD.
- **Oráculos determinísticos:** 109 testes no Vitest com os valores exatos dos cenários BDD; regras repetidas no banco (CHECK, gatilhos, RLS e funções transacionais), seguindo o Princípio do Oráculo.
- **Lacunas viraram perguntas, não suposições:** o que a especificação não definia foi listado para a equipe decidir em [`DECISOES-MVP1.md`](DECISOES-MVP1.md), em vez de ser completado em silêncio.
- **Entrada na `main` por pull request** (#1, #3, #5, #6 e #7), aceitos pelo líder.

## 4. Limitações observadas

1. **DDL gerado divergiu da especificação (Aula 09).** O banco em nuvem foi criado com um DDL diferente do `001`, que tinha uma CHECK com `now()` (reavaliada em todo UPDATE, impedindo editar produto que vence) e devolvia mensagem técnica em vez da mensagem da spec. Foi corrigido pela migração `003_alinhar_banco_a_spec.sql`.
2. **Verificação simulada não é verificação real.** As regras de RLS foram testadas num PostgreSQL em memória (PGlite) e o ponta a ponta contra um Supabase simulado. Os roteiros manuais de RF-04 e RF-05 no Supabase real ainda não têm o "resultado obtido".
3. **Saídas diferentes para o mesmo pedido.** No experimento, as 3 rodadas do Claude Code passaram nos 9 testes, mas produziram 3 implementações diferentes; uma não trata lista nula. Testes verdes não garantem código equivalente.
4. **Modelo local pequeno não sustentou o laço do agente.** O `qwen2.5-coder:3b` escreveu as chamadas de ferramenta como texto e não criou nenhum arquivo em 3 rodadas ([relatório](comparativo/RELATORIO.md)).
5. **Ambiente pesa no custo.** Numa rodada piloto com o ambiente incompleto (sem `node_modules`), o Claude Code chegou ao resultado, mas com cerca de 4 vezes o tempo e 3 vezes o custo das rodadas válidas.

## 5. Decisões revisadas por pessoas

| Decisão | Quem | Quando | Registro |
|---|---|---|---|
| Incluir a exclusão de produto sem vendas (spec v1.1, RF-01, regra 5) | equipe | 06/10/2026 | `ESPECIFICACAO-MVP.md` |
| Spec v1.2: "Meu estabelecimento" e local de retirada, após o primeiro teste no ar | Renato (líder) | 18/10/2026 | `ESPECIFICACAO-MVP.md`, `DECISOES-MVP1.md` item 11 |
| Aceitar os pull requests #1, #3, #5, #6 e #7 | Renato | 06/10 e 18/10/2026 | histórico do GitHub |
| Comparar Claude Code com OpenCode + modelo local (em vez de duas condições do mesmo agente) | Renato | 29/11/2026 | `comparativo/PROTOCOLO.md` |
| Descartar a rodada piloto do experimento por erro de ambiente | equipe, com registro do motivo | 29/11/2026 | `comparativo/rodadas/piloto-claude-ambiente-invalido/` |
| Aprovar os itens 1 a 10 de [`DECISOES-MVP1.md`](DECISOES-MVP1.md) (mensagens que a spec não trazia, texto do WhatsApp, bloqueio da retirada após o prazo, lista de bairros etc.) como foram implementados | Renato (líder) | 29/11/2026 | `DECISOES-MVP1.md`, seção Aprovação |
| Adotar na `main` a implementação da rodada 1 do Claude para a métrica do pitch | a confirmar na revisão do pull request | — | `shared/utils/metrica.js` |
