#!/bin/sh
# ds59 build: captions/timing from the real VO -> mix -> render 24 fps -> mux (-14 LUFS). Run: cd video && bash build.sh
set -eu
LIB=${LIB:-/Users/tungpt/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd)
EP=$(cd "$HERE/.." && pwd)
ID=$(basename "$EP")
OUT=${OUT:-$HERE/out}
export LIB OUT
mkdir -p "$OUT" "$EP/exports"
python3 "$HERE/tools/extend-pauses.py"
# word times MUST be measured on the extended VO (vo.json / beat_XX.wav starts), i.e. after extend-pauses and before prepare.
ROOT=$(cd "$EP/../.." && pwd)
(cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py")
python3 "$HERE/tools/prepare.py"
"$LIB/.venv/bin/python" "$HERE/mix.py"
cd "$LIB"
node core/render/video.mjs "$HERE" --fps 24 --workers ${WORKERS:-2} --size 1080x1920 --out "$OUT/video.mp4"
sed 's/TP=-1.2/TP=-1.8/g' core/render/mux.sh > "$OUT/mux_tp.sh"
LEMO_COLOR=bt709 sh "$OUT/mux_tp.sh" "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$ID.vi.all.mp4" 24 0
cd "$EP/exports"
HASH=$(md5 -q "$ID.vi.all.mp4")
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$ID.vi.all.mp4")
echo "{\"id\": \"$ID\", \"md5\": \"$HASH\", \"duration_sec\": $DUR, \"fps\": 24, \"size\": \"1080x1920\", \"codec\": \"h264\", \"acodec\": \"aac\", \"rendered_at\": \"$(date -u +%Y-%m-%dT%H:%M:%SZ)\"}" > render-log.json
cat render-log.json
