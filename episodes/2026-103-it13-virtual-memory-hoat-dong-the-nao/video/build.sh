#!/bin/sh
# IT-13 (blueprint, 1080×1920, 24 fps) — dựng lại toàn bộ: cd video && WORKERS=3 sh build.sh   (chạy nền, ~3–5 phút)
# Tiền đề: lời đọc đã tạo (assets/audio/vo.vi/*.wav + vo.json — KHÔNG render lại). words.json dựng lại khi ALIGN=1.
# Sau build: LOUDNORM_TP=-2.5 python3 scripts/loudnorm.py exports/<slug>.vi.mp4 (từ gốc repo) đúng MỘT lần, rồi đo lại.
set -eu
LIB=${LIB:-$HOME/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd)
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports" "$EP/captions"
SLUG=it13-virtual-memory-hoat-dong-the-nao
[ "${ALIGN:-0}" = 1 ] && (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py")
python3 "$HERE/tools/prepare.py"
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"
node core/render/events.mjs "$HERE" --size 1080x1920
"$LIB/.venv/bin/python" "$HERE/mix.py"
node "$HERE/tools/check_center.mjs" || echo "check_center: xem log"
node "$HERE/tools/check_layout.mjs" --step 0.05 || echo "check_layout: còn lỗi — xem log"
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
cp "$EP/exports/subtitles_vi.srt" "$EP/captions/subtitles_vi.srt"
node core/render/video.mjs "$HERE" --fps 24 --workers ${WORKERS:-3} --size 1080x1920 --out "$OUT/video.mp4"
sed 's/^CEIL=-1.6/CEIL=${CEIL:--1.6}/' core/render/mux.sh > "$OUT/mux_c.sh"
CEIL=-1.9 LEMO_COLOR=bt709 sh "$OUT/mux_c.sh" "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$SLUG.vi.mp4" 24 0
PO=${POSTER_T:-9.0}
node core/render/still.mjs "$HERE" "$PO" --size 1080x1920 --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_$PO.jpg" "$EP/exports/poster.jpg"
