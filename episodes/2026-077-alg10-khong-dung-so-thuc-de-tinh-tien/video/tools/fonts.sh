#!/bin/sh
# Font dùng trong phim (SIL OFL 1.1, ghi ở ../CREDITS), không commit. Tải vào fonts/ từ google/fonts. Có sẵn thì giữ; FORCE=1 để tải lại.
#   Itim (chữ đậm: tiêu đề, dải băng, từ khoá) và Patrick Hand (ghi chú, code chép tay): cả hai có đủ tiếng Việt (Kalam Bold của demo thì thiếu).
set -e
D=$(cd "$(dirname "$0")/.." && pwd)/fonts; mkdir -p "$D"
G=https://raw.githubusercontent.com/google/fonts/main/ofl
get() {
  [ -s "$D/$1" ] && [ -z "$FORCE" ] && return 0
  curl -fsSL -g --retry 2 -o "$D/download.part" "$2" || { rm -f "$D/download.part"; echo "không tải được fonts/$1" >&2; exit 1; }
  mv "$D/download.part" "$D/$1"; echo "fonts/$1"
}
get Itim-Regular.ttf "$G/itim/Itim-Regular.ttf"
get OFL-itim.txt "$G/itim/OFL.txt"
get PatrickHand-Regular.ttf "$G/patrickhand/PatrickHand-Regular.ttf"
get OFL-patrickhand.txt "$G/patrickhand/OFL.txt"
