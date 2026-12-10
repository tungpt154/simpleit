#!/bin/sh
# SWE-04 (living-screencast, 1080×1920, 30 fps) — dựng lại toàn bộ: cd video && WORKERS=2 sh build.sh
# Tiền đề: lời đọc đã tạo: scripts/tts/tts.sh scripts/tts/render.py episodes/<id> --voice "Hải Đăng" --outro --verify 3  (đã có assets/audio/vo.vi/)
set -eu
LIB=${LIB:-/Users/tungpt/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd); ID=$(basename "$EP"); SLUG=${ID#????-???-}
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports"
sh "$HERE/tools/fonts.sh"                                              # font OFL → fonts/ (không commit)
# mốc từng từ của lời đọc thật (Whisper medium, chậm ~vài phút): chỉ chạy lại khi vo.json mới hơn words.json
if [ ! -s "$HERE/words.json" ] || [ "$EP/assets/audio/vo.vi/vo.json" -nt "$HERE/words.json" ]; then (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py"); fi
python3 "$EP/research/code/onscreen_lemo.py" > "$OUT/onscreen.log"     # chuỗi code/số/ngày trên hình, có assert (đọc demo.py, output.txt, ruff_output.txt…)
python3 "$HERE/tools/prepare.py"                                       # mốc hình + phụ đề → timeline.json (có tự kiểm)
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"    # sample VCSL / FreePats / MuldjordKit nếu chưa có
node core/render/events.mjs "$HERE" --size 1080x1920                   # sự kiện âm thanh từ trang
"$LIB/.venv/bin/python" "$HERE/mix.py"                                 # nhạc + foley + lời → out/mix.wav
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
node "$HERE/tools/check-layout.mjs" "$HERE" --step ${CHECK_STEP:-0.5}  # kiểm bố cục theo khung (chồng/sát/tràn); thoát 1 nếu có lỗi chưa được phép
node core/render/video.mjs "$HERE" --fps 30 --workers ${WORKERS:-2} --size 1080x1920 --out "$OUT/video.mp4"
LEMO_COLOR=bt709 sh core/render/mux.sh "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$SLUG.vi.mp4" 30 0
node core/render/still.mjs "$HERE" ${POSTER_T:-6.2} --size 1080x1920 --q nosub=1 --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_${POSTER_T:-6.2}.jpg" "$EP/exports/poster.jpg"
LOUDNORM_TP=-2.5 python3 "$ROOT/scripts/loudnorm.py" "$EP/exports/$SLUG.vi.mp4"             # −14 LUFS 2 lượt, TP ≤ −2,5 dBTP (AAC đẩy đỉnh thêm; docs/04 ≤ −1,5)
