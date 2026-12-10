#!/bin/sh
# EXP-04 (dataviz, 1080×1920, 24 fps) — dựng lại toàn bộ: sh video/build.sh   (chạy nền: lệnh dài)
# Tiền đề: lời đọc đã tạo (scripts/tts/render.py --voice "Hải Đăng" --outro --verify 3) → assets/audio/vo.vi/. words.json chỉ dựng lại khi ALIGN=1 (Whisper).
set -eu
LIB=${LIB:-$HOME/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd)
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports" "$EP/captions"
SLUG=exp04-deploy-thu-sau-va-mat-ca-cuoi-tuan
sh "$HERE/tools/fonts.sh"
if [ "${ALIGN:-0}" = 1 ] || [ ! -s "$HERE/words.json" ]; then (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py"); fi
python3 "$EP/research/code/onscreen_deploy.py"                         # số trên hình từ output.txt (assert) → onscreen.json
python3 "$HERE/tools/prepare.py" >"$OUT/prepare.log"                   # mốc hình + phụ đề → timeline.json
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"
node core/render/events.mjs "$HERE" --size 1080x1920
"$LIB/.venv/bin/python" "$HERE/mix.py"
node "$HERE/tools/check_center.mjs"
node "$HERE/tools/check_layout.mjs" || echo "check_layout: còn ngoại lệ — đối chiếu storyboard.md"
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
cp "$EP/exports/subtitles_vi.srt" "$EP/captions/subtitles_vi.srt"
node core/render/video.mjs "$HERE" --fps 24 --workers ${WORKERS:-3} --size 1080x1920 --out "$OUT/video.mp4"
LEMO_COLOR=bt709 sh core/render/mux.sh "$OUT/video.mp4" "$OUT/mix.wav" "$OUT/mux_tam.mp4" 24 0
LOUDNORM_TP=${LOUDNORM_TP:--2.5} python3 "$HERE/tools/finalize.py" "$OUT/mux_tam.mp4" "$OUT/mix.wav" "$EP/exports/$SLUG.vi.mp4"
PO=${POSTER_T:-41.9}                                                   # khung có hai thanh 98,3% và 1,3% đủ chữ (không phải khung giữa chuyển động)
node core/render/still.mjs "$HERE" "$PO" --size 1080x1920 --q "nosub=1&nopen=1" --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_$PO.jpg" "$EP/exports/poster.jpg"
