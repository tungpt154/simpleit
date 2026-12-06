#!/bin/sh
# Font dùng trong phim: VT323 (SIL OFL 1.1, ghi ở ../CREDITS), không commit. FORCE=1 để tải lại.
set -e
D=$(cd "$(dirname "$0")/.." && pwd)/fonts; mkdir -p "$D"; G=https://raw.githubusercontent.com/google/fonts/86aced91de05cd4f96a06838124cca45be337b2b/ofl/vt323
get() { [ -s "$D/$1" ] && [ -z "$FORCE" ] && return 0; curl -fsSL -g --retry 2 -o "$D/download.part" "$2" || { rm -f "$D/download.part"; echo "không tải được fonts/$1" >&2; exit 1; }; mv "$D/download.part" "$D/$1"; echo "fonts/$1"; }
get VT323-Regular.ttf "$G/VT323-Regular.ttf"; get OFL-VT323.txt "$G/OFL.txt"
