#!/usr/bin/env bash
# Tạo thư mục tập mới từ templates/episode.
# Dùng: ./scripts/new-episode.sh <slug> ["Tiêu đề"]
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TPL="$ROOT/templates/episode"

slug="${1:-}"
if [[ -z "$slug" || ! "$slug" =~ ^[a-z0-9]+(-[a-z0-9]+)*$ ]]; then
  echo "Dùng: $0 <slug-kebab-case-khong-dau> [\"Tiêu đề\"]" >&2
  exit 1
fi
title="${2:-$slug}"

year="$(date +%Y)"
today="$(date +%Y-%m-%d)"
last="$(find "$ROOT/episodes" -maxdepth 1 -type d -name "${year}-[0-9][0-9][0-9]-*" -exec basename {} \; \
        | sed -E "s/^${year}-([0-9]{3})-.*/\1/" | sort -n | tail -1)"
next="$(printf '%03d' $((10#${last:-0} + 1)))"
id="${year}-${next}-${slug}"
dir="$ROOT/episodes/$id"

mkdir -p "$dir"/{research/code,assets/audio,captions,video,exports}

render() { # render <template> <dest>
  sed -e "s|{{ID}}|$id|g" -e "s|{{TITLE}}|$title|g" -e "s|{{DATE}}|$today|g" -e "s|{{LANG}}|vi|g" "$1" > "$2"
}

render "$TPL/brief.md"       "$dir/brief.md"
render "$TPL/status.yaml"    "$dir/status.yaml"
render "$TPL/sources.md"     "$dir/research/sources.md"
render "$TPL/LICENSES.md"    "$dir/assets/LICENSES.md"
touch "$dir/research/notes.md"

echo "Đã tạo: episodes/$id"
echo "Bước tiếp theo: điền brief.md, rồi giao cho agent 'researcher'."
