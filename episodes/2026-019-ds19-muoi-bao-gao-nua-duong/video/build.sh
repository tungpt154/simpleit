#!/bin/sh
# Rebuild ds19:  sh build.sh    (OUT=<folder> to write elsewhere; default ../exports/_build)
# events -> mix (voice + foley + score) -> every frame -> mux (-14 LUFS, grain 0) -> exports/<id>.vi.all.mp4 ; captions/ds19.vi.srt from story.js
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
sed "s/TP=-1.2/TP=-1.8/g" core/render/mux.sh > "$OUT/mux_tp.sh"   # true peak target -1.8 dBTP (AAC overshoot leaves it at about -1.5)
LEMO_COLOR=bt709 sh "$OUT/mux_tp.sh" "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$ID.vi.all.mp4" 24 0
node "$HERE/tools/srt.mjs" > "$OUT/cues.json" && .venv/bin/python core/render/srt.py "$OUT/cues.json" "$EP/captions/ds19.vi.srt"
node "$HERE/tools/srt_tail.mjs" > "$OUT/tail.json"
python3 - "$OUT/tail.json" "$EP/captions/ds19.vi.srt" <<'PY'
import sys, json
def fmt(s):
    ms = int(round(s * 1000)); return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"
cues = json.load(open(sys.argv[1], encoding='utf-8')); txt = open(sys.argv[2], encoding='utf-8').read().rstrip('\n'); n = txt.count('-->')
add = '\n'.join(f"{n + i + 1}\n{fmt(c['t0'])} --> {fmt(c['t1'])}\n{c['text']}\n" for i, c in enumerate(cues))
open(sys.argv[2], 'w', encoding='utf-8').write(txt + '\n\n' + add)
PY
echo "done -> $EP/exports/$ID.vi.all.mp4"
