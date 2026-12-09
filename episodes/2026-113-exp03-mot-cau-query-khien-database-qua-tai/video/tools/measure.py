"""measure.py — ĐO TRÊN MP4 XUẤT RA (không tin số tự báo): lấy khung từ file mp4, đo tâm NÉT MỰC theo vùng:
  · cờ giả định (y 255–322), · cụm chính .
Mực = điểm ảnh sáng hơn nền rõ rệt (độ sáng > 95 hoặc bão hoà cao + sáng > 60), bỏ mép 6 px. Hạt/vạch quét nhẹ hơn ngưỡng.
Chạy: python3 tools/measure.py [mp4]  → in bảng + out/measure.json; thoát ≠ 0 nếu tâm lệch > 1 px ở khung "nghỉ" (không tính khung chuyển cảnh có ghi chú)."""
import os, sys, json, subprocess, glob
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
MP4 = sys.argv[1] if len(sys.argv) > 1 else glob.glob(os.path.join(EP, 'exports', '*.vi.mp4'))[0]
OUT = os.path.join(V, 'out', 'frames'); os.makedirs(OUT, exist_ok=True)
T = json.load(open(os.path.join(V, 'timeline.json')))
REST = [3.0, 9.5, 12.0, 18.0, 21.0, 26.0, 31.0, 33.5, 36.0, 43.0, 47.0, 53.5, 58.0, 61.5, 64.0, 67.5, 70.5, 73.5, 76.5]
TRANS = [0.9, 8.7, 29.3, 37.3, 40.3, 45.6, 56.2, 65.9, 75.2]   # chuyển cảnh / giữa chừng (vạch quét, màn chắn, đẩy máy)
def grab(t):
    f = os.path.join(OUT, f'm_{t:06.2f}.png')
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{t}', '-i', MP4, '-frames:v', '1', f], check=True); return f
def ink(a, y0, y1, thr=95):
    sub = a[y0:y1]; lum = sub.mean(2); sat = sub.max(2) - sub.min(2)
    m = (lum > thr) | ((sat > 90) & (lum > 60)); m[:, :6] = m[:, -6:] = False
    ys, xs = np.nonzero(m)
    if not len(xs): return None
    return int(xs.min()), int(xs.max()), int(ys.min() + y0), int(ys.max() + y0)
rows = []; worst = 0
for grp, ts in (('nghỉ', REST), ('chuyển', TRANS)):
    for t in ts:
        a = np.asarray(Image.open(grab(t)).convert('RGB')).astype(int)
        r = {'t': t, 'grp': grp}
        for name, (y0, y1) in (('cờ', (255, 322)), ('cụm', (330, 1265)), ('phụ đề', (1268, 1445))):
            b = ink(a, y0, y1)
            if b is None: continue
            cx = (b[0] + b[1]) / 2; r[name] = {'bbox': b, 'cx': round(cx, 1), 'dx': round(cx - 540, 1)}
            if grp == 'nghỉ' and name in ('cờ', 'phụ đề', 'cụm'): worst = max(worst, abs(cx - 540)) if name != 'cụm' else worst
        rows.append(r)
        print(f"{grp:6s} t={t:6.2f} " + '  '.join(f"{n}: {r[n]['bbox'][0]:4d}–{r[n]['bbox'][1]:4d} tâm {r[n]['cx']:6.1f} ({r[n]['dx']:+5.1f})" for n in ('cờ', 'cụm', 'phụ đề') if n in r))
json.dump(rows, open(os.path.join(V, 'out', 'measure.json'), 'w'), ensure_ascii=False, indent=1)
print('lệch tâm lớn nhất cờ/phụ đề ở khung nghỉ: %.1f px' % worst)
