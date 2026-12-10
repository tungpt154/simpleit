#!/bin/sh
# Font OFL 1.1 (ghi trong ../CREDITS), không commit: tải về fonts/ (google/fonts ghim một commit). Có sẵn thì giữ; FORCE=1 để tải lại.
set -e
D=$(cd "$(dirname "$0")/.." && pwd)/fonts; mkdir -p "$D"
GF=https://raw.githubusercontent.com/google/fonts/86aced91de05cd4f96a06838124cca45be337b2b
get() {
  [ -s "$D/$1" ] && [ -z "$FORCE" ] && return 0
  curl -fsSL -g --retry 2 -o "$D/download.part" "$2" || { rm -f "$D/download.part"; echo "không tải được fonts/$1 từ $2" >&2; exit 1; }
  mv "$D/download.part" "$D/$1"; echo "fonts/$1"
}
get BigShouldersDisplay.ttf "$GF/ofl/bigshouldersdisplay/BigShouldersDisplay[wght].ttf"
get Archivo.ttf "$GF/ofl/archivo/Archivo[wdth,wght].ttf"
get OFL-bigshoulders.txt "$GF/ofl/bigshouldersdisplay/OFL.txt"
get OFL-archivo.txt "$GF/ofl/archivo/OFL.txt"
get JetBrainsMono-var.ttf "https://raw.githubusercontent.com/JetBrains/JetBrainsMono/19371302b95d218af43299bce79ddbddd0bc364d/fonts/variable/JetBrainsMono[wght].ttf"
get OFL-jetbrainsmono.txt "https://raw.githubusercontent.com/JetBrains/JetBrainsMono/19371302b95d218af43299bce79ddbddd0bc364d/OFL.txt"
