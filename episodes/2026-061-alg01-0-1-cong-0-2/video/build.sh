#!/bin/sh
# ALG-01 (dark-keynote, 1080×1920, 24 fps) — dựng lại toàn bộ: cd video && sh build.sh
# Tiền đề: lời đọc đã tạo (scripts/tts/render.py --voice "Hải Đăng" --outro --gap-before 3=0.8 --gap-before 7=1.3).
set -eu
LIB=${LIB:-/Users/tungpt/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd); ID=$(basename "$EP")
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports"
sh "$HERE/tools/fonts.sh"                                              # font OFL → fonts/ (không commit)
(cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py")              # mốc từng từ của lời đọc thật → words.json
python3 "$HERE/tools/prepare.py"                                       # mốc hình + phụ đề → timeline.json (có tự kiểm)
python3 "$EP/research/code/onscreen_lemo.py" > /dev/null               # chuỗi số trên màn hình (assert)
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"    # sample VCSL (CC0) nếu chưa có
node core/render/events.mjs "$HERE" --size 1080x1920                   # sự kiện âm thanh từ trang
"$LIB/.venv/bin/python" "$HERE/mix.py"                                 # nhạc + foley + lời → out/mix.wav
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
node core/render/video.mjs "$HERE" --fps 24 --workers ${WORKERS:-3} --size 1080x1920 --out "$OUT/video.mp4"
LEMO_COLOR=bt709 sh core/render/mux.sh "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/alg01-0-1-cong-0-2.vi.mp4" 24 0
node core/render/still.mjs "$HERE" 59.6 --size 1080x1920 --q nosub=1 --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_59.6.jpg" "$EP/exports/poster.jpg"
