"""measure.py — ĐO TRÊN MP4 XUẤT RA: lấy khung từ file mp4, đo tâm nét mực (mực tối hơn giấy rõ rệt) của các khối căn giữa theo vùng y.
Vùng: cờ giả định (y 255–318), tiêu đề/đầu trang (y 420–600 ở các nhịp có tiêu đề), phụ đề (y 1325–1435).
Chạy: python3 tools/measure.py [mp4] → in bảng; thoát ≠ 0 nếu có tâm lệch > 1,5 px so với 540."""
import os, sys, glob, subprocess, json
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
MP4 = sys.argv[1] if len(sys.argv) > 1 else glob.glob(os.path.join(EP, 'exports', '*.vi.mp4'))[0]
OUT = os.path.join(V, 'out', 'frames'); os.makedirs(OUT, exist_ok=True)
T = json.load(open(os.path.join(V, 'timeline.json'))); K = T['K']
def grab(t):
    f = os.path.join(OUT, f'm_{t:06.2f}.png'); subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{t}', '-i', MP4, '-frames:v', '1', f], check=True); return np.asarray(Image.open(f).convert('L')).astype(float)
def ctr(a, y0, y1, x0=100, x1=980, thr=150):
    m = a[y0:y1, x0:x1] < thr; cols = np.where(m.any(0))[0]
    return None if not len(cols) else (cols[0] + cols[-1]) / 2 + x0 + .5
rows = []
for name, t, y0, y1 in [('cờ', 2.0, 255, 320), ('tiêu đề (hook)', 4.8, 420, 580), ('phụ đề hook', 4.8, 1325, 1435), ('phụ đề nhịp 2', 8.0, 1325, 1435), ('đầu trang nhịp 4', 20.5, 440, 490),
                        ('ENOSPC', K['b6_enospc'] + 1.0, 420, 470), ('đầu trang nhịp 7', K['beat7'] + 2.0, 430, 540), ('outro', K['beat15'] + 1.2, 700, 860), ('phụ đề nhịp 9', 54.0, 1325, 1435), ('cờ cuối', K['beat15'] + 1.2, 255, 320)]:
    c = ctr(grab(t), y0, y1); rows.append((name, t, c)); print(f'{name:22s} t={t:6.2f}  tâm = {c if c is None else round(c, 1)}  lệch = {None if c is None else round(c - 540, 1)}')
bad = [r for r in rows if r[2] is None or abs(r[2] - 540) > 1.5]
sys.exit(1 if bad else 0)
