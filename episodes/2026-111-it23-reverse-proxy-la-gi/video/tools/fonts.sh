#!/bin/sh
# Font (SIL OFL 1.1, ghi ở ../CREDITS): Inter Tight + JetBrains Mono (biến thiên), từ google/fonts. Tải vào fonts/ nếu chưa có (không commit).
set -e
D=$(cd "$(dirname "$0")/.." && pwd)/fonts; mkdir -p "$D"
G=https://raw.githubusercontent.com/google/fonts/main/ofl
get() { [ -s "$D/$1" ] && return 0; curl -fsSL -g --retry 2 -o "$D/dl.part" "$2" || { rm -f "$D/dl.part"; echo "không tải được fonts/$1" >&2; exit 1; }; mv "$D/dl.part" "$D/$1"; echo "fonts/$1"; }
get InterTight.ttf "$G/intertight/InterTight[wght].ttf"
get JetBrainsMono-var.ttf "$G/jetbrainsmono/JetBrainsMono[wght].ttf"
