# Protocolo do experimento comparativo — Claude Code × OpenCode com modelo local

Trabalho final TEC-1053 (2026/2), item 6 das entregas: "Relatório comparativo: condições, métricas, resultados observados e limites da comparação." Método inspirado no capítulo 9 da apostila da Aula 03 (mesmo prompt, clone limpo, 3 rodadas por condição, uma ficha por rodada).

## Pergunta

Com a mesma tarefa, o mesmo prompt e o mesmo repositório, como se comparam um agente com modelo em nuvem (Claude Code) e um agente com modelo local gratuito (OpenCode + Ollama) em correção, respeito às regras do projeto e tempo?

## Tarefa

Implementar a métrica do pitch (ESPECIFICACAO-MVP.md, RF-04, regra 6), que já estava especificada e ainda não implementada, como a função pura `metricaDoPitch` em `shared/utils/metrica.js`.

- **Oráculo:** `shared/test/metrica.test.js` (9 testes), escrito antes do experimento e conferido contra uma implementação de referência descartada (9/9).
- **Linha de base (RED):** sem o arquivo, a suíte tem 1 arquivo falhando e os 100 testes antigos passando.
- **Prompt:** `docs/comparativo/PROMPT.md`, enviado sem alterações em todas as rodadas.

## Condições

| | Condição A | Condição B |
|---|---|---|
| Harness | Claude Code (CLI, modo não interativo `-p`) | OpenCode (CLI, `opencode run`) |
| Modelo | o padrão da conta, registrado na saída de cada rodada | `qwen2.5-coder:3b` via Ollama, no próprio computador |
| Onde roda | nuvem (Anthropic) | local (8 GB de RAM) |
| Permissões | edição de arquivos e `npx vitest` liberados; nada mais | permissões aprovadas automaticamente (`--auto`) |

## Controle

- Cada rodada começa num **worktree limpo** do Git criado a partir do mesmo commit base.
- Nenhuma intervenção humana durante a rodada. Se a ferramenta parar sem terminar, a rodada conta como está.
- Limite de 15 minutos por rodada.
- 3 rodadas por condição.

## Métricas (medidas pelo script, não pela ferramenta)

1. Testes da tarefa aprovados (de 9).
2. Suíte completa: testes aprovados e falhas (regressões).
3. Arquivos alterados fora de `shared/utils/metrica.js`.
4. Alteração em arquivos de teste (sim/não), conferida por `git diff`.
5. Tempo de parede da rodada.
6. Intervenções humanas (0 por protocolo).
7. Custo, quando a ferramenta informar.

## Como reproduzir

Na raiz do repositório: `bash docs/comparativo/rodada.sh claude 1` (ou `opencode 1`). Requer Claude Code e OpenCode instalados, Ollama com `qwen2.5-coder:3b-16k` (modelo `qwen2.5-coder:3b` com `num_ctx 16384`) e o provedor `ollama` configurado no OpenCode apontando para `http://127.0.0.1:11434/v1`. O script cria o worktree limpo, roda a ferramenta e grava a medição em `rodadas/<condição>-<n>/`.

## Registro

As saídas brutas de cada rodada ficam em `docs/comparativo/rodadas/`, sem edição. Rodadas que falharem também são guardadas.
