#!/bin/sh
# Font dùng trong phim (SIL OFL 1.1, ghi trong ../CREDITS) không nằm trong git. Script này tải vào fonts/ (bản JetBrains Mono ghim theo commit;
# bản variable đủ glyph tiếng Việt). Đã có file thì giữ; FORCE=1 tải lại. build.sh chạy script này đầu tiên.
set -e
D=$(cd "$(dirname "$0")/.." && pwd)/fonts; mkdir -p "$D"
get() {
  [ -s "$D/$1" ] && [ -z "$FORCE" ] && return 0
  curl -fsSL -g --retry 2 -o "$D/download.part" "$2" || { rm -f "$D/download.part"; echo "✗ không tải được fonts/$1 từ $2" >&2; exit 1; }
  mv "$D/download.part" "$D/$1"; echo "fonts/$1"
}
get JetBrainsMono-var.ttf "https://raw.githubusercontent.com/JetBrains/JetBrainsMono/19371302b95d218af43299bce79ddbddd0bc364d/fonts/variable/JetBrainsMono[wght].ttf"
[ -s "$D/OFL-jetbrainsmono.txt" ] || curl -fsSL -o "$D/OFL-jetbrainsmono.txt" https://raw.githubusercontent.com/JetBrains/JetBrainsMono/19371302b95d218af43299bce79ddbddd0bc364d/OFL.txt || true
cat > "$D/fonts.css" <<'C'
@font-face{font-family:JBMono;src:url(JetBrainsMono-var.ttf) format('truetype');font-weight:100 800;font-display:block}
C
