#!/bin/sh
# IT-14 (hologram-hud, 1080×1920, 30 fps) — dựng lại toàn bộ: sh video/build.sh   (WORKERS=2 nếu máy bận)
# Tiền đề: lời đọc đã tạo (assets/audio/vo.vi/*.wav + vo.json, KHÔNG render lại). words.json chỉ dựng lại khi ALIGN=1 (Whisper).
set -eu
LIB=${LIB:-$HOME/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd); ID=$(basename "$EP")
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports" "$EP/captions"
SLUG=${ID#????-???-}
sh "$HERE/tools/fonts.sh"
if [ "${ALIGN:-0}" = 1 ] || [ ! -s "$HERE/words.json" ]; then (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py"); fi
python3 "$HERE/tools/prepare.py"
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"
node core/render/events.mjs "$HERE" --size 1080x1920
"$LIB/.venv/bin/python" "$HERE/mix.py"
node "$HERE/tools/check_center.mjs"
node "$HERE/tools/check_layout.mjs" --step 0.05
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"; cp "$EP/exports/subtitles_vi.srt" "$EP/captions/subtitles_vi.srt"
node core/render/video.mjs "$HERE" --fps 30 --workers ${WORKERS:-3} --size 1080x1920 --out "$OUT/video.mp4"
LEMO_COLOR=bt709 sh core/render/mux.sh "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/$SLUG.vi.mp4" 30 0
LOUDNORM_TP=${LOUDNORM_TP:--2.5} python3 "$ROOT/scripts/loudnorm.py" "$EP/exports/$SLUG.vi.mp4"
PO=${POSTER_T:-5.4}
node core/render/still.mjs "$HERE" "$PO" --size 1080x1920 --q nosub=1 --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_$PO.jpg" "$EP/exports/poster.jpg"
