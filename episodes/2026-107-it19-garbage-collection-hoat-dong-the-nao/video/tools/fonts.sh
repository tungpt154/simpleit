#!/bin/sh
# Font (SIL OFL 1.1, ghi ở ../CREDITS): Itim + Pangolin, từ google/fonts. Tải vào fonts/ nếu chưa có (không commit). Dữ liệu nét (itim-strokes.json) sinh bằng tools/strokefont.py.
set -e
D=$(cd "$(dirname "$0")/.." && pwd)/fonts; mkdir -p "$D"
GF=https://raw.githubusercontent.com/google/fonts/main/ofl
get() { [ -s "$D/$1" ] && return 0; curl -fsSL --retry 2 -o "$D/dl.part" "$GF/$2" || { rm -f "$D/dl.part"; echo "không tải được $2" >&2; exit 1; }; mv "$D/dl.part" "$D/$1"; echo "fonts/$1"; }
get Itim-Regular.ttf itim/Itim-Regular.ttf
get Pangolin-Regular.ttf pangolin/Pangolin-Regular.ttf
if [ ! -s "$D/itim-strokes.json" ]; then
  V=$D/../out/fvenv; [ -x "$V/bin/python" ] || { python3 -m venv "$V" && "$V/bin/pip" -q install scikit-image fonttools numpy pillow; }
  "$V/bin/python" -W ignore "$D/../tools/strokefont.py"
fi
