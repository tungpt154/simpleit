#!/bin/sh
# ghép các khung out/still/s_<t>.jpg thành một tấm (để xem nhanh; kiểm cuối vẫn xem từng khung nguyên khổ): sh tools/montage.sh out.jpg t1 t2 ...
HERE=$(cd "$(dirname "$0")/.." && pwd); O=$1; shift; IN=""; F=""; n=0
for t in "$@"; do IN="$IN -i $HERE/out/still/s_$t.jpg"; F="$F[$n:v]scale=${MW:-540}:-1[v$n];"; n=$((n+1)); done
M=""; i=0; while [ $i -lt $n ]; do M="$M[v$i]"; i=$((i+1)); done
ffmpeg -loglevel error -y $IN -filter_complex "${F}${M}hstack=inputs=$n" "$O"
