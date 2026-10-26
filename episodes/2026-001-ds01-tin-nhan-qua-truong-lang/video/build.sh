#!/bin/sh
# Rebuild ds01:  sh build.sh    (OUT=<folder> to write elsewhere; default ../exports/_build)
# events -> mix (voice + foley + score) -> every frame -> mux (-14 LUFS, grain 0) -> exports/<id>.vi.all.mp4 ; captions/ds01.vi.srt from story.js
set -e
LIB=/Users/tungpt/lemo-opuscar
HERE=$(cd "$(dirname "$0")" && pwd)
EP=$(cd "$HERE/.." && pwd)
ID=$(basename "$EP")
OUT=${OUT:-$EP/exports/_build}
mkdir -p "$OUT" "$EP/captions"; export LIB OUT
cd "$LIB"
node core/render/events.mjs "$HERE" --size 1080x1920 --out "$OUT/events.json"
.venv/bin/python "$HERE/mix.py"
node core/render/video.mjs "$HERE" --fps 24 --workers 3 --size 1080x1920 --out "$OUT/video.mp4"
LEMO_COLOR=bt709 sh core/render/mux.sh "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$ID.vi.all.mp4" 24 0
node "$HERE/tools/srt.mjs" > "$OUT/cues.json" && .venv/bin/python core/render/srt.py "$OUT/cues.json" "$EP/captions/ds01.vi.srt"
echo "done -> $EP/exports/$ID.vi.all.mp4"
