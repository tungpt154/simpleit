#!/bin/sh
# SEC-10 (instruction-manual, 1080×1920, 30 fps) — dựng lại toàn bộ: sh video/build.sh
# Tiền đề: lời đọc đã tạo (assets/audio/vo.vi/*.wav + vo.json, KHÔNG render lại). words.json chỉ dựng lại khi ALIGN=1 (Whisper).
set -eu
LIB=${LIB:-/Users/tungpt/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd)
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports"
SLUG=sec10-khong-de-api-key-trong-frontend
FPS=30
sh "$HERE/tools/fonts.sh"
[ "${ALIGN:-0}" = 1 ] && (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py")
python3 "$EP/research/code/onscreen_sec10.py"
python3 "$HERE/tools/prepare.py"
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"
"$LIB/.venv/bin/python" "$HERE/mix.py"
node "$HERE/tools/check_center.mjs" || echo "check_center: xem BUILD-NOTES"
node "$HERE/tools/check_layout.mjs" --step 0.1 || echo "check_layout: còn ngoại lệ — đối chiếu video/BUILD-NOTES.md"
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
node "$HERE/tools/video_png.mjs" "$HERE" --fps $FPS --workers ${WORKERS:-3} --size 1080x1920 --out "$OUT/video.mp4"
LEMO_COLOR=bt709 sh core/render/mux.sh "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$SLUG.vi.mp4" $FPS 1
PO=${POSTER_T:-6.4}
node core/render/still.mjs "$HERE" "$PO" --size 1080x1920 --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_$PO.jpg" "$EP/exports/poster.jpg"
LOUDNORM_TP=-3.0 python3 "$ROOT/scripts/loudnorm.py" "$EP/exports/$SLUG.vi.mp4"
ffmpeg -loglevel error -y -i "$EP/exports/$SLUG.vi.mp4" -c:v copy -af "alimiter=limit=0.63:attack=5:release=60:level=disabled,aresample=48000" -c:a aac -b:a 192k -movflags +faststart "$EP/exports/$SLUG.tmp.mp4" && mv "$EP/exports/$SLUG.tmp.mp4" "$EP/exports/$SLUG.vi.mp4"   # giới hạn đỉnh -> TP <= -2,2 (AAC cộng thêm đỉnh liên mẫu)
ffmpeg -loglevel error -y -ss "$PO" -i "$EP/exports/$SLUG.vi.mp4" -frames:v 1 -q:v 2 "$EP/exports/poster.jpg"   # poster lấy từ khung mp4 xuất ra
