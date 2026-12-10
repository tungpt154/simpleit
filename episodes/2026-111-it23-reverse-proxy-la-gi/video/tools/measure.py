"""measure.py — ĐO TRÊN MP4 XUẤT RA (không dùng số tự báo): tâm nét mực của tấm nền, nội dung, tiêu đề, cờ giả định và phụ đề tại nhiều thời điểm.
Chạy: python3 tools/measure.py [file.mp4]   → in bảng + out/measure.json. "Mực" = điểm ảnh gần màu kem / màu nhấn của phim (nền lưới chỉ dùng tông t1–t3 nên không lẫn);
tấm nền / thẻ / dải phụ đề = màu t0 của hue từng nhịp (không có trong hoạ tiết). Dung sai ±26 trên mỗi kênh (nén H.264)."""
import os, sys, json, subprocess, tempfile
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
MP4 = sys.argv[1] if len(sys.argv) > 1 else os.path.join(EP, 'exports', 'it23-reverse-proxy-la-gi.vi.mp4')
T0 = {'teal': '#0B3B45', 'violet': '#241848', 'green': '#0D3320', 'gold': '#3F2B00', 'night': '#090B10'}
HUE = {1: 'teal', 2: 'teal', 3: 'violet', 4: 'green', 5: 'gold', 6: 'violet', 7: 'night', 8: 'night', 9: 'teal', 10: 'night'}
INKS = ['#F6EFDC', '#FF7A3D', '#3DDC97', '#F2C14E', '#FFC857', '#FFD76A']
rgb = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)])
def near(a, c, tol=26): return (np.abs(a - rgb(c)).max(2) <= tol)
def bbox(m, y0=0, y1=1920):
    mm = m.copy(); mm[:y0] = False; mm[y1:] = False; mm[:, :4] = False; mm[:, -4:] = False
    cs, rs = mm.sum(0), mm.sum(1)               # bỏ cột/hàng chỉ có 1–2 điểm lẻ (nhiễu màu của nén H.264)
    xs, ys = np.nonzero(cs >= 3)[0], np.nonzero(rs >= 3)[0]
    return None if len(xs) < 5 or len(ys) < 3 else (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)
T = json.load(open(os.path.join(V, 'timeline.json'))); K = T['K']
def beat_of(t):
    n = 1
    for j in range(1, 10):
        if t >= K[f'beat{j}_end'] + .7: n = j + 1
    return n
SAMPLES = [0.0, 3.0, 5.5, 8.0, 10.6, 13.5, 16.0, 18.0, 21.5, 23.8, 26.0, 28.5, 31.5, 33.6, 35.0, 37.0, 39.4, 42.5, 44.5, 47.0, 49.0, 51.0, 53.0, 55.4, 57.0, 59.0, 61.5, 63.3, 65.2, 67.0, 68.0, 70.0, 72.0, 73.0]
TITLE = {2: (430, 680), 5: (330, 560), 9: (330, 560)}   # vùng y của tiêu đề lớn
rows = []; worst = 0
with tempfile.TemporaryDirectory() as d:
    for t in SAMPLES:
        p = os.path.join(d, 'f.png'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', MP4, '-frames:v', '1', p], check=True)
        a = np.asarray(Image.open(p).convert('RGB')).astype(int); n = beat_of(t); t0 = T0[HUE[n]]
        ink = np.zeros(a.shape[:2], bool)
        for c in INKS: ink |= near(a, c)
        plate = near(a, t0, 26)
        r = {'t': t, 'beat': n}
        pb = bbox(plate, 400, 1262); r['tấm'] = pb
        cream = near(a, '#F6EFDC', 22)
        inside = np.zeros(a.shape[:2], bool); inside[:, 198:882] = True
        ib = bbox((~plate) & inside, *((552, 1130) if n == 10 else (452, 1216))); r['nội dung'] = ib      # mọi thứ trong tấm không phải màu nền tấm (thẻ, pictogram, chữ)
        if n in TITLE: r['tiêu đề'] = bbox(cream & inside, *TITLE[n])
        cb = bbox(plate, 296, 400)   # cờ giả định (T0), chỉ khi có
        if cb and cb[2] - cb[0] < 760 and (cb[3] - cb[1]) < 120 and n in (1, 2, 4, 6, 7, 8): r['cờ'] = cb; r['cờ-chữ'] = bbox(cream, 300, 398)
        sb = bbox(plate, 1280, 1450)
        if sb: r['phụ đề'] = sb; r['phụ đề-chữ'] = bbox(cream & (np.arange(a.shape[1])[None, :] > 0), 1290, 1445)
        rows.append(r)
def cxof(b): return None if b is None else round((b[0] + b[2]) / 2, 1)
print(f"{'t':>5} {'nhịp':>4}  " + '  '.join(f'{k:>12}' for k in ['tấm', 'nội dung', 'tiêu đề', 'cờ', 'cờ-chữ', 'phụ đề', 'phụ đề-chữ']))
for r in rows:
    cells = []
    for k in ['tấm', 'nội dung', 'tiêu đề', 'cờ', 'cờ-chữ', 'phụ đề', 'phụ đề-chữ']:
        b = r.get(k); c = cxof(b); cells.append(f'{"-" if c is None else f"{c:.1f}":>12}')
        if c is not None and k in ('tấm', 'tiêu đề', 'cờ', 'cờ-chữ', 'phụ đề', 'phụ đề-chữ'): worst = max(worst, abs(c - 540))
    print(f"{r['t']:5.1f} {r['beat']:4d}  " + '  '.join(cells))
print('\nlệch tâm lớn nhất của tấm/tiêu đề/cờ/phụ đề so với 540:', round(worst, 1), 'px')
json.dump(rows, open(os.path.join(V, 'out', 'measure.json'), 'w'), ensure_ascii=False, indent=1)
