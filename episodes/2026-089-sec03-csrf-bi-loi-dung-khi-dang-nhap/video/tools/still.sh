#!/bin/sh
# xem khung: sh tools/still.sh t1 t2 ...  → out/still/s_<t>.jpg (1080×1920). Thêm Q="nocam=1" để bỏ máy.
HERE=$(cd "$(dirname "$0")/.." && pwd); LIB=${LIB:-$HOME/lemo-opuscar}
cd "$LIB" && node core/render/still.mjs "$HERE" "$@" --size 1080x1920 --out "$HERE/out/still" --prefix s_ ${Q:+--q "$Q"}
