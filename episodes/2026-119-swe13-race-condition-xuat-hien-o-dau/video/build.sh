#!/bin/sh
# SWE-13 (pip-simulation, 1080x1920, 24 fps). Rebuild all with one command: cd video && WORKERS=2 sh build.sh
# Prerequisite: the voice is already rendered (assets/audio/vo.vi/): scripts/tts/tts.sh scripts/tts/render.py episodes/<id> --voice "Hải Đăng" --outro --verify 3
set -eu
LIB=${LIB:-"$HOME/lemo-opuscar"}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(dirname "$HERE"); ROOT=$(cd "$EP/../.." && pwd)
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports" "$EP/captions"
NAME=swe13-race-condition-xuat-hien-o-dau
sh "$HERE/tools/fonts.sh"
if [ ! -s "$HERE/words.json" ] || [ "$EP/assets/audio/vo.vi/vo.json" -nt "$HERE/words.json" ]; then (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py"); fi
python3 -B "$EP/research/code/verify.py" >/dev/null
python3 -B "$EP/research/code/onscreen_pip.py"
python3 "$HERE/tools/prepare.py" >"$OUT/prepare.log"
python3 -B "$EP/research/code/onscreen_pip.py"            # again: now also checks timeline.json against the checked demo
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"
node core/render/events.mjs "$HERE" --size 1080x1920
"$LIB/.venv/bin/python" "$HERE/mix.py"
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/captions/subtitles_vi.srt"
cp "$EP/captions/subtitles_vi.srt" "$EP/exports/subtitles_vi.srt"
node core/render/video.mjs "$HERE" --fps 24 --workers "${WORKERS:-2}" --size 1080x1920 --out "$OUT/animation.mp4"
LEMO_COLOR=bt709 sh core/render/mux.sh "$OUT/animation.mp4" "$OUT/mix.wav" "$EP/exports/$NAME.vi.mp4" 24 0
LOUDNORM_TP=-2.5 python3 "$ROOT/scripts/loudnorm.py" "$EP/exports/$NAME.vi.mp4"
node core/render/still.mjs "$HERE" "$(python3 -c "import json;print(json.load(open('$HERE/timeline.json'))['K']['poster'])")" --size 1080x1920 --q nosub=1 --out "$OUT" --prefix poster_
cp "$OUT"/poster_*.jpg "$EP/exports/poster.jpg"
