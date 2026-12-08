#!/bin/sh
# IT-21 (swiss-motion, 1080×1920, 24 fps) — dựng lại toàn bộ: cd video && WORKERS=2 sh build.sh
# Tiền đề: lời đọc đã tạo (assets/audio/vo.vi/, scripts/tts/tts.sh ... --outro --verify 3); không tạo lại ở đây.
set -eu
LIB=${LIB:-$HOME/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd); ID=it21-docker-khac-virtual-machine-the-nao
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports" "$EP/captions"
sh "$HERE/tools/fonts.sh"                                                          # Inter (OFL)
[ -s "$HERE/words.json" ] || "$ROOT/scripts/tts/tts.sh" "$HERE/tools/align.py"      # mốc từng từ (Whisper) → words.json
python3 -B "$HERE/tools/prepare.py" > "$OUT/prepare.log"                            # mốc hình + phụ đề → timeline.json
node "$LIB/core/render/events.mjs" "$HERE" --size 1080x1920
"$LIB/.venv/bin/python" "$HERE/mix.py"
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" "$LIB/core/render/srt.py" "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
cp "$EP/exports/subtitles_vi.srt" "$EP/captions/subtitles_vi.srt"
node "$HERE/tools/check-layout.mjs" "$HERE" "$LIB" --step 0.1                       # phải sạch lỗi
node "$LIB/core/render/video.mjs" "$HERE" --fps 24 --workers "${WORKERS:-2}" --size 1080x1920 --out "$OUT/video.mp4"
LEMO_COLOR=bt709 sh "$LIB/core/render/mux.sh" "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$ID.vi.mp4" 24 0
# chuẩn hoá: ĐÚNG MỘT LẦN (−14 LUFS, true peak mục tiêu −2,5 dBTP để sau AAC vẫn ≤ −1,5)
LOUDNORM_TP=-2.5 python3 "$ROOT/scripts/loudnorm.py" "$EP/exports/$ID.vi.mp4"
node "$LIB/core/render/still.mjs" "$HERE" 0.5 --size 1080x1920 --q 'nosub=1' --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_0.5.jpg" "$EP/exports/poster.jpg"
