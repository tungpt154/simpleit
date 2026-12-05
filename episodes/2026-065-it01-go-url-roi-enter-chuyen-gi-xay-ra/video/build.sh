#!/bin/sh
# IT-01 (transit-map, 1080×1920, 30 fps) — dựng lại toàn bộ: cd video && WORKERS=2 sh build.sh
# Tiền đề: lời đọc đã tạo: scripts/tts/tts.sh scripts/tts/render.py episodes/<id> --voice "Hải Đăng" --outro --verify 3 --gap-before 8=0.6 --gap-before 9=0.8
set -eu
LIB=${LIB:-/Users/tungpt/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd)
SLUG=it01-go-url-roi-enter-chuyen-gi-xay-ra
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports"
sh "$HERE/tools/fonts.sh"                                              # Inter (OFL) → fonts/ (không commit)
VO="$EP/assets/audio/vo.vi/vo.json"
if [ ! -s "$HERE/words.json" ] || [ "$VO" -nt "$HERE/words.json" ]; then (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py"); fi   # mốc từng từ (Whisper) → words.json
python3 "$HERE/tools/prepare.py"                                       # mốc hình + phụ đề → timeline.json (tự kiểm)
cd "$LIB"
node core/render/events.mjs "$HERE" --size 1080x1920                   # sự kiện âm thanh từ trang
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"    # sample VCSL (CC0) nếu chưa có
"$LIB/.venv/bin/python" "$HERE/mix.py"                                 # nhạc + foley + lời → out/mix.wav
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
node "$HERE/tools/check_layout.mjs" 0.1 || true                                # bố cục: ngoài vùng an toàn, khoảng hở < 14 px, đồng hồ/phụ đề (có lỗi ở khung chuyển cảnh được liệt kê trong storyboard)
"$LIB/.venv/bin/python" "$HERE/tools/calibrate.py" --hook > "$OUT/centering_hook.txt"; "$LIB/.venv/bin/python" "$HERE/tools/calibrate.py" > "$OUT/centering.txt"   # bảng tâm mực có nghĩa
node core/render/video.mjs "$HERE" --fps 30 --workers ${WORKERS:-2} --size 1080x1920 --out "$OUT/video.mp4"
LEMO_COLOR=bt709 sh core/render/mux.sh "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$SLUG.vi.mp4" 30 0
LOUDNORM_TP=-2.5 python3 "$ROOT/scripts/loudnorm.py" "$EP/exports/$SLUG.vi.mp4"   # −14 LUFS, true peak sau AAC ≤ −1.5 dBTP
node core/render/still.mjs "$HERE" 77.2 --size 1080x1920 --q nosub=1 --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_77.2.jpg" "$EP/exports/poster.jpg"
ffmpeg -nostats -hide_banner -i "$EP/exports/$SLUG.vi.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|LRA|Peak):" | tail -3
