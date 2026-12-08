#!/bin/sh
# IT-15 (iso-infographic, 1080x1920, 24 fps) — dựng lại toàn bộ: cd video && WORKERS=3 sh build.sh   (chạy nền: lệnh dài)
# Tiền đề: lời đọc đã có ở assets/audio/vo.vi/ (KHÔNG render lại). words.json chỉ dựng lại khi ALIGN=1 (Whisper).
set -eu
LIB=${LIB:-$HOME/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(dirname "$HERE"); ROOT=$(cd "$EP/../.." && pwd); ID=$(basename "$EP")
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports" "$EP/captions"
sh "$HERE/tools/fonts.sh"
if [ "${ALIGN:-0}" = 1 ] || [ ! -s "$HERE/words.json" ]; then (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py"); fi
python3 -B "$EP/research/code/onscreen_iso.py" >/dev/null
python3 "$HERE/tools/prepare.py" >"$OUT/prepare.log"
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"
node core/render/events.mjs "$HERE" --size 1080x1920
"$LIB/.venv/bin/python" "$HERE/mix.py"
node "$HERE/tools/check_center.mjs"
node "$HERE/tools/check_layout.mjs"
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
cp "$EP/exports/subtitles_vi.srt" "$EP/captions/subtitles_vi.srt"
node core/render/video.mjs "$HERE" --fps 24 --workers ${WORKERS:-3} --size 1080x1920 --out "$OUT/video.mp4"
LEMO_COLOR=bt709 sh core/render/mux.sh "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$ID.vi.all.mp4" 24 0
PO=${POSTER_T:-9.8}
node core/render/still.mjs "$HERE" "$PO" --size 1080x1920 --q nosub=1 --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_$PO.jpg" "$EP/exports/poster.jpg"
LOUDNORM_TP=${LOUDNORM_TP:--2.5} python3 "$ROOT/scripts/loudnorm.py" "$EP/exports/$ID.vi.all.mp4"
