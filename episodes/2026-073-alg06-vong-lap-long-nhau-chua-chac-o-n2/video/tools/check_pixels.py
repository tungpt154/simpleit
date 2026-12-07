"""check_pixels.py — đo tâm NÉT MỰC trên khung lấy từ mp4 cuối (ffmpeg → ảnh): dải tiêu đề, phụ đề (chữ đậm trong plaque), outro, hero. Dùng: python3 tools/check_pixels.py"""
import subprocess, numpy as np, os, io
from PIL import Image
EP = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
V = os.path.join(EP, 'exports', 'alg06-vong-lap-long-nhau-chua-chac-o-n2.vi.mp4')
def fr(t): return np.asarray(Image.open(io.BytesIO(subprocess.run(['ffmpeg','-loglevel','error','-ss',str(t),'-i',V,'-frames:v','1','-f','image2pipe','-vcodec','png','-'],capture_output=True,check=True).stdout)).convert('L')).astype(int)
def cx(a, y0, y1, x0=60, x1=1020, thr=95):
    m = (a[y0:y1, x0:x1] < thr).any(0); xs = np.nonzero(m)[0]; return (xs.min() + xs.max()) / 2 + x0, xs.min() + x0, xs.max() + x0
bad = 0
for nm, t, y0, y1 in [('tiêu đề hook', 5.0, 280, 382), ('phụ đề hook', 3.0, 1330, 1415), ('khung code A hook', 5.0, 436, 712), ('khung code B hook', 5.0, 776, 1130), ('hero B2', 12.5, 410, 520), ('code A tờ 3', 18.0, 330, 600), ('hero B9 dòng 1', 62.0, 400, 445),
                      ('outro dòng 1', 66.0, 678, 724), ('nhãn TTS', 66.3, 1160, 1200), ('phụ đề B8', 54.0, 1330, 1415), ('bảng B5', 36.0, 1120, 1220)]:
    c, a, b = cx(fr(t), y0, y1); d = c - 540; bad += abs(d) > 1.5
    print(f'{nm:20s} t={t:5}: x {a}–{b}  tâm {c:.1f}  lệch {d:+.1f}')
print('LỆCH >1,5px:', bad)
