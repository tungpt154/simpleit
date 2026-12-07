#!/bin/sh
# SEC-09 (pictogram-motion, 1080×1920, 24 fps) — dựng lại toàn bộ: sh video/build.sh   (chạy nền + log: sh video/build.sh > video/out/build.log 2>&1 &)
# Tiền đề: lời đọc đã tạo (scripts/tts/render.py --voice "Hải Đăng" --outro) → assets/audio/vo.vi/*.wav + vo.json (KHÔNG render lại). words.json chỉ dựng lại khi ALIGN=1.
set -eu
LIB=${LIB:-/Users/tungpt/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd)
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports"
SLUG=sec09-cors-co-phai-co-che-bao-mat-api
sh "$HERE/tools/fonts.sh"
[ "${ALIGN:-0}" = 1 ] && (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py")
python3 -I "$EP/research/code/onscreen_sec09.py"      # chạy lại đoạn code lên hình (assert)
python3 -I "$HERE/tools/onscreen.py"                  # chuỗi code/lệnh/kết quả → onscreen.json + chạy lại lệnh curl 3 dòng
python3 "$HERE/tools/prepare.py"
cd "$LIB"
"$LIB/.venv/bin/python" "$HERE/mix.py"
node "$HERE/tools/check_center.mjs" || echo "check_center: xem BUILD-NOTES"
node "$HERE/tools/check_layout.mjs" --step 0.1 || echo "check_layout: còn ngoại lệ — xem video/BUILD-NOTES.md"
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
node "$HERE/tools/video_png.mjs" "$HERE" --fps 24 --workers ${WORKERS:-3} --size 1080x1920 --out "$OUT/video.mp4"
LEMO_COLOR=bt709 sh core/render/mux.sh "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$SLUG.vi.mp4" 24 0
LOUDNORM_TP=-2.5 python3 "$ROOT/scripts/loudnorm.py" "$EP/exports/$SLUG.vi.mp4"
# faststart + khoá hình 2 s (QA M1, m9): mã hoá lại hình lần cuối (-g 48), chép nguyên âm thanh đã chuẩn hoá
F="$EP/exports/$SLUG.vi.mp4"; ffmpeg -loglevel error -y -i "$F" -c:v libx264 -preset slow -crf 17 -g 48 -keyint_min 48 -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a copy -movflags +faststart "$F.tmp.mp4" && mv "$F.tmp.mp4" "$F"
PO=${POSTER_T:-51.0}   # poster từ khung mp4 (PNG rồi JPEG bằng PIL: đúng màu mp4)
ffmpeg -loglevel error -y -ss "$PO" -i "$F" -frames:v 1 -update 1 "$OUT/poster.png" && python3 -c "from PIL import Image;Image.open('$OUT/poster.png').convert('RGB').save('$EP/exports/poster.jpg',quality=93)"
echo BUILD-DONE
