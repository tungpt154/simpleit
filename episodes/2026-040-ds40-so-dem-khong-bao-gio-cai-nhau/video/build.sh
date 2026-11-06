#!/bin/sh
# Rebuild from approved script, generated VO and aligned words.
set -eu
LIB=${LIB:-/Users/tungpt/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd)
EP=$(cd "$HERE/.." && pwd)
ID=$(basename "$EP")
OUT=${OUT:-$EP/exports/_build}
export LIB OUT
mkdir -p "$OUT"
# VO from script v2.2: Thanh Binh, per-line ASR candidate selection; normal gaps.
python3 "$HERE/tools/prepare.py"
cd "$LIB"
.venv/bin/python "$HERE/mix.py"
node core/render/video.mjs "$HERE" --fps 24 --workers 2 --size 1080x1920 --out "$OUT/video.mp4"
sed 's/TP=-1.2/TP=-1.8/g' core/render/mux.sh > "$OUT/mux_tp.sh"
LEMO_COLOR=bt709 sh "$OUT/mux_tp.sh" "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$ID.vi.all.mp4" 24 0
