"""check_ink.py — đo tâm NÉT MỰC trên khung RENDER (pixel), không dựa vào số đo của mã vẽ. Dùng: python3 check_ink.py <ảnh.jpg> y0 y1 [x0 x1]  → in min/max x của điểm ảnh tối và tâm (mục tiêu 540 ± 1)."""
import sys
from PIL import Image
im = Image.open(sys.argv[1]).convert('L'); y0, y1 = int(sys.argv[2]), int(sys.argv[3]); x0 = int(sys.argv[4]) if len(sys.argv) > 4 else 0; x1 = int(sys.argv[5]) if len(sys.argv) > 5 else im.width
px = im.load(); xs = [x for x in range(x0, x1) for y in range(y0, y1) if px[x, y] < 110]
print(f'ink x {min(xs)}–{max(xs)} tâm {(min(xs) + max(xs)) / 2:.1f}')
