#!/usr/bin/env python3
"""check_center.py — đo tâm NÉT MỰC (pixel) của từng dải chữ trên khung hình đã render; mục tiêu |tâm − 540| ≤ 1 px cho chữ căn giữa.
Dùng: python3 tools/check_center.py <ảnh.jpg|png> [...]   (ảnh từ core/render/still.mjs --size 1080x1920)"""
import sys
from PIL import Image
import numpy as np
BANDS = {'cờ': (258, 332), 'tiêu đề/code/công thức': (372, 500), 'ô đọc dòng 1': (1204, 1238), 'ô đọc dòng 2': (1248, 1282), 'ô đọc dòng 3': (1292, 1326), 'phụ đề dòng 1': (1350, 1392), 'phụ đề dòng 2': (1394, 1436)}
THR = 110
for f in sys.argv[1:]:
    a = np.asarray(Image.open(f).convert('L')).astype(int); print(f.split('/')[-1])
    for n, (y0, y1) in BANDS.items():
        m = (a[y0:y1, 190:890] > THR).any(0)      # tránh viền khung (x=180/900) và nền hộp phụ đề
        if n == 'cờ': m = (a[y0:y1, 200:880] > THR).any(0); off = 200
        else: off = 190
        xs = np.where(m)[0]
        if len(xs) < 4: continue
        l, r = xs[0] + off, xs[-1] + off; print(f'   {n:24s} mực x {l}–{r}  tâm {(l + r) / 2:.1f}  lệch {(l + r) / 2 - 540:+.1f}')
