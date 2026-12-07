#!/bin/sh
# Font dùng trong phim (SIL OFL 1.1, ghi ở ../CREDITS), không commit. Tải vào fonts/ từ google/fonts (ghim một commit).
# Có sẵn thì giữ; FORCE=1 để tải lại. build.sh chạy script này đầu tiên.
set -e
D=$(cd "$(dirname "$0")/.." && pwd)/fonts; mkdir -p "$D"
GF=https://raw.githubusercontent.com/google/fonts/86aced91de05cd4f96a06838124cca45be337b2b
get() {
  [ -s "$D/$1" ] && [ -z "$FORCE" ] && return 0
  curl -fsSL -g --retry 2 -o "$D/download.part" "$2" ||
    { rm -f "$D/download.part"; echo "không tải được fonts/$1 từ $2" >&2; exit 1; }
  mv "$D/download.part" "$D/$1"; echo "fonts/$1"
}
get Baloo2-VF.ttf "$GF/ofl/baloo2/Baloo2[wght].ttf"
get IBMPlexMono-Regular.ttf "$GF/ofl/ibmplexmono/IBMPlexMono-Regular.ttf"
get IBMPlexMono-Medium.ttf "$GF/ofl/ibmplexmono/IBMPlexMono-Medium.ttf"
get OFL-baloo2.txt "$GF/ofl/baloo2/OFL.txt"
get OFL-ibmplexmono.txt "$GF/ofl/ibmplexmono/OFL.txt"
cat > "$D/fonts.css" <<'CSS'
@font-face{font-family:'Baloo 2';src:url('Baloo2-VF.ttf') format('truetype');font-weight:400 800;font-style:normal;font-display:block}
@font-face{font-family:'IBM Plex Mono';src:url('IBMPlexMono-Regular.ttf') format('truetype');font-weight:400;font-display:block}
@font-face{font-family:'IBM Plex Mono';src:url('IBMPlexMono-Medium.ttf') format('truetype');font-weight:500;font-display:block}
CSS
