#!/bin/sh
# SEC-08 HTTPS có bảo vệ mọi thứ? (circuit-board, 1080x1920, 30 fps) - dựng lại toàn bộ: sh video/build.sh
# Tiền đề: lời đọc đã tạo (scripts/tts/render.py --voice "Hải Đăng" --outro) -> assets/audio/vo.vi/*.wav + vo.json (KHÔNG render lại). words.json chỉ dựng lại khi ALIGN=1 (Whisper).
# fps = 30 (STYLE.md: --fps 30 cho video.mjs, 30 cho mux.sh; ghi đè ví dụ 24 fps của DIRECTOR/TECHNIQUE).
set -eu
LIB=${LIB:-/Users/tungpt/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd)
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports"
SLUG=sec08-https-co-bao-ve-moi-thu
[ "${ALIGN:-0}" = 1 ] && (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py")
python3 -I "$EP/research/code/onscreen_sec08.py"
python3 -I "$HERE/tools/mk_strings.py"
node "$HERE/tools/check_font.mjs"
python3 "$HERE/tools/prepare.py"
cd "$LIB"
"$LIB/.venv/bin/python" "$HERE/mix.py"
node "$HERE/tools/check_layout.mjs" || echo "check_layout: xem BUILD-NOTES.md"
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text']} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
node "$HERE/tools/video_png.mjs" "$HERE" --fps 30 --workers ${WORKERS:-3} --size 1080x1920 --out "$OUT/video.mp4"
sed -e 's/^CEIL=-1.6/CEIL=${CEIL:--1.6}/' -e 's/-crf 19/-crf 22/' core/render/mux.sh > "$OUT/mux_c.sh"
CEIL=-1.9 LEMO_COLOR=bt709 sh "$OUT/mux_c.sh" "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$SLUG.vi.mp4" 30 0
( cd "$ROOT" && LOUDNORM_TP=-2.5 python3 scripts/loudnorm.py "$EP/exports/$SLUG.vi.mp4" )
PO=${POSTER_T:-4.0}
ffmpeg -y -loglevel error -ss "$PO" -i "$EP/exports/$SLUG.vi.mp4" -frames:v 1 -vf "scale=out_range=pc:out_color_matrix=bt709,format=yuvj420p" -q:v 2 "$EP/exports/poster.jpg"
# M1: bước CUỐI - đưa moov lên trước mdat (loudnorm remux làm mất faststart), rồi kiểm atom
ffmpeg -y -loglevel error -i "$EP/exports/$SLUG.vi.mp4" -c copy -movflags +faststart "$OUT/final_fs.mp4" && mv "$OUT/final_fs.mp4" "$EP/exports/$SLUG.vi.mp4"
python3 - "$EP/exports/$SLUG.vi.mp4" <<'PY'
import sys,struct
f=open(sys.argv[1],'rb');o=[]
while True:
    h=f.read(8)
    if len(h)<8:break
    s,t=struct.unpack('>I4s',h);o.append(t.decode())
    if s==1:s=struct.unpack('>Q',f.read(8))[0];f.seek(s-16,1)
    else:f.seek(s-8,1)
print('atoms',o);assert o.index('moov')<o.index('mdat'),'moov sau mdat'
PY
