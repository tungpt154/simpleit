#!/bin/sh
# ghép các khung đã chụp bằng still.sh: sh tools/mont.sh out.jpg t1 t2 ... (đọc out/still/s_<t>.jpg), mỗi khung rộng 400 px
O=$1; shift; IN=""; FF=""; n=0; M=""
for t in "$@"; do IN="$IN -i out/still/s_$t.jpg"; FF="${FF}[${n}:v]scale=400:-1[v${n}];"; M="${M}[v${n}]"; n=$((n+1)); done
ffmpeg -loglevel error -y $IN -filter_complex "${FF}${M}hstack=inputs=$n" "$O"
