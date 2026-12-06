#!/bin/sh
# ALG-02 (dataviz, 1080×1920, 24 fps) — dựng lại toàn bộ: sh video/build.sh
# Tiền đề: lời đọc đã tạo (scripts/tts/render.py --voice "Hải Đăng" --outro) → assets/audio/vo.vi/*.wav + vo.json. words.json chỉ dựng lại khi ALIGN=1 (Whisper, chậm).
set -eu
LIB=${LIB:-/Users/tungpt/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd)
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports"
SLUG=alg02-big-o-thuc-su-do-cai-gi
sh "$HERE/tools/fonts.sh"                                              # font OFL → fonts/ (không commit)
[ "${ALIGN:-0}" = 1 ] && (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py")   # mốc từng từ → words.json
python3 "$EP/research/code/onscreen_alg02.py"                          # chuỗi số/chữ trên hình do code tính + assert → video/onscreen.json
python3 "$HERE/tools/prepare.py"                                       # mốc hình + phụ đề → timeline.json
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"    # sample VCSL (CC0) nếu chưa có
node core/render/events.mjs "$HERE" --size 1080x1920                   # sự kiện âm thanh từ trang
"$LIB/.venv/bin/python" "$HERE/mix.py"                                 # nhạc + foley + lời → out/mix.wav
node "$HERE/tools/check_center.mjs"                                    # tâm nét mực = 540 ± 1 px trên mọi khung
node "$HERE/tools/check_layout.mjs" || echo "check_layout: còn ngoại lệ — đối chiếu video/BUILD-NOTES.md (khung chuyển máy / thẻ code trượt ra)"
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
node core/render/video.mjs "$HERE" --fps 24 --workers ${WORKERS:-2} --size 1080x1920 --out "$OUT/video.mp4"
sed 's/^CEIL=-1.6/CEIL=${CEIL:--1.6}/' core/render/mux.sh > "$OUT/mux_c.sh"   # trần limiter −1,9 dBFS: bản xuất phải ≤ −1,5 dBTP
CEIL=-1.9 LEMO_COLOR=bt709 sh "$OUT/mux_c.sh" "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$SLUG.vi.mp4" 24 0
PO=${POSTER_T:-19.7}                                                  # khung kết quả: đồ thị thang 1000 + "b gấp 10 lần a" + thẻ code đầy đủ (không phải khung giữa chuyển động)
node core/render/still.mjs "$HERE" "$PO" --size 1080x1920 --q "nosub=1&nopen=1" --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_$PO.jpg" "$EP/exports/poster.jpg"
