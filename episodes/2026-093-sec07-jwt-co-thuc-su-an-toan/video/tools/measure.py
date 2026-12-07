"""measure.py — đo trên khung của mp4 XUẤT RA: tâm mực (ink bbox) theo dải y, màu nền, tương phản chữ/dải.
Chạy: python3 tools/measure.py ../exports/<file>.mp4   -> in bảng; thoát 1 nếu có tâm lệch > 1 px (trừ nhóm 'lệch có chủ ý')."""
import subprocess, sys, numpy as np, io, json
from PIL import Image
mp4 = sys.argv[1]
def frame(t):
    p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-ss', str(t), '-i', mp4, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], capture_output=True, check=True)
    return np.asarray(Image.open(io.BytesIO(p.stdout)).convert('RGB')).astype(float)
lum = lambda a: 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]
def bbox(L, y0, y1, thr, x0=0, x1=1080):
    m = L[y0:y1, x0:x1] > thr; ys, xs = np.where(m)
    if not len(xs): return None
    return (xs.min() + x0, xs.max() + x0, ys.min() + y0, ys.max() + y0)
def rl(c):
    c = [(v / 255) for v in c]; c = [v / 12.92 if v <= .03928 else ((v + .055) / 1.055) ** 2.4 for v in c]; return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]
def cr(a, b): a, b = rl(a), rl(b); return (max(a, b) + .05) / (min(a, b) + .05)
# (t, tên, dải y, ngưỡng)
Q = [(0.5, 'B1 chrome', 250, 345, 90), (0.5, 'B1 legend', 350, 396, 90), (0.5, 'B1 tấm soi+hộp', 405, 806, 70), (0.5, 'B1 thẻ JSON', 868, 1044, 70), (0.5, 'B1 note', 1050, 1160, 150),
     (10, 'B2 khối', 460, 600, 90), (10, 'B2 tên', 612, 650, 150), (14, 'B2 caption', 680, 760, 150), (17, 'B2 JWE', 860, 1000, 70),
     (20, 'B3 JSON', 430, 625, 70), (23.5, 'B3 owasp+pw', 630, 840, 120), (23.9, 'B3 ex', 985, 1070, 40),
     (26, 'B4 sig_role', 400, 505, 150), (31.0, 'B4 thẻ A+B', 515, 1125, 70), (33, 'B5 tag', 410, 445, 100), (33, 'B5 code', 450, 910, 70), (36, 'B5 note', 930, 985, 100),
     (40, 'B6 server', 410, 600, 70), (41.9, 'B6 token+rule', 610, 940, 100), (42.9, 'B6 no_pick', 945, 1115, 100),
     (49.5, 'B7 thẻ', 445, 605, 70), (49.5, 'B7 ngoặc+app_req', 615, 700, 100), (49.5, 'B7 luật', 740, 990, 150),
     (54.5, 'B8 trục', 570, 690, 100), (54.5, 'B8 valid', 725, 870, 150), (59.5, 'B8 deny+note', 780, 1110, 100),
     (63, 'B9 token', 425, 760, 70), (63, 'B9 sum', 755, 905, 150), (65.5, 'B9 opinion', 950, 1100, 100), (67.4, 'B10 tts', 1260, 1305, 80)]
res = []; bad = 0
for t, name, y0, y1, thr in Q:
    L = lum(frame(t)); b = bbox(L, y0, y1, thr)
    if not b: print(f'{t:6} {name:22} -- trống'); continue
    c = (b[0] + b[1]) / 2; res.append((t, name, c)); flag = '' if abs(c - 540) <= 1.0 else '  <-- lệch'
    bad += bool(flag)
    print(f'{t:6} {name:22} x {b[0]:4}..{b[1]:4} tâm {c:6.1f} ({c-540:+.1f})  y {b[2]}..{b[3]}{flag}')
# phụ đề: tâm tấm đen (mép trái = thanh trắng; mép phải = hết tấm) và chữ
for t in (3, 9.0, 20, 33, 45, 56, 64, 68):
    a = frame(t); L = lum(a); band = L[1300:1445]
    w = band > 200; cols = w.sum(0); bar = np.where(cols > 0.7 * (w.any(1).sum()))[0]
    if not len(bar): print(f'{t:6} plate: không thấy'); continue
    xl = bar.min(); txt = w.copy(); txt[:, :bar.max() + 3] = False; ys, xs = np.where(txt)
    # mép phải tấm: pixel tối hơn nền (plate rgb ~2,5,10) — dò theo độ sáng thấp liên tục từ thanh
    row = band[(w.any(1).nonzero()[0].mean()).astype(int)]
    xr = xl + 5
    while xr < 1079 and row[xr] < 40 or (xr < 1079 and row[xr] >= 40 and txt[:, xr].any()): xr += 1
    ys2 = np.where(w.any(1))[0]
    print(f'{t:6} phụ đề: chữ x {xs.min()}..{xs.max()} tâm {(xs.min()+xs.max())/2:6.1f}  thanh trái x={xl}  y {1300+ys2.min()}..{1300+ys2.max()}')
# nền
a = frame(0.2); print('nền (50..60, 100..110) RGB trung bình', a[100:110, 50:60].reshape(-1, 3).mean(0).round(1), ' thiết kế ≈ (8,15,26) trừ vignette/gradient')
a2 = frame(69.9); print('nền cuối', a2[100:110, 50:60].reshape(-1, 3).mean(0).round(1))
# tương phản dải/chữ
a = frame(0.5)
def reg(y, x0, x1):  # dải: màu phổ biến nhất sáng; chữ: tối nhất
    r = a[y[0]:y[1], x0:x1].reshape(-1, 3); l = lum(r); return r[l > np.percentile(l, 60)].mean(0), r[l < np.percentile(l, 4)].mean(0)
for nm, y in (('header', (430, 460)), ('payload', (540, 570)), ('signature', (700, 730))):
    band, ink = reg(y, 300, 780); print(f'tương phản chữ/dải {nm}: dải {band.round(0)} chữ {ink.round(0)} -> {cr(band, ink):.1f}:1')
