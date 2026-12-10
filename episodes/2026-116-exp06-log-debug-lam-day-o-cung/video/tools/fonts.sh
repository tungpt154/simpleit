#!/bin/sh
# Font của phim (SIL OFL 1.1, nêu trong ../CREDITS) không commit vào git: VT323 tải về fonts/ (google/fonts ghim một commit).
# File đã có thì giữ; FORCE=1 tải lại. build.sh chạy tool này trước.
set -e
D=$(cd "$(dirname "$0")/.." && pwd)/fonts; mkdir -p "$D"
GF=https://raw.githubusercontent.com/google/fonts/86aced91de05cd4f96a06838124cca45be337b2b
get() {
  [ -s "$D/$1" ] && [ -z "$FORCE" ] && return 0
  curl -fsSL -g --retry 2 -o "$D/download.part" "$2" ||
    { rm -f "$D/download.part"; echo "không tải được fonts/$1 từ $2" >&2; exit 1; }
  mv "$D/download.part" "$D/$1"; echo "fonts/$1"
}
get VT323-Regular.ttf "$GF/ofl/vt323/VT323-Regular.ttf"
get OFL-VT323.txt "$GF/ofl/vt323/OFL.txt"
