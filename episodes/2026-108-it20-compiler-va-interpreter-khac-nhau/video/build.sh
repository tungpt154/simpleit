#!/bin/sh
# IT-20 (sketchnote, 1080×1920, 24 fps) — dựng lại toàn bộ: cd video && WORKERS=2 sh build.sh
# Tiền đề: lời đọc đã tạo (scripts/tts/tts.sh scripts/tts/render.py episodes/<id> --voice "Hải Đăng" --outro --verify 3).
set -eu
LIB=${LIB:-/Users/tungpt/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd)
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports" "$EP/captions"
sh "$HERE/tools/fonts.sh"
[ -s "$HERE/glyphs.json" ] || "$LIB/.venv/bin/python" "$HERE/tools/skeleton.py"
[ -s "$HERE/words.json" ] || (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py")
python3 "$HERE/tools/prepare.py"                                 # mốc hình + phụ đề → timeline.json
python3 -I "$EP/research/code/onscreen_demo.py"                  # assert chữ trên hình nhịp 1, 5
python3 "$HERE/tools/onscreen.py"                                # code/kết quả/listing dis từ máy → onscreen.json
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"
node core/render/events.mjs "$HERE" --size 1080x1920
"$LIB/.venv/bin/python" "$HERE/mix.py"
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
cp "$EP/exports/subtitles_vi.srt" "$EP/captions/subtitles_vi.srt"
node core/render/video.mjs "$HERE" --fps 24 --workers ${WORKERS:-2} --size 1080x1920 --out "$OUT/video.mp4"
# mux KHÔNG chuẩn hoá (PCM): loudnorm chạy đúng MỘT LẦN, ở cuối (true peak mục tiêu −2,5 dBTP để sau AAC vẫn ≤ −1,5)
EXP="$EP/exports/it20-compiler-va-interpreter-khac-nhau.vi.mp4"
ffmpeg -y -loglevel error -i "$OUT/video.mp4" -i "$OUT/mix.wav" \
  -vf "fps=24,scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p,setparams=range=tv:colorspace=bt709:color_primaries=bt709:color_trc=bt709" \
  -map 0:v -map 1:a -c:v libx264 -preset slow -crf 19 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a pcm_s16le -ar 48000 -shortest -movflags +faststart -f mov "$EXP"
LOUDNORM_TP=-2.5 python3 "$ROOT/scripts/loudnorm.py" "$EXP"
node core/render/still.mjs "$HERE" 4.2 --size 1080x1920 --q 'nosub=1' --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_4.2.jpg" "$EP/exports/poster.jpg"
echo "xong: $EXP"
