#!/bin/sh
# ghép khung mp4: sh tools/mk.sh out.jpg t1 t2 … (đọc out/f/f_<t>.jpg)
O=$1; shift; IN=""; FF=""; n=0; M=""
for t in "$@"; do IN="$IN -i out/f/f_$t.jpg"; FF="${FF}[${n}:v]scale=360:-1[v${n}];"; M="${M}[v${n}]"; n=$((n+1)); done
ffmpeg -loglevel error -y $IN -filter_complex "${FF}${M}hstack=inputs=$n" "$O"
