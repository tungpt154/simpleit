#!/bin/sh
# Font dùng trong phim (SIL OFL 1.1; ghi ở ../CREDITS và assets/LICENSES.md), không commit. Inter Tight (chữ vận hành, có tiếng Việt và ✓ ✗) + IBM Plex Mono (chrome máy và code). FORCE=1 để tải lại.
set -e
D=$(cd "$(dirname "$0")/.." && pwd)/fonts; mkdir -p "$D"; G=https://raw.githubusercontent.com/google/fonts/main/ofl
get() { [ -s "$D/$1" ] && [ -z "$FORCE" ] && return 0; curl -fsSL -g --retry 2 -o "$D/download.part" "$2" || { rm -f "$D/download.part"; echo "không tải được fonts/$1" >&2; exit 1; }; mv "$D/download.part" "$D/$1"; echo "fonts/$1"; }
get InterTight.ttf "$G/intertight/InterTight[wght].ttf"; get OFL-intertight.txt "$G/intertight/OFL.txt"
get IBMPlexMono-Regular.ttf "$G/ibmplexmono/IBMPlexMono-Regular.ttf"; get IBMPlexMono-Medium.ttf "$G/ibmplexmono/IBMPlexMono-Medium.ttf"; get IBMPlexMono-SemiBold.ttf "$G/ibmplexmono/IBMPlexMono-SemiBold.ttf"; get OFL-ibmplexmono.txt "$G/ibmplexmono/OFL.txt"
cat > "$D/fonts.css" <<'CSS'
@font-face{font-family:'InterTight';src:url('InterTight.ttf');font-weight:100 900}
@font-face{font-family:'PlexMono';src:url('IBMPlexMono-Regular.ttf');font-weight:400}
@font-face{font-family:'PlexMono';src:url('IBMPlexMono-Medium.ttf');font-weight:500}
@font-face{font-family:'PlexMono';src:url('IBMPlexMono-SemiBold.ttf');font-weight:600 700}
CSS
