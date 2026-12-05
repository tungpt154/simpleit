"""measure_export.py — đo tâm mực có nghĩa TRÊN FILE EXPORT (giải mã bằng ffmpeg, không dùng ảnh tĩnh). Định nghĩa của người kiểm:
độ sáng < 160 trong y 362–1268, loại đồng hồ/phụ đề (ngoài vùng, và tấm phụ đề tối ở đáy), tuyến trang trí (sáng), thành phần chạm mép trái/phải ảnh.
Dùng: "$LIB/.venv/bin/python" tools/measure_export.py a:b:step [a:b:step ...]   (giây)   Ghi kết quả ra stdout."""
import os, subprocess, sys
import numpy as np
from scipy import ndimage
EP = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MP4 = os.path.join(EP, 'exports', [f for f in os.listdir(os.path.join(EP, 'exports')) if f.endswith('.vi.mp4')][0])
def frame(t):
    p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-ss', f'{t:.3f}', '-i', MP4, '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], capture_output=True, check=True)
    return np.frombuffer(p.stdout, np.uint8).reshape(1920, 1080).astype(int)
def measure(a, y1=1268):
    m = np.zeros(a.shape, bool); m[362:y1] = a[362:y1] < 160
    lab, n = ndimage.label(m, np.ones((3, 3))); keep = []
    if n:
        sz = ndimage.sum(m, lab, range(1, n + 1))
        keep = [i + 1 for i in range(n) if sz[i] <= 150000 and not ((lab[:, :4] == i + 1).any() or (lab[:, -4:] == i + 1).any())]
    m = np.isin(lab, keep); c = np.where(m.any(0))[0]
    return (c.min(), c.max()) if len(c) else None
if __name__ == '__main__':
    for spec in sys.argv[1:]:
        a, b, s = map(float, spec.split(':')); t = a
        while t <= b + 1e-6:
            r = measure(frame(t), 1470 if t > 85 else 1268)
            print(f't={t:6.2f}  ' + ('không có mực' if r is None else f'x {r[0]:4d}–{r[1]:4d}  tâm {(r[0] + r[1]) / 2:6.1f}  lệch {(r[0] + r[1]) / 2 - 540:+6.1f}  rộng {r[1] - r[0]}'))
            t += s
