#!/bin/sh
# Rebuild the style demo film from scratch:  sh build.sh        (OUT=<folder> sends everything it writes there)
set -e
LIB=/Users/tungpt/lemo-opuscar      # the Lemo-Opuscar library (setup.sh prints it)
HERE=$(cd "$(dirname "$0")" && pwd)
OUT=${OUT:-$HERE/../out}            # outside demo/: renders, events, mix, poster
mkdir -p "$OUT"; export LIB OUT
cd "$LIB"
node core/render/events.mjs "$HERE" --size 1080x1920 --out "$OUT/events.json"        # timeline → sound events
.venv/bin/python "$HERE/mix.py"                                                      # foley + score → $OUT/mix.wav
node core/render/video.mjs "$HERE" --fps 24 --workers 3 --size 1080x1920 --out "$OUT/video.mp4"   # every frame → picture
sh core/render/mux.sh "$OUT/video.mp4" "$OUT/mix.wav" "$OUT/test.mp4" 24 0          # master at -14 LUFS, grain 0 (the paper is the grain)
node core/render/still.mjs "$HERE" 9.5 --size 1080x1920 --out "$OUT/poster"          # poster frame
cp "$OUT/poster/t_9.5.jpg" "$OUT/test.jpg"
echo "done → $OUT/test.mp4"
