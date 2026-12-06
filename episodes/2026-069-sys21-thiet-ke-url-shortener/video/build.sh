#!/bin/sh
# SYS-21 (dark-keynote, 1080×1920, 24 fps) — dựng lại toàn bộ: cd video && sh build.sh
# Tiền đề: lời đọc đã tạo (scripts/tts/tts.sh scripts/tts/render.py episodes/<id> --voice "Hải Đăng" --outro --verify 3).
set -eu
LIB=${LIB:-/Users/tungpt/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd); ID=$(basename "$EP")
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports"
sh "$HERE/tools/fonts.sh"                                              # font OFL → fonts/ (không commit)
[ -n "${SKIP_ALIGN:-}" ] || (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py")   # mốc từng từ của lời đọc thật → words.json (SKIP_ALIGN=1: dùng words.json có sẵn)
python3 "$HERE/tools/prepare.py"                                       # mốc hình + phụ đề → timeline.json (có tự kiểm)
python3 "$EP/research/code/onscreen_sys21.py" > /dev/null               # chuỗi số/mã trên màn hình (assert) → onscreen.json
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"    # sample VCSL (CC0) nếu chưa có
node "$HERE/tools/check-layout.mjs" 0.25                               # chồng/sát/ngoài vùng an toàn: phải SẠCH
node core/render/events.mjs "$HERE" --size 1080x1920                   # sự kiện âm thanh từ trang
"$LIB/.venv/bin/python" "$HERE/mix.py"                                 # nhạc + foley + lời → out/mix.wav
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
node core/render/video.mjs "$HERE" --fps 24 --workers ${WORKERS:-3} --size 1080x1920 --out "$OUT/video.mp4"
LEMO_COLOR=bt709 sh core/render/mux.sh "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/sys21-thiet-ke-url-shortener.vi.mp4" 24 0
node core/render/still.mjs "$HERE" 39.9 --size 1080x1920 --q nosub=1 --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_39.9.jpg" "$EP/exports/poster.jpg"
(cd "$ROOT" && LOUDNORM_TP=-3.0 python3 scripts/loudnorm.py "episodes/$ID/exports/sys21-thiet-ke-url-shortener.vi.mp4")
