#!/bin/sh
# đo tâm nét mực trên frame mp4: sh tools/measure_mp4.sh <mp4> t1 t2 ...  → in "t x0 x1 lệch" (vùng y 250–1260, sáng hơn nền ≥ 45)
MP4=$1; shift; D=$(mktemp -d)
for t in "$@"; do ffmpeg -loglevel error -y -ss $t -i "$MP4" -frames:v 1 "$D/f_$t.png"; done
python3 - "$D" <<'PY'
import sys,glob,numpy as np
from PIL import Image
for f in sorted(glob.glob(sys.argv[1]+'/f_*.png'),key=lambda p:float(p.split('f_')[1][:-4])):
    a=np.asarray(Image.open(f).convert('L')).astype(float)[250:1260,100:1000]; m=a>np.median(a)+45; c=np.where(m.sum(0)>0)[0]+100
    print(f.split('f_')[1][:-4], c[0], c[-1], round((c[0]+c[-1])/2-540,1))
PY
rm -rf "$D"
