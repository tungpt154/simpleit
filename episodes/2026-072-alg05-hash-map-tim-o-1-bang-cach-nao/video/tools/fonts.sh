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
get PatrickHand-Regular.ttf "$GF/ofl/patrickhand/PatrickHand-Regular.ttf"
get OFL-patrickhand.txt "$GF/ofl/patrickhand/OFL.txt"
get Inter-VF.ttf "$GF/ofl/inter/Inter[opsz,wght].ttf"
get IBMPlexMono-Regular.ttf "$GF/ofl/ibmplexmono/IBMPlexMono-Regular.ttf"
get IBMPlexMono-Medium.ttf "$GF/ofl/ibmplexmono/IBMPlexMono-Medium.ttf"
get NotoSansMath-Regular.ttf "$GF/ofl/notosansmath/NotoSansMath-Regular.ttf"
get OFL-notosansmath.txt "$GF/ofl/notosansmath/OFL.txt"
get OFL-inter.txt "$GF/ofl/inter/OFL.txt"
get OFL-ibmplexmono.txt "$GF/ofl/ibmplexmono/OFL.txt"
cat > "$D/fonts.css" <<'CSS'
@font-face{font-family:'Patrick Hand';src:url('PatrickHand-Regular.ttf') format('truetype');font-weight:400;font-display:block}
@font-face{font-family:'Inter';src:url('Inter-VF.ttf') format('truetype');font-weight:100 900;font-style:normal;font-display:block}
@font-face{font-family:'IBM Plex Mono';src:url('IBMPlexMono-Regular.ttf') format('truetype');font-weight:400;font-display:block}
@font-face{font-family:'IBM Plex Mono';src:url('IBMPlexMono-Medium.ttf') format('truetype');font-weight:500;font-display:block}
@font-face{font-family:'Noto Sans Math';src:url('NotoSansMath-Regular.ttf') format('truetype');font-weight:400;font-display:block}
CSS
