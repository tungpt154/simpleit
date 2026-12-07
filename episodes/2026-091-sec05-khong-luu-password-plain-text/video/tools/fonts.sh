#!/bin/sh
# Font dùng trong phim (SIL OFL 1.1, ghi ở ../CREDITS và assets/LICENSES.md), không commit. Noto Sans (chữ, có tiếng Việt), IBM Plex Mono (code, thẻ nguồn), Source Serif 4 Italic (trích nguyên văn tiếng Anh). FORCE=1 để tải lại.
set -e
D=$(cd "$(dirname "$0")/.." && pwd)/fonts; mkdir -p "$D"; G=https://raw.githubusercontent.com/google/fonts/main/ofl
get() { [ -s "$D/$1" ] && [ -z "$FORCE" ] && return 0; curl -fsSL -g --retry 2 -o "$D/download.part" "$2" || { rm -f "$D/download.part"; echo "không tải được fonts/$1" >&2; exit 1; }; mv "$D/download.part" "$D/$1"; echo "fonts/$1"; }
get notosans_NotoSans.ttf "$G/notosans/NotoSans[wdth,wght].ttf"; get notosans_OFL.txt "$G/notosans/OFL.txt"
get ibmplexmono_IBMPlexMono-Regular.ttf "$G/ibmplexmono/IBMPlexMono-Regular.ttf"; get ibmplexmono_IBMPlexMono-SemiBold.ttf "$G/ibmplexmono/IBMPlexMono-SemiBold.ttf"; get ibmplexmono_OFL.txt "$G/ibmplexmono/OFL.txt"
get sourceserif4_SourceSerif4-Italic.ttf "$G/sourceserif4/SourceSerif4-Italic[opsz,wght].ttf"; get sourceserif4_OFL.txt "$G/sourceserif4/OFL.txt"
