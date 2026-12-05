#!/bin/sh
# Font dùng trong phim (SIL OFL 1.1, ghi ở ../CREDITS), không commit. Tải vào fonts/ từ google/fonts (ghim một commit) và JetBrains/JetBrainsMono.
set -e
D=$(cd "$(dirname "$0")/.." && pwd)/fonts; mkdir -p "$D"
GF=https://raw.githubusercontent.com/google/fonts/86aced91de05cd4f96a06838124cca45be337b2b
get() {
  [ -s "$D/$1" ] && [ -z "$FORCE" ] && return 0
  curl -fsSL -g --retry 2 -o "$D/download.part" "$2" ||
    { rm -f "$D/download.part"; echo "không tải được fonts/$1 từ $2" >&2; exit 1; }
  mv "$D/download.part" "$D/$1"; echo "fonts/$1"
}
get STIXTwoText.ttf "$GF/ofl/stixtwotext/STIXTwoText[wght].ttf"
get STIXTwoText-Italic.ttf "$GF/ofl/stixtwotext/STIXTwoText-Italic[wght].ttf"
get JetBrainsMono-var.ttf "https://raw.githubusercontent.com/JetBrains/JetBrainsMono/19371302b95d218af43299bce79ddbddd0bc364d/fonts/variable/JetBrainsMono[wght].ttf"
get OFL-stix.txt "$GF/ofl/stixtwotext/OFL.txt"
cat > "$D/fonts.css" <<'EOF'
@font-face{font-family:STIX;src:url(STIXTwoText.ttf) format('truetype');font-weight:400 700;font-style:normal;font-display:block}
@font-face{font-family:STIX;src:url(STIXTwoText-Italic.ttf) format('truetype');font-weight:400 700;font-style:italic;font-display:block}
@font-face{font-family:JBMono;src:url(JetBrainsMono-var.ttf) format('truetype');font-weight:100 800;font-display:block}
EOF
