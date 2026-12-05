"""measure_center.py — đo tâm cụm chính bằng bbox mực trên khung render (không có phụ đề). Cụm = điểm ảnh tối (độ sáng < 140) trong y 380–1262
(đáy 1470 ở khung kết). Mục tiêu: tâm x = 540 ±2 ở mọi khung nghỉ. In ra: t, x0, x1, tâm, lệch.   Dùng: python3 tools/measure_center.py [t ...]"""
import os, subprocess, sys, json
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); LIB = os.environ.get('LIB', os.path.expanduser('~/lemo-opuscar'))
K = json.load(open(os.path.join(V, 'timeline.json')))['K']
REST = [1.0, 9.0, K['beat2'] + 7.0, K['beat3'] + 9.0, K['beat4'] + 7.5, K['b5_mahoa'] + 1.2, K['beat6'] + 7.0, K['b7_chu'] + 1.0, K['beat8'] + 5.0, 89.3]
ts = [float(x) for x in sys.argv[1:]] or REST
out = '/tmp/mc65'; os.makedirs(out, exist_ok=True)
subprocess.run(['node', f'{LIB}/core/render/still.mjs', V, *[f'{t:.2f}' for t in ts], '--size', '1080x1920', '--q', 'nosub=1', '--out', out, '--prefix', 'm_'], check=True, capture_output=True)
for t in ts:
    a = np.asarray(Image.open(f'{out}/m_{t:.2f}.jpg').convert('L')).astype(int)
    y1 = 1470 if t > 84 else 1262
    m = a[380:y1] < 140
    # bỏ mép bàn tối (vùng đen thật: độ sáng < 40 liền khối ở hai bên khung): chỉ tính cột có mực xen kẽ giấy
    cols = np.where(m.sum(0) > 0)[0]
    if not len(cols): print(f't={t:6.2f}  không có mực'); continue
    x0, x1 = cols.min(), cols.max()
    print(f't={t:6.2f}  x {x0:4d}–{x1:4d}  tâm {(x0 + x1) / 2:6.1f}  lệch {(x0 + x1) / 2 - 540:+6.1f}')
