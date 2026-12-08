#!/bin/sh
# Inter (SIL OFL 1.1, google/fonts, bản biến thiên opsz+wght) → video/fonts/Inter.ttf nếu chưa có (không commit; xem ../CREDITS)
set -e
D=$(cd "$(dirname "$0")/.." && pwd)/fonts; mkdir -p "$D"
[ -s "$D/Inter.ttf" ] || { curl -fsSL --retry 2 -o "$D/dl.part" 'https://raw.githubusercontent.com/google/fonts/main/ofl/inter/Inter%5Bopsz,wght%5D.ttf' && mv "$D/dl.part" "$D/Inter.ttf"; echo fonts/Inter.ttf; }
