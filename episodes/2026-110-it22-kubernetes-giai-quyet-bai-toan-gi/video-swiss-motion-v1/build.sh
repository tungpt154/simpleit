#!/bin/sh
# IT-22 (swiss-motion, 1080×1920, 24 fps) — dựng lại toàn bộ: cd video && WORKERS=2 sh build.sh
# Tiền đề: lời đọc đã tạo: scripts/tts/tts.sh scripts/tts/render.py episodes/<id> --voice "Hải Đăng" --outro --verify 3
set -eu
LIB=${LIB:-/Users/tungpt/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd)
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports" "$EP/captions"
NAME=it22-kubernetes-giai-quyet-bai-toan-gi
sh "$HERE/tools/fonts.sh"
[ -s "$HERE/words.json" ] || (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py")      # mốc từng từ (Whisper) → words.json
python3 "$HERE/tools/prepare.py"                                                           # mốc hình + phụ đề → timeline.json
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"
node core/render/events.mjs "$HERE" --size 1080x1920
"$LIB/.venv/bin/python" "$HERE/mix.py"
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
cp "$EP/exports/subtitles_vi.srt" "$EP/captions/subtitles_vi.srt"
node core/render/video.mjs "$HERE" --fps 24 --workers ${WORKERS:-2} --size 1080x1920 --out "$OUT/video.mp4"
# mux KHÔNG chuẩn hoá (không dùng core/render/mux.sh vì nó tự chạy loudnorm hai lượt): hình yuv420p/bt709 tv + mix thô
ffmpeg -y -loglevel error -i "$OUT/video.mp4" -i "$OUT/mix.wav" \
  -filter_complex "[0:v]fps=24,scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p,setparams=range=tv:colorspace=bt709:color_primaries=bt709:color_trc=bt709[v];[1:a]aresample=48000[a]" \
  -map "[v]" -map "[a]" -c:v libx264 -preset slow -crf 19 -r 24 -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -movflags +faststart -shortest "$EP/exports/$NAME.vi.mp4"
# loudnorm chạy ĐÚNG MỘT LẦN (scripts/loudnorm.py, 2 lượt đo→áp dụng bên trong một lệnh): −14 LUFS, true peak mục tiêu −2,5 dBTP (sau AAC vẫn ≤ −1,5)
LOUDNORM_TP=-2.5 python3 "$ROOT/scripts/loudnorm.py" "$EP/exports/$NAME.vi.mp4"
node core/render/still.mjs "$HERE" 6.9 --size 1080x1920 --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_6.9.jpg" "$EP/exports/poster.jpg"
