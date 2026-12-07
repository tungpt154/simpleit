#!/bin/sh
# SEC-06 (glass-product, 1080×1920, 24 fps) — dựng lại toàn bộ: sh video/build.sh
# Tiền đề: lời đọc đã tạo (scripts/tts/render.py --voice "Hải Đăng" --outro) → assets/audio/vo.vi/*.wav + vo.json (KHÔNG render lại). words.json chỉ dựng lại khi ALIGN=1 (Whisper).
set -eu
LIB=${LIB:-/Users/tungpt/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd)
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports"
SLUG=sec06-hashing-va-encryption-co-giong-nhau
sh "$HERE/tools/fonts.sh"
[ "${ALIGN:-0}" = 1 ] && (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py")
python3 "$EP/research/code/onscreen_sec06.py"      # chuỗi/số trên hình tính bằng code + chạy lại đoạn code hiển thị (python3, KHÔNG -I)
python3 "$HERE/tools/prepare.py"
cd "$LIB"
"$LIB/.venv/bin/python" "$HERE/mix.py"
node "$HERE/tools/check_center.mjs" || echo "check_center: xem BUILD-NOTES"
node "$HERE/tools/check_layout.mjs" --step 0.1 || echo "check_layout: còn ngoại lệ — đối chiếu video/BUILD-NOTES.md"
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
node "$HERE/tools/video_png.mjs" "$HERE" --fps 24 --workers ${WORKERS:-3} --size 1080x1920 --out "$OUT/video.mp4"
LEMO_COLOR=bt709 sh core/render/mux.sh "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$SLUG.vi.mp4" 24 0
PO=${POSTER_T:-14.7}
node core/render/still.mjs "$HERE" "$PO" --size 1080x1920 --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_$PO.jpg" "$EP/exports/poster.jpg"
LOUDNORM_TP=-2.5 python3 "$ROOT/scripts/loudnorm.py" "$EP/exports/$SLUG.vi.mp4"
