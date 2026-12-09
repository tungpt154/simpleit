#!/bin/sh
# SWE-15 (brick-toy 2D plan view, 1080×1920, 24 fps) — dựng lại toàn bộ: cd video && WORKERS=3 sh build.sh   (chạy nền: lệnh dài)
# Tiền đề: lời đọc đã tạo (scripts/tts/render.py --voice "Hải Đăng" --outro --verify 3) → assets/audio/vo.vi/ (KHÔNG render lại). words.json chỉ dựng lại khi ALIGN=1 (Whisper).
# loudnorm chạy ĐÚNG MỘT LẦN (tools/finalize.py, từ mix.wav gốc, AAC một lần).
set -eu
LIB=${LIB:-$HOME/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(dirname "$HERE"); ROOT=$(cd "$EP/../.." && pwd)
SLUG=swe15-memory-leak-trong-ung-dung
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports" "$EP/captions"
sh "$HERE/tools/fonts.sh"                                                       # font OFL → fonts/ (không commit)
if [ "${ALIGN:-0}" = 1 ] || [ ! -s "$HERE/words.json" ]; then (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py"); fi
python3 -B "$EP/research/code/verify.py" >/dev/null                             # code ví dụ chạy được + assert
python3 "$HERE/tools/make_onscreen.py"                                          # chuỗi code/số trên hình do code sinh (assert) → onscreen.json
python3 "$HERE/tools/prepare.py" >"$OUT/prepare.log"                            # mốc hình + phụ đề (assert chỉ số từ) → timeline.json
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"             # sample CC0 nếu chưa có
node core/render/events.mjs "$HERE" --size 1080x1920
"$LIB/.venv/bin/python" "$HERE/mix.py"
node "$HERE/tools/check_center.mjs"                                             # tâm nét mực = 540 ± 1 px trên mọi khung
node "$HERE/tools/check_group.mjs"                                              # tâm cụm hình chính (gạch + khay + thẻ) ở cuối mỗi nhịp
node "$HERE/tools/check_layout.mjs" --step 0.1                                  # an toàn, chồng, chạm < 12 px, ≥ 30 px (mã thoát ≠ 0 nếu lỗi)
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
cp "$EP/exports/subtitles_vi.srt" "$EP/captions/subtitles_vi.srt"
node core/render/video.mjs "$HERE" --fps 24 --workers ${WORKERS:-3} --size 1080x1920 --out "$OUT/video.mp4"
LEMO_COLOR=bt709 sh core/render/mux.sh "$OUT/video.mp4" "$OUT/mix.wav" "$OUT/mux_tam.mp4" 24 0   # chỉ lấy hình (màu/fps)
LOUDNORM_TP=${LOUDNORM_TP:--2.5} python3 "$HERE/tools/finalize.py" "$OUT/mux_tam.mp4" "$OUT/mix.wav" "$EP/exports/$SLUG.vi.mp4"
PO=${POSTER_T:-3.5}                                                             # khung hook đủ thông tin (tiêu đề, huy hiệu, khay), không phụ đề
node core/render/still.mjs "$HERE" "$PO" --size 1080x1920 --q nosub=1 --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_$PO.jpg" "$EP/exports/poster.jpg"
