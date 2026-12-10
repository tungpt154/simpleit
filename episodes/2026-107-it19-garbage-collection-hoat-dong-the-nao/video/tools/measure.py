"""measure.py — đo tâm NÉT MỰC (không phải tâm ô chữ) của nội dung trong khung nhìn tại mỗi điểm nghỉ của máy quay.
Chạy: python3 tools/measure.py   (cần LIB, node; dùng still.mjs với nosub=1&nopens=1&noroute=1). Ra out/measure.json + in bảng.
Mực = điểm ảnh tối hơn nền (độ sáng < 205) hoặc có màu (max−min > 55). Vùng an toàn chữ: x 180–900, y 250–1290 (phụ đề ở 1300–1440)."""
import os, json, subprocess
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar'))
REST = {'A hook 5.9': 5.9, 'A 2.8': 2.8, 'B 14.0': 14.0, 'C 26.3': 26.3, 'D 37.4': 37.4, 'D 31.0': 31.0, 'E 46.6': 46.6, 'F 55.9': 55.9, 'G 63.05': 63.05, 'H 67.3': 67.3, 'I 72.1': 72.1, 'I cuoi 75.9': 75.9}
out = os.path.join(V, 'out', 'measure'); os.makedirs(out, exist_ok=True)
subprocess.run(['node', 'core/render/still.mjs', V, *map(str, REST.values()), '--size', '1080x1920', '--q', 'nosub=1&nopens=1&noroute=1', '--out', out, '--prefix', 'm_'], cwd=LIB, check=True, capture_output=True)
res = {}
for name, t in REST.items():
    a = np.asarray(Image.open(os.path.join(out, f'm_{t}.jpg')).convert('RGB')).astype(int)
    lum = a.mean(2); sat = a.max(2) - a.min(2)
    m = (lum < 205) | (sat > 55); m[:, :6] = m[:, -6:] = False
    ys, xs = np.nonzero(m)
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    res[name] = {'t': t, 'bbox': [int(x0), int(y0), int(x1), int(y1)], 'cx': round((x0 + x1) / 2, 1), 'dx': round((x0 + x1) / 2 - 540, 1),
                 'in_safe': bool(x0 >= 180 - 12 and x1 <= 900 + 12 and y0 >= 250 - 12 and y1 <= 1270)}
    print(f"{name:20s} t={t:5.1f}  x {x0:4d}–{x1:4d}  y {y0:4d}–{y1:4d}  tâm x = {res[name]['cx']:6.1f} (lệch {res[name]['dx']:+.1f})  trong vùng an toàn: {res[name]['in_safe']}")
json.dump(res, open(os.path.join(V, 'out', 'measure.json'), 'w'), ensure_ascii=False, indent=1)
