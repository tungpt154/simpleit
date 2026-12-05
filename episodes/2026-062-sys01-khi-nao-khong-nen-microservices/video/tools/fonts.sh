#!/bin/sh
# Font phim này dùng (SIL Open Font License 1.1, ghi ở ../CREDITS) không nằm trong git. Script này tải về fonts/:
# google/fonts ghim một commit. File đã có thì giữ; FORCE=1 để tải lại. build.sh chạy script này trước.
set -e
D=$(cd "$(dirname "$0")/.." && pwd)/fonts; mkdir -p "$D"
GF=https://raw.githubusercontent.com/google/fonts/86aced91de05cd4f96a06838124cca45be337b2b
get() {
  [ -s "$D/$1" ] && [ -z "$FORCE" ] && return 0
  curl -fsSL -g --retry 2 -o "$D/download.part" "$2" ||
    { rm -f "$D/download.part"; echo "✗ không tải được fonts/$1 từ $2" >&2; exit 1; }
  mv "$D/download.part" "$D/$1"; echo "fonts/$1"
}
get Baloo2.ttf "$GF/ofl/baloo2/Baloo2%5Bwght%5D.ttf"
get OFL-baloo2.txt "$GF/ofl/baloo2/OFL.txt"
