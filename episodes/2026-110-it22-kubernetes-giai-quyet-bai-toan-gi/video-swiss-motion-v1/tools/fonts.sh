#!/bin/sh
# Archivo (SIL OFL 1.1, google/fonts, bản biến thiên wght+wdth) → video/fonts/Archivo.ttf nếu chưa có (không commit; xem ../CREDITS)
set -e
D=$(cd "$(dirname "$0")/.." && pwd)/fonts; mkdir -p "$D"
[ -s "$D/Archivo.ttf" ] || { curl -fsSL --retry 2 -o "$D/dl.part" 'https://raw.githubusercontent.com/google/fonts/main/ofl/archivo/Archivo%5Bwdth%2Cwght%5D.ttf' && mv "$D/dl.part" "$D/Archivo.ttf"; echo fonts/Archivo.ttf; }
