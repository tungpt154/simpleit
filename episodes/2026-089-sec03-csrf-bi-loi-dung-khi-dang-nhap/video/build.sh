#!/bin/sh
# SEC-03 (spy-titles, 1080×1920, 24 fps) — dựng lại toàn bộ: sh video/build.sh   (chạy nền khi render: ~vài phút)
# Tiền đề: lời đọc đã có (assets/audio/vo.vi/*.wav + vo.json; KHÔNG tổng hợp lại). words.json chỉ dựng lại khi ALIGN=1 (Whisper).
set -eu
LIB=${LIB:-$HOME/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd)
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports"
SLUG=sec03-csrf-bi-loi-dung-khi-dang-nhap
[ "${ALIGN:-0}" = 1 ] && (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py")
python3 "$EP/research/code/onscreen_csrf.py"
python3 "$HERE/tools/prepare.py"
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"
node core/render/events.mjs "$HERE" --size 1080x1920
"$LIB/.venv/bin/python" "$HERE/mix.py"
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
node core/render/video.mjs "$HERE" --fps 24 --workers ${WORKERS:-3} --size 1080x1920 --out "$OUT/video.mp4"
sed -e 's/-crf 19/-crf 22/' core/render/mux.sh > "$OUT/mux_c.sh"
LEMO_COLOR=bt709 sh "$OUT/mux_c.sh" "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$SLUG.vi.mp4" 24 6
PO=${POSTER_T:-9.3}
node core/render/still.mjs "$HERE" "$PO" --size 1080x1920 --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_$PO.jpg" "$EP/exports/poster.jpg"
