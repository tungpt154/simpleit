#!/bin/sh
# Render the finished cut from the episode folder.
set -eu
LIB=${LIB:-"$HOME/lemo-opuscar"}
VIDEO=$(cd "$(dirname "$0")" && pwd)
EP=$(dirname "$VIDEO")
ROOT=$(cd "$EP/../.." && pwd)
ID=$(basename "$EP")
VO="$EP/assets/audio/vo.vi/vo.json"
mkdir -p "$VIDEO/out" "$EP/exports" "$EP/captions"
sh "$VIDEO/tools/fonts.sh"
if [ ! -s "$VO" ]; then
  "$ROOT/scripts/tts/tts.sh" "$ROOT/scripts/tts/render.py" "$EP" --voice "Hải Đăng" --outro --verify 3
elif [ ! -s "$EP/assets/audio/vo.vi/vo.vi.wav" ]; then
  "$ROOT/scripts/tts/tts.sh" "$VIDEO/tools/voice.py"
fi
if [ ! -s "$VIDEO/words.json" ] || [ "$VO" -nt "$VIDEO/words.json" ]; then
  "$ROOT/scripts/tts/tts.sh" "$VIDEO/tools/align.py"
fi
python3 -B "$EP/research/code/verify.py"
python3 "$VIDEO/tools/prepare.py"
"$ROOT/scripts/tts/tts.sh" "$VIDEO/tools/mix.py"
python3 - "$VIDEO" <<'PY'
import json
from pathlib import Path
import sys

video = Path(sys.argv[1])
data = json.loads((video / 'timeline.json').read_text())
(video / 'out/cues.json').write_text(json.dumps(data['cues'], ensure_ascii=False))
PY
python3 "$LIB/core/render/srt.py" "$VIDEO/out/cues.json" "$EP/captions/subtitles_vi.srt"
cp "$EP/captions/subtitles_vi.srt" "$EP/exports/subtitles_vi.srt"
node "$VIDEO/tools/check-layout.mjs" "$VIDEO" "$LIB"
node "$LIB/core/render/video.mjs" "$VIDEO" --fps 24 --workers "${WORKERS:-3}" --size 1080x1920 --out "$VIDEO/out/animation.mp4"
LEMO_COLOR=bt709 sh "$LIB/core/render/mux.sh" "$VIDEO/out/animation.mp4" "$VIDEO/out/mix.wav" "$EP/exports/$ID.vi.all.mp4" 24 0
node "$LIB/core/render/still.mjs" "$VIDEO" 0 --size 1080x1920 --q nosub=1 --out "$VIDEO/out"
cp "$VIDEO/out/t_0.jpg" "$EP/exports/poster.jpg"
