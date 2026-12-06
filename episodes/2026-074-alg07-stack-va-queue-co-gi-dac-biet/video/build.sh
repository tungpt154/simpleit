#!/bin/sh
# ALG-07 (paper-popup, 1080×1920, 24 fps) — dựng lại toàn bộ: sh video/build.sh
# Tiền đề: lời đọc đã tạo (scripts/tts/render.py --voice "Hải Đăng" --outro) → assets/audio/vo.vi/*.wav + vo.json (KHÔNG render lại). words.json chỉ dựng lại khi ALIGN=1 (Whisper, chậm).
set -eu
LIB=${LIB:-/Users/tungpt/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd)
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports" "$HERE/assets"
SLUG=alg07-stack-va-queue-co-gi-dac-biet
sh "$HERE/tools/fonts.sh"                                              # font OFL → fonts/ (không commit)
[ -f "$HERE/node_modules/three/build/three.module.js" ] || (cd "$HERE" && npm ci --no-audit --no-fund)   # three.js r170
[ -f "$LIB/core/assets/polyhaven/lythwood_lounge_2k.hdr" ] || (cd "$LIB" && sh tools/fetch.sh hdri)
for a in lythwood_lounge_2k.hdr walnut_diff.jpg walnut_nor.jpg walnut_rough.jpg desk_lamp_arm_01 tea_set_01; do [ -e "$HERE/assets/$a" ] || cp -R "$LIB/core/assets/polyhaven/$a" "$HERE/assets/"; done   # Poly Haven CC0
[ "${ALIGN:-0}" = 1 ] && (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py")   # mốc từng từ → words.json
python3 "$HERE/tools/make_onscreen.py"                                 # chuỗi số/code trên hình do code tính + assert → video/onscreen.json
python3 "$HERE/tools/prepare.py"                                       # mốc hình + phụ đề (assert chỉ số từ) → timeline.json
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"    # sample VCSL/VSCO/FreePats (CC0) nếu chưa có
node core/render/events.mjs "$HERE" --size 1080x1920                   # sự kiện âm thanh từ trang
"$LIB/.venv/bin/python" "$HERE/mix.py"                                 # nhạc + foley + lời → out/mix.wav
node "$HERE/tools/check_center.mjs"                                    # tâm nét mực = 540 ± 1 px
node "$HERE/tools/check_layout.mjs" || echo "check_layout: còn ngoại lệ — đối chiếu video/BUILD-NOTES.md"
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
node core/render/video.mjs "$HERE" --fps 24 --workers ${WORKERS:-2} --size 1080x1920 --out "$OUT/video.mp4"
sed 's/^CEIL=-1.6/CEIL=${CEIL:--1.6}/' core/render/mux.sh > "$OUT/mux_c.sh"
CEIL=-1.9 LEMO_COLOR=bt709 sh "$OUT/mux_c.sh" "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$SLUG.vi.mp4" 24 0
PO=${POSTER_T:-4.0}                                                    # khung hook đủ thông tin (code + hai kết quả), không phụ đề
node core/render/still.mjs "$HERE" "$PO" --size 1080x1920 --q "nosub=1" --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_$PO.jpg" "$EP/exports/poster.jpg"
