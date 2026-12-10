#!/bin/sh
# SWE-11 (oscilloscope-math, 1080×1920, 24 fps) — dựng lại toàn bộ: sh video/build.sh
# Tiền đề: lời đọc đã tạo (scripts/tts/render.py --voice "Hải Đăng" --outro --verify 3). words.json chỉ dựng lại khi ALIGN=1 (Whisper, chậm).
set -eu
LIB=${LIB:-/Users/tungpt/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd); ID=$(basename "$EP")
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports" "$EP/captions"
SLUG=swe11-retry-exponential-backoff
sh "$HERE/tools/fonts.sh"                                              # font OFL → fonts/ (không commit)
{ [ "${ALIGN:-0}" = 1 ] || [ ! -s "$HERE/words.json" ]; } && (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py")   # mốc từng từ → words.json
python3 -B "$EP/research/code/verify.py" >/dev/null                    # code minh hoạ chạy được + assert
python3 -B "$HERE/tools/make_data.py"                                  # data.json == research/code == output.txt
python3 "$HERE/tools/prepare.py"                                       # mốc hình + phụ đề → timeline.json
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"    # sample VCSL (CC0) nếu chưa có
node core/render/events.mjs "$HERE" --size 1080x1920                   # sự kiện âm thanh từ trang
"$LIB/.venv/bin/python" "$HERE/mix.py"                                 # nhạc + foley + lời → out/mix.wav
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/captions/subtitles_vi.srt"
cp "$EP/captions/subtitles_vi.srt" "$EP/exports/subtitles_vi.srt"
node "$HERE/tools/check_layout.mjs" --step 0.1                         # bounding box chữ: không chồng, trong vùng an toàn
node "$HERE/tools/check_center.mjs"                                    # tâm nét mực mọi khối căn giữa = 540 ± 1 px
node core/render/video.mjs "$HERE" --fps 24 --workers ${WORKERS:-2} --size 1080x1920 --out "$OUT/video.mp4"
LEMO_COLOR=bt709 sh core/render/mux.sh "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$SLUG.vi.mp4" 24 0
LOUDNORM_TP=-2.5 python3 "$ROOT/scripts/loudnorm.py" "$EP/exports/$SLUG.vi.mp4"
PO=$(python3 -c "import json;print(json.load(open('$HERE/timeline.json'))['K']['b5_poster'])")   # khung poster: ba kênh trùng xung + tải cao 3
node core/render/still.mjs "$HERE" "$PO" --size 1080x1920 --q nosub=1 --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_$PO.jpg" "$EP/exports/poster.jpg"
