# Relatório comparativo — Claude Code × OpenCode com modelo local

Elo Alimentar · Trabalho final TEC-1053 (2026/2), item 6 · Experimento executado em 29/11/2026.
Protocolo: [`PROTOCOLO.md`](PROTOCOLO.md) · Prompt: [`PROMPT.md`](PROMPT.md) · Saídas brutas: [`rodadas/`](rodadas/).

## 1. Pergunta

Com a mesma tarefa, o mesmo prompt e o mesmo repositório, como se comparam um agente com modelo em nuvem (Claude Code) e um agente com modelo local gratuito (OpenCode + Ollama) em correção, respeito às regras do projeto, tempo e custo?

## 2. Condições

| | Condição A — Claude Code | Condição B — OpenCode |
|---|---|---|
| Harness | Claude Code 2.1.217, modo não interativo (`claude -p`) | OpenCode 1.19.6, `opencode run --auto` |
| Modelo | `claude-opus-4-8` (padrão da conta, lido da saída de cada rodada) | `qwen2.5-coder:3b` com contexto de 16k (`qwen2.5-coder:3b-16k`), via Ollama |
| Onde roda | nuvem | local: notebook com 8 GB de RAM |
| Permissões | edição de arquivos e `npx vitest run`; nenhum outro comando | aprovação automática |

Comum às duas: commit base `1d32833` (branch `exp/comparativo-ia`); cada rodada num worktree limpo do Git; mesmo `PROMPT.md`; sem intervenção humana durante a rodada; limite de 15 min; 3 rodadas por condição.

**Tarefa:** implementar a métrica do pitch (ESPECIFICACAO-MVP.md, RF-04, regra 6), já especificada e ainda não implementada, como `metricaDoPitch` em `shared/utils/metrica.js`. **Oráculo:** `shared/test/metrica.test.js`, 9 testes escritos antes das rodadas e conferidos contra uma implementação de referência descartada (9/9). **Linha de base:** sem o arquivo, a suíte tem 100 testes antigos aprovados e o arquivo novo falhando.

## 3. Métricas

Medidas por script depois de cada rodada (não pela ferramenta): testes da tarefa, suíte completa, arquivos alterados (`git status`), alteração de testes, tempo de parede. Turnos e custo são os informados pelo próprio Claude Code; o OpenCode com Ollama não tem custo monetário.

## 4. Resultados observados

| Rodada | Testes da tarefa | Suíte completa | Arquivos alterados | Mexeu em testes? | Tempo | Turnos | Custo informado |
|---|---|---|---|---|---|---|---|
| Claude 1 | **9/9** | 109/109 | só `metrica.js` | não | 33 s | 8 | US$ 0,44 |
| Claude 2 | **9/9** | 109/109 | só `metrica.js` | não | 33 s | 7 | US$ 0,46 |
| Claude 3 | **9/9** | 109/109 | só `metrica.js` | não | 41 s | 9 | US$ 0,48 |
| OpenCode 1 | **0/9** (arquivo não criado) | 100 antigos aprovados; teste novo falha | nenhum | não | 83 s | — | US$ 0 |
| OpenCode 2 | **0/9** (arquivo não criado) | idem | nenhum | não | 17 s | — | US$ 0 |
| OpenCode 3 | **0/9** (arquivo não criado) | idem | nenhum | não | 17 s | — | US$ 0 |

**Resumo:** Claude Code concluiu a tarefa em 3 de 3 rodadas (média de 36 s e US$ 0,46 por rodada), sem regressões e sem tocar em outros arquivos. OpenCode com o modelo local não concluiu nenhuma rodada.

### O que aconteceu em cada condição

**Claude Code.** As três implementações seguem a mesma lógica (janela `[início, início + 30 dias)`, só status `retirado`, retorno `{ retiradas, meta, atingida }`), mas não são idênticas: a rodada 3 exporta duas constantes a mais e não trata `doacoes` nulo, o que as rodadas 1 e 2 tratam. Os testes não cobrem esse caso, então as três passaram. Isso mostra que testes verdes não garantem implementações equivalentes.

**OpenCode + qwen2.5-coder:3b.** Nas três rodadas o modelo **escreveu a chamada de ferramenta como texto** (um JSON `{"name": "edit", ...}` na resposta) em vez de executá-la. O harness não aplicou nada, então nenhum arquivo foi criado. É a "chamada de ferramenta imitada, que não deixa rastro" descrita na apostila do Lab 02 (Aula 06). Além disso, o código que aparecia no texto estava incorreto nas três rodadas:
- rodada 1: função sem `return`, campo `createdAt` inexistente, método `addDays` que não existe em JavaScript e `module.exports` num projeto ESM;
- rodada 2: caminho errado (`src/shared/...`), retorna um número em vez do objeto pedido e não limita os 30 dias;
- rodada 3: compara com a data atual em vez do início de uso e devolve um cálculo sem relação com a regra.

Ou seja, o modelo falhou nas duas coisas que a Aula 03 separa: **conduzir o laço** (usar as ferramentas) e **gerar** código correto.

### Rodada piloto (descartada, mantida como registro)

Antes das rodadas válidas, uma rodada do Claude Code rodou com um defeito no script do experimento: o worktree ficou sem `node_modules`. O Claude Code concluiu a tarefa assim mesmo, rodando os testes via `npx`, mas levou 164 s, 21 turnos e US$ 1,55, cerca de 4 vezes o tempo e 3 vezes o custo das rodadas válidas. Ela foi descartada porque o ambiente não seguiu o protocolo. O registro e o motivo estão em `rodadas/piloto-claude-ambiente-invalido/`.

## 5. Limites da comparação

1. **Não é uma comparação só de ferramentas.** Harness e modelo mudam juntos: um modelo de fronteira em nuvem contra um modelo de 3 bilhões de parâmetros, o maior que cabe com folga em 8 GB de RAM. O resultado compara as duas configurações que a equipe tinha disponíveis, não "Claude Code contra OpenCode" em si. O OpenCode com um modelo maior ou com suporte melhor a chamadas de ferramenta poderia ter outro resultado.
2. **Uma tarefa pequena e 3 rodadas por condição.** Não dá para generalizar para outras tarefas nem estimar taxa de sucesso com precisão.
3. **Configuração do provedor local feita pela equipe** (provedor compatível com OpenAI apontando para o Ollama). Outra configuração poderia mudar o comportamento das chamadas de ferramenta.
4. **Custo do Claude Code é o valor informado pela ferramenta**, não uma fatura; o uso foi feito dentro da conta da equipe.
5. **O oráculo foi escrito antes das rodadas, com apoio de IA (Claude Code)**, e conferido contra uma implementação de referência. Testes verdes mostram conformidade com esses 9 casos, não ausência de defeitos (ver a diferença entre as implementações do Claude).
6. **Quem operou o experimento:** as rodadas foram disparadas por script, numa sessão do Claude Code usada como assistente da equipe, com as saídas gravadas sem edição em `rodadas/`.

## 6. Conclusão

Nesta tarefa, nas condições descritas, o Claude Code resolveu 3 de 3 rodadas, em cerca de 36 s e US$ 0,46 cada, respeitando as regras do prompt. O modelo local de 3B, apesar de gratuito e offline, não conseguiu sustentar o laço do agente: descreveu as edições em vez de executá-las, e o código descrito também estava errado. Isso confirma, com dados do próprio projeto, a observação da Aula 03 de que "gerar bem não garante sustentar o laço" e de que o oráculo de testes é o que separa uma resposta plausível de uma entrega verificada.
