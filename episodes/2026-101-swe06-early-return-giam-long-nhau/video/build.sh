#!/bin/sh
# SWE-06 circuit-board (1080x1920, 30 fps). Rebuild: cd video && WORKERS=3 sh build.sh
# Prerequisite: the voice already rendered (assets/audio/vo.vi/) — never re-rendered here.
set -eu
LIB=${LIB:-"$HOME/lemo-opuscar"}
VIDEO=$(cd "$(dirname "$0")" && pwd); EP=$(dirname "$VIDEO"); ROOT=$(cd "$EP/../.." && pwd); ID=$(basename "$EP")
mkdir -p "$VIDEO/out" "$EP/exports" "$EP/captions"
sh "$VIDEO/tools/fonts.sh"
if [ ! -s "$VIDEO/words.json" ] || [ "$EP/assets/audio/vo.vi/vo.json" -nt "$VIDEO/words.json" ]; then "$ROOT/scripts/tts/tts.sh" "$VIDEO/tools/align.py"; fi
python3 -B "$EP/research/code/verify.py" >/dev/null
python3 "$VIDEO/tools/prepare.py" >"$VIDEO/out/prepare.log"
python3 -B "$EP/research/code/onscreen_circuit.py"
node "$LIB/core/render/events.mjs" "$VIDEO" --size 1080x1920
"$LIB/.venv/bin/python" "$VIDEO/tools/mix.py"
python3 -c "import json;T=json.load(open('$VIDEO/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$VIDEO/out/cues.json','w'),ensure_ascii=False)"
python3 "$LIB/core/render/srt.py" "$VIDEO/out/cues.json" "$EP/captions/subtitles_vi.srt"
cp "$EP/captions/subtitles_vi.srt" "$EP/exports/subtitles_vi.srt"
node "$VIDEO/tools/check-layout.mjs" "$VIDEO" "$LIB" --step 0.1
node "$LIB/core/render/video.mjs" "$VIDEO" --fps 30 --workers "${WORKERS:-3}" --size 1080x1920 --out "$VIDEO/out/animation.mp4"
LEMO_COLOR=bt709 sh "$LIB/core/render/mux.sh" "$VIDEO/out/animation.mp4" "$VIDEO/out/mix.wav" "$EP/exports/$ID.vi.all.mp4" 30 0
LOUDNORM_TP=-2.5 python3 "$ROOT/scripts/loudnorm.py" "$EP/exports/$ID.vi.all.mp4"
node "$LIB/core/render/still.mjs" "$VIDEO" 3.4 --size 1080x1920 --q nosub=1 --out "$VIDEO/out" --prefix poster_
cp "$VIDEO/out/poster_3.4.jpg" "$EP/exports/poster.jpg"
