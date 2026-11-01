#!/bin/sh
# Render the still pages of the style: the character model sheets (cast1-cast5) and the "Engineering" back of a print.  sh pages.sh   (OUT=<folder> to write elsewhere)
set -e
LIB=/Users/tungpt/lemo-opuscar
HERE=$(cd "$(dirname "$0")" && pwd)
OUT=${OUT:-$HERE/../out}
mkdir -p "$OUT/pages"; export LIB OUT
cd "$LIB"
for p in cast1 cast2 cast3 cast4 cast5 engineering; do
  node core/render/still.mjs "$HERE" 0 --size 1080x1920 --q "page=$p" --prefix "${p}_" --out "$OUT/pages"
done
echo "done → $OUT/pages"
