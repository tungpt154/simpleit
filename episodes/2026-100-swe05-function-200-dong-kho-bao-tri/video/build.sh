#!/bin/sh
# SWE-05 (assembly-line-diagram, 1080×1920, 24 fps) — dựng lại toàn bộ: cd video && WORKERS=3 sh build.sh
# Tiền đề: lời đọc đã có (assets/audio/vo.vi/) — KHÔNG render lại giọng.
set -eu
LIB=${LIB:-$HOME/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd); ID=$(basename "$EP")
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports" "$EP/captions"
sh "$HERE/tools/fonts.sh"
if [ ! -s "$HERE/words.json" ] || [ "$EP/assets/audio/vo.vi/vo.json" -nt "$HERE/words.json" ]; then (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py"); fi
python3 -B "$EP/research/code/verify.py" > "$OUT/verify.log"          # chạy lại demo: before == after == kết quả trên hình
python3 "$EP/research/code/onscreen_swe05.py" > "$OUT/onscreen.log"   # code/kết quả trên hình, có assert → onscreen.json
python3 "$HERE/tools/prepare.py"                                       # mốc hình + phụ đề → timeline.json
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"
node core/render/events.mjs "$HERE" --size 1080x1920
"$LIB/.venv/bin/python" "$HERE/mix.py"
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/captions/subtitles_vi.srt"
cp "$EP/captions/subtitles_vi.srt" "$EP/exports/subtitles_vi.srt"
node "$HERE/tools/check-layout.mjs" "$HERE" --step ${CHECK_STEP:-0.5} || echo "check-layout: có cảnh báo (xem log; cảnh báo chuyển cảnh đã ghi trong storyboard)"
node core/render/video.mjs "$HERE" --fps 24 --workers ${WORKERS:-3} --size 1080x1920 --out "$OUT/animation.mp4"
LEMO_COLOR=bt709 sh core/render/mux.sh "$OUT/animation.mp4" "$OUT/mix.wav" "$EP/exports/$ID.vi.all.mp4" 24 0
node core/render/still.mjs "$HERE" ${POSTER_T:-0} --size 1080x1920 --q nosub=1 --out "$OUT/poster" --prefix po_
cp "$OUT/poster/po_${POSTER_T:-0}.jpg" "$EP/exports/poster.jpg"
LOUDNORM_TP=-2.0 python3 "$ROOT/scripts/loudnorm.py" "$EP/exports/$ID.vi.all.mp4"
# v2.1: mix.py đã bớt đỉnh giọng/foley (mix -15.x LUFS, đỉnh thấp hơn) nên alimiter cuối chỉ cắt nhẹ vài trăm mẫu (<= ~3 dB); đo lại LUFS/TP sau build
ffmpeg -loglevel error -y -i "$EP/exports/$ID.vi.all.mp4" -c:v copy -af "alimiter=limit=0.8:attack=5:release=80:level=disabled,aresample=48000" -c:a aac -b:a 192k "$EP/exports/tmp.mp4" && mv "$EP/exports/tmp.mp4" "$EP/exports/$ID.vi.all.mp4"
