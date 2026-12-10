#!/bin/sh
# Font (SIL OFL 1.1, ghi ở ../CREDITS): Mali Bold + Patrick Hand từ google/fonts. Tải vào fonts/ nếu chưa có (không commit).
set -e
D=$(cd "$(dirname "$0")/.." && pwd)/fonts; mkdir -p "$D"
GF=https://raw.githubusercontent.com/google/fonts/main/ofl
get() { [ -s "$D/$1" ] && return 0; curl -fsSL --retry 2 -o "$D/$1.part" "$GF/$2" && mv "$D/$1.part" "$D/$1"; }
get Mali-Bold.ttf mali/Mali-Bold.ttf; get OFL-mali.txt mali/OFL.txt
get PatrickHand-Regular.ttf patrickhand/PatrickHand-Regular.ttf; get OFL-patrickhand.txt patrickhand/OFL.txt
