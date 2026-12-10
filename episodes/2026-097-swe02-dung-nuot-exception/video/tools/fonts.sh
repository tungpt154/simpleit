#!/bin/sh
# Font của tập (SIL OFL 1.1, ghi trong ../CREDITS) không commit. Lệnh này tải từng file vào fonts/ (google/fonts ghim một commit, JetBrains ghim một commit).
# File đã có thì giữ; FORCE=1 để tải lại. build.sh chạy nó đầu tiên.
set -e
D=$(cd "$(dirname "$0")/.." && pwd)/fonts; mkdir -p "$D"
GF=https://raw.githubusercontent.com/google/fonts/86aced91de05cd4f96a06838124cca45be337b2b
get() {
  [ -s "$D/$1" ] && [ -z "$FORCE" ] && return 0
  curl -fsSL -g --retry 2 -o "$D/download.part" "$2" ||
    { rm -f "$D/download.part"; echo "✗ không tải được fonts/$1 từ $2" >&2; exit 1; }
  mv "$D/download.part" "$D/$1"; echo "fonts/$1"
}
get Inter.ttf "$GF/ofl/inter/Inter[opsz,wght].ttf"
get JetBrainsMono-var.ttf "https://raw.githubusercontent.com/JetBrains/JetBrainsMono/19371302b95d218af43299bce79ddbddd0bc364d/fonts/variable/JetBrainsMono[wght].ttf"
get BarlowCondensed-ExtraBoldItalic.ttf "$GF/ofl/barlowcondensed/BarlowCondensed-ExtraBoldItalic.ttf"
get BarlowCondensed-SemiBold.ttf "$GF/ofl/barlowcondensed/BarlowCondensed-SemiBold.ttf"
get OFL-barlow.txt "$GF/ofl/barlowcondensed/OFL.txt"
