#!/bin/sh
# SYS-01 (game-show, 1080×1920, 24 fps) — dựng lại toàn bộ: cd video && sh build.sh   (WORKERS=2 mặc định)
# Tiền đề: lời đọc đã tạo: scripts/tts/tts.sh scripts/tts/render.py <tập> --voice "Hải Đăng" --outro --verify 3 --gap-before 9=0.9
set -eu
LIB=${LIB:-/Users/tungpt/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd)
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports"
sh "$HERE/tools/fonts.sh"                                              # font OFL → fonts/ (không commit)
(cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py")              # mốc từng từ của lời đọc thật → words.json
python3 "$HERE/tools/prepare.py"                                       # mốc hình + phụ đề → timeline.json (có tự kiểm)
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"    # sample VCSL (CC0) nếu chưa có
node core/render/events.mjs "$HERE" --size 1080x1920                   # sự kiện âm thanh từ trang
"$LIB/.venv/bin/python" "$HERE/mix.py"                                 # nhạc + foley + lời → out/mix.wav
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
node "$HERE/tools/layout.mjs"                                          # kiểm chồng/tràn/tâm (thoát 1 nếu lỗi)
node core/render/video.mjs "$HERE" --fps 24 --workers ${WORKERS:-2} --size 1080x1920 --out "$OUT/video.mp4"
LEMO_COLOR=bt709 sh core/render/mux.sh "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/sys01-khi-nao-khong-nen-microservices.vi.mp4" 24 0
# true peak ≤ −1,5 dBTP sau AAC (mux.sh để −1,0): hạ trần limiter 4× lấy mẫu, chỉ mã hoá lại âm thanh, hình giữ nguyên
F="$EP/exports/sys01-khi-nao-khong-nen-microservices.vi.mp4"
ffmpeg -y -loglevel error -i "$F" -map 0:v -map 0:a -c:v copy -af "aresample=192000,alimiter=limit=0.80:attack=10:release=200:level=disabled:latency=1,aresample=48000" -c:a aac -b:a 256k -movflags +faststart "$OUT/final.mp4" && mv "$OUT/final.mp4" "$F"
# chuẩn hoá lần cuối (2 lượt): −14 LUFS, true peak ≤ −1,5 dBTP trên file AAC cuối (chọn trần −2,0 để dư biên)
LOUDNORM_TP=-2.0 python3 "$ROOT/scripts/loudnorm.py" "$F"
node core/render/still.mjs "$HERE" 37.4 --size 1080x1920 --q nosub=1 --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_37.4.jpg" "$EP/exports/poster.jpg"
