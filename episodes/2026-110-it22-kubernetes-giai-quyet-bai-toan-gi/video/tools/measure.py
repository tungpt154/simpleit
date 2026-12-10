"""measure.py — đo tâm NÉT MỰC trên khung xuất ra từ MP4 (không phải số tự báo). Mực = điểm lệch nền > 100 (bỏ lưới và ô nhạt).
Dùng: ffmpeg -i exports/<mp4> -vf fps=8,scale=in_range=tv:out_range=pc video/out/fr2/f_%04d.png ; python3 video/tools/measure.py video/out/fr2
Vùng: ô bảng (x 240–840, y 460–1300), cờ (y 400–460), thanh công thức (y 262–330), phụ đề (y 1322–1445, nền ghi chú). Tách riêng: lúc cuộn trang và lúc đang gõ (chữ gõ dở mọc từ trái)."""
import numpy as np, glob, sys, json, os
D = sys.argv[1]; V = os.path.dirname(os.path.dirname(os.path.abspath(D)))
TL = json.load(open(os.path.join(V, 'timeline.json')))
pans = [[14.375, 15.125], [22.5, 22.875], [38.375, 39.125], [43.625, 44.0], [49.75, 50.5], [55.875, 56.25], [60.875, 61.875]]
typing = json.load(open(os.path.join(V, 'out', 'typing.json')))
from PIL import Image
def bb(a, x0, x1, y0, y1, bg):
    sub = bg == (255, 244, 199)
    m = (a[y0:y1, x0:x1].max(2) < 90) if sub else (np.abs(a[y0:y1, x0:x1].astype(int) - np.array(bg)).max(2) > 100)   # phụ đề: chỉ chữ mực
    ys, xs = np.nonzero(m)
    if xs.size == 0 or (sub and xs.max() - xs.min() > 690): return None   # (viền ghi chú đang mở/đóng)
    return (int(xs.min() + x0), int(xs.max() + x0), (xs.min() + xs.max()) / 2 + x0, int(ys.min() + y0), int(ys.max() + y0))
Z = {'cells': (240, 840, 462, 1298, (255, 255, 255)), 'flag': (244, 836, 404, 456, (255, 240, 194)), 'bar': (190, 890, 266, 326, (255, 255, 255)), 'sub': (176, 880, 1330, 1445, (255, 244, 199))}
res = {k: [] for k in Z}
for i, f in enumerate(sorted(glob.glob(D + '/f_*.png'))):
    t = i / 8; a = np.asarray(Image.open(f).convert('RGB'))
    inp = any(p[0] - .1 <= t <= p[1] + .1 for p in pans); ity = any(p[0] - .05 <= t <= p[1] + .15 for p in typing)
    for k, (x0, x1, y0, y1, bg) in Z.items():
        if k == 'flag' and t >= 50.25: continue
        r = bb(a, x0, x1, y0, y1, bg)
        if r: res[k].append((t, r, inp or (k == 'bar' and ity)))
for k, v in res.items():
    st = [x for x in v if not x[2]]; d = [abs(x[1][2] - 540) for x in st]; w = max(st, key=lambda x: abs(x[1][2] - 540))
    print(k, 'n', len(st), 'max|dx|=%.1f' % max(d), 'worst t=%.2f' % w[0], w[1], '| cuộn/gõ max %.1f' % max([abs(x[1][2] - 540) for x in v if x[2]] or [0]))
    print('  >1px:', [(x[0], round(x[1][2] - 540, 1)) for x in st if abs(x[1][2] - 540) > 1.0][:40])
    print('  x', min(x[1][0] for x in st), max(x[1][1] for x in st), 'y max', max(x[1][4] for x in st))
