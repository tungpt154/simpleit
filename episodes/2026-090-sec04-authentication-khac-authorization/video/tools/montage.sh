#!/bin/bash
# ghép khung: bash tools/montage.sh out.jpg t1 t2 …  (đọc out/still/s_<t>.jpg, rộng 432 px/khung)
O=$1; shift; IN=(); FF=""; M=""; n=0
for t in "$@"; do IN+=(-i "$(dirname "$0")/../out/still/s_$t.jpg"); FF="${FF}[${n}:v]scale=432:-1[v${n}];"; M="${M}[v${n}]"; n=$((n+1)); done
ffmpeg -loglevel error -y "${IN[@]}" -filter_complex "${FF}${M}hstack=inputs=$n" "$O"
