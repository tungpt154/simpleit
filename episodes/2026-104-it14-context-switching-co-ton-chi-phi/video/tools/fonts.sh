#!/bin/sh
# Font dùng trong phim (SIL OFL 1.1, ghi ở ../CREDITS), không commit. Chakra Petch (HUD, có tiếng Việt) + JetBrains Mono (nhãn mono). FORCE=1 để tải lại.
set -e
D=$(cd "$(dirname "$0")/.." && pwd)/fonts; mkdir -p "$D"; G=https://raw.githubusercontent.com/google/fonts/main/ofl
get() { [ -s "$D/$1" ] && [ -z "$FORCE" ] && return 0; curl -fsSL -g --retry 2 -o "$D/download.part" "$2" || { rm -f "$D/download.part"; echo "không tải được fonts/$1" >&2; exit 1; }; mv "$D/download.part" "$D/$1"; echo "fonts/$1"; }
for w in Regular Medium SemiBold; do get ChakraPetch-$w.ttf "$G/chakrapetch/ChakraPetch-$w.ttf"; done
get OFL-chakrapetch.txt "$G/chakrapetch/OFL.txt"; get JetBrainsMono.ttf "$G/jetbrainsmono/JetBrainsMono[wght].ttf"; get OFL-jetbrainsmono.txt "$G/jetbrainsmono/OFL.txt"
