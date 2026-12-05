"""calibrate.py — đo tâm "mực có nghĩa" và chỉnh x camera (aim.json) cho từng khung nghỉ.
Định nghĩa: điểm ảnh mực (độ sáng < 140: chữ, ga, thẻ có viền mực, tuyến đỏ/xanh lá/navy/tím) trong y 380–1262 (kết 380–1470) trên khung KHÔNG phụ đề;
loại tuyến trang trí (xanh nhạt, vàng: sáng > 140), đồng hồ (y < 380), phụ đề (nosub), mặt bàn tối (thành phần > 30000 px).
Dùng: python3 tools/calibrate.py            # chỉ đo, in bảng
      python3 tools/calibrate.py --fix 4   # đo + chỉnh x tối đa 4 vòng
      python3 tools/calibrate.py --hook    # bảng 0–5 s mỗi 0,5 s
Chạy bằng "$LIB/.venv/bin/python" (cần numpy, scipy, PIL)."""
import os, subprocess, sys, json
import numpy as np
from PIL import Image
from scipy import ndimage
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar'))
AIMF = os.path.join(V, 'aim.json'); OUT = '/tmp/cal65'; os.makedirs(OUT, exist_ok=True)
GROUPS = {'v1a': 12.4, 'v1b': 15.5, 'v2a': 22.5, 'v2b': 28.0, 'v3': 38.0, 'v4a': 41.2, 'v4b': 48.0, 'v5a': 51.5, 'v5b': 56.5, 'v6a': 60.4, 'v6b': 66.0, 'v8a': 70.4, 'v8': 73.0, 'rec': 79.0, 'fin': 89.3}


def render(ts):
    subprocess.run(['node', f'{LIB}/core/render/still.mjs', V, *[f'{t:.2f}' for t in ts], '--size', '1080x1920', '--q', 'nosub=1', '--out', OUT, '--prefix', 'm_'], check=True, capture_output=True)


def measure(t):
    a = np.asarray(Image.open(f'{OUT}/m_{t:.2f}.jpg').convert('L')).astype(int)
    y1 = 1470 if t > 84 else 1262
    m = np.zeros(a.shape, bool); m[380:y1] = a[380:y1] < 140
    lab, n = ndimage.label(m, np.ones((3, 3)))
    if n:
        sz = ndimage.sum(m, lab, range(1, n + 1)); big = np.isin(lab, [i + 1 for i, s in enumerate(sz) if s > 150000]); m &= ~big
        edge = np.isin(lab, [i + 1 for i in range(n) if (lab[:, :4] == i + 1).any() or (lab[:, -4:] == i + 1).any()]); m &= ~edge   # mép bàn/tờ giấy chạm cạnh khung
    cols = np.where(m.any(0))[0]; rows = np.where(m.any(1))[0]
    if not len(cols): return None
    return cols.min(), cols.max(), rows.min(), rows.max()


def table(items):
    for name, t in items:
        r = measure(t)
        if r is None: print(f'{name:>6} t={t:6.2f}  không có mực'); continue
        x0, x1, y0, y1 = r; c = (x0 + x1) / 2
        print(f'{name:>6} t={t:6.2f}  x {x0:4d}–{x1:4d}  tâm {c:6.1f}  lệch {c - 540:+6.1f}  y {y0}–{y1}  rộng {x1 - x0}')


if '--hook' in sys.argv:
    ts = [i * .5 for i in range(11)]; render(ts); table([('hook', t) for t in ts]); sys.exit()
fix = int(sys.argv[sys.argv.index('--fix') + 1]) if '--fix' in sys.argv else 0
for it in range(fix + 1):
    render(list(GROUPS.values())); aim = json.load(open(AIMF))
    print(f'-- vòng {it}'); table(list(GROUPS.items()))
    if it == fix:
        ex = [('chk', t) for t in (40.3, 42.2, 43.5, 44.3, 58.5, 62, 70.5, 76, 77.5, 81, 84, 87)]; render([t for _, t in ex]); table(ex); break
    for g, t in GROUPS.items():
        r = measure(t)
        if r: aim[g][0] = round(aim[g][0] + .7 * ((r[0] + r[1]) / 2 - 540) / aim[g][1], 3)
    json.dump(aim, open(AIMF, 'w'), indent=1)
