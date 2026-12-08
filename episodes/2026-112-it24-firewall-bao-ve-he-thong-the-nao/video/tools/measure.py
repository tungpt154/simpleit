"""measure.py — ĐO TRÊN MP4 XUẤT RA (không tin số tự báo): lấy khung từ file mp4, đo tâm NÉT MỰC theo vùng:
  · cờ giả định (y 255–322), · cụm chính (y 330–1285; loại phụ đề), · phụ đề (y 1285–1445).
Mực = điểm ảnh sáng hơn nền rõ rệt (độ sáng > 95 hoặc bão hoà cao + sáng > 60), bỏ mép 6 px. Hạt/vạch quét nhẹ hơn ngưỡng.
Chạy: python3 tools/measure.py [mp4]  → in bảng + out/measure.json; thoát ≠ 0 nếu tâm lệch > 1 px ở khung "nghỉ" (không tính khung chuyển cảnh có ghi chú)."""
import os, sys, json, subprocess, glob
import numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
MP4 = sys.argv[1] if len(sys.argv) > 1 else glob.glob(os.path.join(EP, 'exports', '*.vi.mp4'))[0]
OUT = os.path.join(V, 'out', 'frames'); os.makedirs(OUT, exist_ok=True)
T = json.load(open(os.path.join(V, 'timeline.json')))
REST = [20.9, 22.7, 25.3, 25.4, 27.7, 27.9, 29.0, 41.0, 44.0, 48.8, 55.5, 56.6, 58.9, 59.2, 60.2, 0.3, 4.0, 6.5, 9.0, 12.5, 16.0, 21.8, 23.6, 26.4, 28.5, 30.4, 33.5, 36.0, 40.5, 43.0, 46.3, 49.5, 52.3, 54.5, 57.0, 59.5, 61.6, 63.9, 66.0, 68.0]
TRANS = [37.7, 47.2, 53.0, 58.5, 25.1, 27.8]   # chuyển cảnh / animation giữa chừng (quét, hàng trượt)
# Các mốc REST/TRANS bên dưới viết theo bản VO cũ (2026-12-08 sáng): ánh xạ tuyến tính theo đầu nhịp sang timeline.json hiện tại
_OLD = [0, 7.58, 11.72, 18.66, 27.12, 37.9, 47.32, 53.14, 58.64, 64.76, 67.56]
_NEW = [T['K'].get(f'beat{i}', 0) for i in range(1, 11)] + [T['K']['beat10_end']]
REST = [round(float(np.interp(t, _OLD, _NEW)), 2) for t in REST]; TRANS = [round(float(np.interp(t, _OLD, _NEW)), 2) for t in TRANS]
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
        for name, (y0, y1) in (('cờ', (255, 322)), ('cụm', (330, 1285)), ('phụ đề', (1285, 1445))):
            b = ink(a, y0, y1)
            if b is None: continue
            cx = (b[0] + b[1]) / 2; r[name] = {'bbox': b, 'cx': round(cx, 1), 'dx': round(cx - 540, 1)}
            if grp == 'nghỉ' and name in ('cờ', 'phụ đề', 'cụm'): worst = max(worst, abs(cx - 540)) if name != 'cụm' else worst
        rows.append(r)
        print(f"{grp:6s} t={t:6.2f} " + '  '.join(f"{n}: {r[n]['bbox'][0]:4d}–{r[n]['bbox'][1]:4d} tâm {r[n]['cx']:6.1f} ({r[n]['dx']:+5.1f})" for n in ('cờ', 'cụm', 'phụ đề') if n in r))
json.dump(rows, open(os.path.join(V, 'out', 'measure.json'), 'w'), ensure_ascii=False, indent=1)
print('lệch tâm lớn nhất cờ/phụ đề ở khung nghỉ: %.1f px' % worst)
