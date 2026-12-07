#!/bin/sh
# SEC-07 (security-xray, 1080×1920, 30 fps) — dựng lại toàn bộ: sh video/build.sh
# Tiền đề: lời đọc đã tạo (assets/audio/vo.vi/*.wav + vo.json; KHÔNG render lại). words.json chỉ dựng lại khi ALIGN=1 (Whisper).
set -eu
LIB=${LIB:-/Users/tungpt/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd)
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports"
SLUG=sec07-jwt-co-thuc-su-an-toan
sh "$HERE/tools/fonts.sh"
[ "${ALIGN:-0}" = 1 ] && (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py")
python3 -I "$EP/research/code/onscreen_sec07.py"
python3 "$HERE/tools/prepare.py"
"$LIB/.venv/bin/python" "$HERE/mix.py"
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
cd "$LIB"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
node "$HERE/tools/video_png.mjs" "$HERE" --fps 30 --workers ${WORKERS:-3} --size 1080x1920 --out "$OUT/video.mp4"
sed -e 's/^CEIL=-1.6/CEIL=${CEIL:--1.6}/' -e 's/-crf 19/-crf 21/' core/render/mux.sh > "$OUT/mux_c.sh"
CEIL=-2.2 LEMO_COLOR=bt709 sh "$OUT/mux_c.sh" "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$SLUG.vi.mp4" 30 0
LOUDNORM_TP=-2.5 python3 "$ROOT/scripts/loudnorm.py" "$EP/exports/$SLUG.vi.mp4"
PO=${POSTER_T:-31.2}   # B4b: cả hai tem True và False đã hiện
ffmpeg -loglevel error -y -ss "$PO" -i "$EP/exports/$SLUG.vi.mp4" -frames:v 1 -q:v 2 "$EP/exports/poster.jpg"
ffmpeg -loglevel error -y -i "$EP/exports/$SLUG.vi.mp4" -c copy -movflags +faststart "$OUT/fs.mp4" && mv "$OUT/fs.mp4" "$EP/exports/$SLUG.vi.mp4"
