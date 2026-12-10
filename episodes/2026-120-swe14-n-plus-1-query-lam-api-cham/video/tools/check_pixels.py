"""check_pixels.py — đo tâm NÉT MỰC trên khung lấy từ mp4 cuối (ffmpeg → ảnh): dải tiêu đề, phụ đề (chữ đậm trong plaque), outro, hero. Dùng: python3 tools/check_pixels.py"""
import subprocess, numpy as np, os, io
from PIL import Image
EP = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
V = os.path.join(EP, 'exports', 'swe14-n-plus-1-query-lam-api-cham.vi.mp4')
def fr(t): return np.asarray(Image.open(io.BytesIO(subprocess.run(['ffmpeg','-loglevel','error','-ss',str(t),'-i',V,'-frames:v','1','-f','image2pipe','-vcodec','png','-'],capture_output=True,check=True).stdout)).convert('L')).astype(int)
def cx(a, y0, y1, x0=60, x1=1020, thr=105):
    m = (a[y0:y1, x0:x1] < thr).any(0); xs = np.nonzero(m)[0]; return (xs.min() + xs.max()) / 2 + x0, xs.min() + x0, xs.max() + x0
bad = 0
for nm, t, y0, y1 in [('nhãn giả định', 7.5, 262, 322), ('tiêu đề hook', 7.5, 370, 490), ('phụ đề hook', 1.5, 1330, 1415), ('công thức hook', 7.5, 985, 1040), ('khung SQL', 13.8, 520, 870), ('định nghĩa', 22.9, 535, 585),
                      ('tiêu đề tăng theo N', 33.4, 490, 550), ('JOIN: 1 truy vấn', 44.6, 760, 840), ('khung bảng hàm (cạnh trên)', 57.4, 554, 568), ('Theo mình dòng 1', 69.0, 540, 580), ('set_trace_callback', 71.5, 785, 820), ('outro dòng 1', 76.0, 678, 724), ('nhãn TTS', 75.7, 1160, 1200)]:
    c, a, b = cx(fr(t), y0, y1); d = c - 540; bad += abs(d) > 1.5
    print(f'{nm:20s} t={t:5}: x {a}–{b}  tâm {c:.1f}  lệch {d:+.1f}')
print('LỆCH >1,5px:', bad)
