"""measure.py — đo tâm NÉT MỰC trên khung đã xuất ra từ MP4 (không phải số tự báo). Mực = điểm lệch giấy > 45.
Dùng: ffmpeg -i exports/<mp4> -vf fps=4,scale=in_range=tv:out_range=pc video/out/fr2/f_%04d.png ; python3 video/tools/measure.py video/out/fr2
Ba vùng: nội dung (y 310–1316), phụ đề (1322–1445), cờ (240–305). Điểm trong cú trượt/đẩy máy quay được tách riêng."""
import numpy as np, glob, sys
from PIL import Image
paper = np.array([242, 240, 234]); D = sys.argv[1]
pans = [[14.375, 15.125], [22.5, 23.25], [38.375, 39.125], [43.625, 44.375], [49.75, 50.5], [55.875, 56.625], [60.875, 61.875], [20.625, 22.25]]
def bb(a, y0, y1):
    m = (np.abs(a[y0:y1].astype(int) - paper).max(2) > 45); ys, xs = np.nonzero(m)
    return None if xs.size == 0 else (int(xs.min()), int(xs.max()), (xs.min() + xs.max()) / 2, int(ys.min() + y0), int(ys.max() + y0))
res = {'content': [], 'sub': [], 'flag': []}
for i, f in enumerate(sorted(glob.glob(D + '/f_*.png'))):
    t = i / 8; a = np.asarray(Image.open(f).convert('RGB')); inp = any(p[0] - .1 <= t <= p[1] + .1 for p in pans)
    for k, (y0, y1) in {'content': (310, 1316), 'sub': (1322, 1445), 'flag': (240, 305)}.items():
        r = bb(a, y0, y1)
        if r: res[k].append((t, r, inp))
for k, v in res.items():
    st = [x for x in v if not x[2]]; d = [abs(x[1][2] - 540) for x in st]; w = max(st, key=lambda x: abs(x[1][2] - 540))
    print(k, 'n', len(st), 'max|dx|=%.1f' % max(d), 'worst t=%.2f' % w[0], w[1], '| trong chuyển cảnh max %.1f' % max([abs(x[1][2] - 540) for x in v if x[2]] or [0]))
    print('  >1px:', [(x[0], round(x[1][2] - 540, 1)) for x in st if abs(x[1][2] - 540) > 1.0][:30])
    print('  x', min(x[1][0] for x in st), max(x[1][1] for x in st), 'y max', max(x[1][4] for x in st))
