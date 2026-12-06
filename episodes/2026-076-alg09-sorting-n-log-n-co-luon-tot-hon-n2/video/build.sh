#!/bin/sh
# ALG-09 (swiss-motion, 1080×1920, 24 fps) — dựng lại toàn bộ: sh video/build.sh
# Tiền đề: lời đọc đã tạo (scripts/tts/render.py --voice "Hải Đăng" --outro) → assets/audio/vo.vi/*.wav + vo.json (KHÔNG render lại). words.json chỉ dựng lại khi ALIGN=1 (Whisper, chậm).
set -eu
LIB=${LIB:-/Users/tungpt/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd)
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports"
SLUG=alg09-sorting-n-log-n-co-luon-tot-hon-n2
sh "$HERE/tools/fonts.sh"
[ "${ALIGN:-0}" = 1 ] && (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py")
python3 "$HERE/tools/make_onscreen.py"
python3 "$HERE/tools/prepare.py"
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py" || true
node core/render/events.mjs "$HERE" --size 1080x1920
"$LIB/.venv/bin/python" "$HERE/mix.py"
node "$HERE/tools/check_center.mjs"
node "$HERE/tools/check_pixels.mjs" || echo "check_pixels: xem BUILD-NOTES"
node "$HERE/tools/check_layout.mjs" || echo "check_layout: còn lỗi"
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
node core/render/video.mjs "$HERE" --fps 24 --workers ${WORKERS:-3} --size 1080x1920 --out "$OUT/video.mp4"
sed 's/^CEIL=-1.6/CEIL=${CEIL:--1.6}/' core/render/mux.sh > "$OUT/mux_c.sh"
CEIL=-2.9 LEMO_COLOR=bt709 sh "$OUT/mux_c.sh" "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$SLUG.vi.mp4" 24 0
PO=${POSTER_T:-5.6}
node core/render/still.mjs "$HERE" "$PO" --size 1080x1920 --q "nosub=1" --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_$PO.jpg" "$EP/exports/poster.jpg"
(cd "$ROOT" && LOUDNORM_TP=${LOUDNORM_TP:--2.5} python3 scripts/loudnorm.py "episodes/$(basename "$EP")/exports/$SLUG.vi.mp4")
