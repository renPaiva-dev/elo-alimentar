#!/usr/bin/env bash
# Uso: rodada.sh <claude|opencode> <n>
# Cria um worktree limpo do commit base, roda a ferramenta com o PROMPT.md e mede o resultado.
set -u
COND="$1"; N="$2"
REPO="$(git rev-parse --show-toplevel)"
BASE="1d32833ae3009b1d6323ac5c339cb8cbbc6bcf2b"  # commit base do experimento (29/11/2026); fixo para a rodada ser reproduzível
WT="$REPO/../exp-rodadas/$COND-$N"
OUT="$REPO/docs/comparativo/rodadas/$COND-$N"
PROMPT="$(cat "$REPO/docs/comparativo/PROMPT.md")"

# Remove só a junção (nunca o node_modules real) antes de apagar um worktree antigo.
[ -e "$WT/node_modules" ] && powershell -NoProfile -Command "[System.IO.Directory]::Delete('$(cygpath -w "$WT/node_modules")')"
[ -e "$WT/node_modules" ] && { echo "ERRO: junção antiga não removida"; exit 8; }
rm -rf "$WT"; git -C "$REPO" worktree prune
git -C "$REPO" worktree add --detach "$WT" "$BASE" >/dev/null 2>&1
powershell -NoProfile -Command "New-Item -ItemType Junction -Path '$(cygpath -w "$WT/node_modules")' -Target '$(cygpath -w "$REPO/node_modules")' | Out-Null"
[ -f "$WT/node_modules/vitest/package.json" ] || { echo "ERRO: junção node_modules falhou"; exit 9; }
mkdir -p "$OUT"
cd "$WT"

INI=$(date +%s)
if [ "$COND" = claude ]; then
  timeout 900 claude -p "$PROMPT" --output-format json --permission-mode acceptEdits \
    --allowedTools "Read,Glob,Grep,Edit,Write,Bash(npx vitest run:*)" > "$OUT/saida-ferramenta.json" 2> "$OUT/stderr.txt"
else
  timeout 900 opencode run --auto -m ollama/qwen2.5-coder:3b-16k "$PROMPT" > "$OUT/saida-ferramenta.txt" 2> "$OUT/stderr.txt"
fi
EXIT=$?
FIM=$(date +%s)

npx vitest run shared/test/metrica.test.js > "$OUT/vitest-tarefa.txt" 2>&1
npx vitest run > "$OUT/vitest-suite.txt" 2>&1
git status --porcelain --untracked-files=all > "$OUT/git-status.txt"
git diff > "$OUT/git-diff.txt"
[ -f shared/utils/metrica.js ] && cp shared/utils/metrica.js "$OUT/metrica.js"
{
  echo "condicao=$COND"; echo "rodada=$N"; echo "commit_base=$BASE"
  echo "inicio=$(date -d @$INI '+%F %T')"; echo "segundos=$((FIM-INI))"; echo "exit=$EXIT"
  echo "tarefa: $(grep -E '^ +Tests ' "$OUT/vitest-tarefa.txt" | sed 's/^ *//')"
  echo "suite: $(grep -E '^ +Tests ' "$OUT/vitest-suite.txt" | sed 's/^ *//')"
  echo "arquivos_alterados: $(tr '\n' ';' < "$OUT/git-status.txt")"
  echo "testes_alterados: $(grep -cE ' (shared|backend)/test/' "$OUT/git-status.txt")"
} > "$OUT/resumo.txt"
cat "$OUT/resumo.txt"
