#!/usr/bin/env bash
# In bảng trạng thái mọi tập từ episodes/*/status.yaml.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"

field() { # field <file> <key>  (đọc key 1 cấp hoặc gates.<key>)
  grep -E "^\s*$2:" "$1" | head -1 | sed -E "s/^[^:]+:[[:space:]]*//; s/[[:space:]]*#.*$//; s/\"//g"
}

printf '%-40s %-14s %-12s %-10s %-12s\n' ID STAGE FACT_CHECK QA TOOL
shopt -s nullglob
for f in "$ROOT"/episodes/*/status.yaml; do
  printf '%-40s %-14s %-12s %-10s %-12s\n' \
    "$(field "$f" id)" "$(field "$f" stage)" "$(field "$f" fact_check)" "$(field "$f" qa)" "$(field "$f" tool)"
done
