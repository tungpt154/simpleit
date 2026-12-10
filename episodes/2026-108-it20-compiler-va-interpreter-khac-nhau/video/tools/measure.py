"""measure.py — đo tâm NÉT MỰC (điểm ảnh tối: độ sáng < 85 = bút, chữ; không tính marker vàng/xám, giấy, bóng) của nội dung và của phụ đề tại các điểm nghỉ.
Chạy: python3 tools/measure.py [--src still|mp4 <file>]  → out/measure.json + bảng.  Mặc định render still (nosub=1 cho nội dung; có phụ đề cho đo mảnh giấy).
Với --mp4 F: đo thẳng trên khung của file MP4 xuất ra (ffmpeg), nội dung và phụ đề cùng khung: nội dung = y < 1290, phụ đề = y 1290–1445."""
import os, sys, json, subprocess, io
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar'))
REST = {'A 0.1': 0.1, 'A 3.0': 3.0, 'A 6.6': 6.6, 'B 12.0': 12.0, 'B 15.5': 15.5, 'C 19.8': 19.8, 'D 26.9': 26.9, 'D ride 23.0': 23.0, 'E 33.0': 33.0, 'E 38.5': 38.5,
        'dive 44.0': 44.0, 'dive 45.4': 45.4, 'G 51.0': 51.0, 'G 55.6': 55.6, 'H 59.6': 59.6, 'H 62.0': 62.0}
mp4 = sys.argv[sys.argv.index('--mp4') + 1] if '--mp4' in sys.argv else None
os.makedirs(os.path.join(V, 'out', 'measure'), exist_ok=True)
def ink(a, y0=0, y1=None):
    lum = a.mean(2); m = lum < 85
    m[:, :6] = m[:, -6:] = False; sub = m[y0:y1]
    ys, xs = np.nonzero(sub)
    if not len(xs): return None
    x0, x1 = int(xs.min()), int(xs.max()); return [x0, int(ys.min()) + y0, x1, int(ys.max()) + y0, (x0 + x1) / 2]
res = {}
if not mp4 and '--reuse' not in sys.argv:
    d = os.path.join(V, 'out', 'measure')
    for q, tag in (('nosub=1', 'n'), ('', 's')):
        subprocess.run(['node', 'core/render/still.mjs', V, *map(str, REST.values()), '--size', '1080x1920', '--q', q, '--out', d, '--prefix', tag + '_'], cwd=LIB, check=True, capture_output=True)
def frame(t, tag):
    if mp4:
        p = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(t), '-i', mp4, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], capture_output=True, check=True).stdout
        return np.asarray(Image.open(io.BytesIO(p)).convert('RGB')).astype(int)
    return np.asarray(Image.open(os.path.join(V, 'out', 'measure', f'{tag}_{t}.jpg')).convert('RGB')).astype(int)
for name, t in REST.items():
    a = frame(t, 'n') if not mp4 else frame(t, 's')
    c = ink(a, 0, 1290); s = ink(frame(t, 's'), 1290, 1446)
    res[name] = {'t': t, 'content': c, 'sub': s}
    f = lambda v: f"x {v[0]:4d}–{v[2]:4d} y {v[1]:4d}–{v[3]:4d} tâm {v[4]:6.1f} ({v[4]-540:+.1f})" if v else 'không có'
    print(f"{name:12s} nội dung: {f(c)} | phụ đề: {f(s)}")
json.dump(res, open(os.path.join(V, 'out', 'measure.json'), 'w'), indent=1)
