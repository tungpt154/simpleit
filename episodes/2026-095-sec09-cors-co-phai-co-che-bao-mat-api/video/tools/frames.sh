#!/bin/sh
# sh tools/frames.sh t1 t2 ... → out/still/s_<t>.jpg (1080×1920) rồi ghép tấm xem nhanh out/sheet.jpg (mỗi khung 360 px rộng)
HERE=$(cd "$(dirname "$0")/.." && pwd); sh "$HERE/tools/still.sh" "$@" >/dev/null && sh "$HERE/tools/montage.sh" "$HERE/out/sheet.jpg" "$@"
