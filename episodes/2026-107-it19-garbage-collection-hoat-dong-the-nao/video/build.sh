#!/bin/sh
# IT-19 (whiteboard, 1080×1920, 24 fps) — dựng lại toàn bộ: cd video && WORKERS=2 sh build.sh
# Tiền đề: lời đọc đã tạo: scripts/tts/tts.sh scripts/tts/render.py episodes/<id> --voice "Hải Đăng" --outro --verify 3 (không dùng khoảng lặng chèn thêm: hai khoảng lặng của phim nằm trong nhạc/foley)
set -eu
LIB=${LIB:-/Users/tungpt/lemo-opuscar}
HERE=$(cd "$(dirname "$0")" && pwd); EP=$(cd "$HERE/.." && pwd); ROOT=$(cd "$EP/../.." && pwd)
OUT=${OUT:-$HERE/out}; export LIB OUT; mkdir -p "$OUT" "$EP/exports"
sh "$HERE/tools/fonts.sh"                                              # font OFL + dữ liệu nét
[ -s "$HERE/words.json" ] || (cd "$ROOT" && scripts/tts/tts.sh "$HERE/tools/align.py")              # mốc từng từ → words.json
python3 "$HERE/tools/prepare.py"                                       # mốc hình + phụ đề → timeline.json
python3 "$EP/research/code/onscreen_whiteboard.py" > /dev/null         # chữ dữ liệu trên màn hình (assert) → onscreen.json
cd "$LIB"
"$LIB/.venv/bin/python" core/audio/sampler.py --need "$HERE/mix.py"
node core/render/events.mjs "$HERE" --size 1080x1920
"$LIB/.venv/bin/python" "$HERE/mix.py"
python3 -c "import json;T=json.load(open('$HERE/timeline.json'));json.dump([{'t0':c['t0'],'t1':c['t1'],'text':c['text'].replace(chr(160),' ')} for c in T['cues']],open('$OUT/cues.json','w'),ensure_ascii=False)"
"$LIB/.venv/bin/python" core/render/srt.py "$OUT/cues.json" "$EP/exports/subtitles_vi.srt"
node core/render/video.mjs "$HERE" --fps 24 --workers ${WORKERS:-2} --size 1080x1920 --out "$OUT/video.mp4"
LEMO_COLOR=bt709 sh core/render/mux.sh "$OUT/video.mp4" "$OUT/mix.wav" "$EP/exports/it19-garbage-collection-hoat-dong-the-nao.vi.mp4" 24 0
# chuẩn hoá lần cuối (2 lượt): −14 LUFS, true peak mục tiêu −2,5 dBTP để sau AAC vẫn ≤ −1,5
EXP="$EP/exports/it19-garbage-collection-hoat-dong-the-nao.vi.mp4"
LOUDNORM_TP=-2.5 python3 "$ROOT/scripts/loudnorm.py" "$EXP"
node core/render/still.mjs "$HERE" 5.9 --size 1080x1920 --q 'nosub=1&nopens=1' --out "$OUT/still" --prefix po_ && cp "$OUT/still/po_5.9.jpg" "$EP/exports/poster.jpg"
