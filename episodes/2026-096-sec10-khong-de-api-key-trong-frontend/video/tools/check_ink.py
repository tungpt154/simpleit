"""check_ink.py — đo tâm NÉT MỰC (điểm ảnh tối, nền giấy sáng) trên khung mp4 xuất ra. python3 check_ink.py ảnh y0 y1 [x0 x1] [ngưỡng_luma=120]"""
import sys
from PIL import Image
import numpy as np
im = np.array(Image.open(sys.argv[1]).convert('L')); y0, y1 = int(sys.argv[2]), int(sys.argv[3]); x0 = int(sys.argv[4]) if len(sys.argv) > 4 else 0; x1 = int(sys.argv[5]) if len(sys.argv) > 5 else im.shape[1]; th = int(sys.argv[6]) if len(sys.argv) > 6 else 120
ys, xs = np.where(im[y0:y1, x0:x1] < th)
print(f'{sys.argv[1].split("/")[-1]} y{y0}-{y1}: ink x {xs.min() + x0}–{xs.max() + x0} tâm {(xs.min() + xs.max()) / 2 + x0:.1f}; y {ys.min() + y0}–{ys.max() + y0}')
