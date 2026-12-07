"""check_ink.py - đo tâm NÉT MỰC trên khung RENDER của mp4 (điểm ảnh), không dựa vào số đo của mã vẽ.
Dùng: python3 tools/check_ink.py  (đọc out/f/f_<t>.jpg đã trích từ mp4 xuất ra); mỗi dòng: khung, vùng y, màu, x min-max, tâm (mục tiêu 540 ± 1).
Mực = điểm ảnh gần màu mực (navy #1B2A4A, đỏ con dấu #D8452F, xanh ngọc #1F8A7A, vàng #F2B705) theo từng vùng ngang; bóng cobalt lệch KHÔNG tính."""
import numpy as np
from PIL import Image
COL = {'navy': (27, 42, 74), 'red': (216, 69, 47), 'teal': (31, 138, 122), 'mustard': (242, 183, 5)}
# (khung, tên, y0, y1, màu, x0, x1)
Z = [
 ('0.5', 'chip hook', 262, 322, 'navy', 125, 955), ('0.5', 'tiêu đề hook', 330, 500, 'navy', 125, 955), ('0.5', 'thẻ terminal', 560, 900, 'navy', 125, 955),
 ('5.0', 'phụ đề', 1296, 1432, 'navy', 125, 955),
 ('8.4', 'con dấu XSS (đỏ)', 960, 1220, 'red', 125, 955), ('8.4', 'phụ đề', 1360, 1432, 'navy', 125, 955),
 ('14.6', 'chip', 262, 322, 'navy', 125, 955), ('14.6', 'tiêu đề XSS', 330, 500, 'navy', 125, 955), ('14.6', 'thẻ A', 560, 740, 'navy', 125, 955), ('14.6', 'thẻ B', 900, 1080, 'navy', 125, 955), ('14.6', 'nguồn', 1160, 1220, 'navy', 125, 955),
 ('22.6', 'chip', 262, 322, 'navy', 125, 955), ('22.6', 'thẻ code', 380, 632, 'navy', 125, 955), ('22.6', 'thẻ terminal', 700, 930, 'navy', 125, 955), ('22.6', 'nhãn', 990, 1060, 'navy', 125, 955),
 ('27.0', 'thẻ terminal B4', 480, 790, 'navy', 125, 955), ('27.0', 'nhãn giả định', 850, 990, 'navy', 125, 955),
 ('36.8', 'thẻ code', 370, 734, 'navy', 125, 955), ('36.8', 'thẻ terminal', 756, 1008, 'navy', 125, 955), ('36.8', 'pill chú thích', 1050, 1190, 'navy', 125, 955),
 ('47.2', 'băng ✗', 380, 470, 'navy', 125, 955), ('47.2', 'lưới', 540, 940, 'navy', 125, 955), ('47.2', 'nguồn', 1010, 1070, 'navy', 125, 955),
 ('56.2', 'thẻ Jinja2', 380, 700, 'navy', 125, 955), ('56.2', 'thẻ JavaScript', 740, 1120, 'navy', 125, 955),
 ('62.6', 'tiêu đề', 380, 620, 'navy', 125, 955), ('62.6', 'băng ✗', 700, 790, 'navy', 125, 955), ('62.6', 'nguồn', 860, 920, 'navy', 125, 955),
 ('73.0', 'tấm trên', 420, 640, 'navy', 125, 955), ('73.0', 'tấm dưới (vàng)', 700, 900, 'mustard', 125, 955), ('73.0', 'chú thích', 990, 1090, 'navy', 125, 955),
 ('81.2', 'dòng kết', 400, 480, 'navy', 125, 955), ('81.2', 'con dấu TEXT (xanh ngọc)', 480, 780, 'teal', 125, 955), ('81.2', 'khung html.escape', 740, 890, 'navy', 125, 955), ('81.2', 'giấy ghi chú (vàng)', 930, 1170, 'mustard', 125, 955), ('81.2', 'chữ giấy ghi chú', 950, 1160, 'navy', 200, 880),
 ('85.4', 'ngăn kéo', 560, 1130, 'navy', 125, 955), ('85.4', 'nhãn TTS', 1230, 1280, 'navy', 125, 955), ('85.4', 'phụ đề outro', 1296, 1432, 'navy', 125, 955),
]
cache = {}
for t, name, y0, y1, c, x0, x1 in Z:
    im = cache.setdefault(t, np.asarray(Image.open(f'out/f/f_{t}.jpg').convert('RGB')).astype(int))
    reg = im[y0:y1, x0:x1]; d = np.abs(reg - np.array(COL[c])).sum(2); m = d < 70
    cols = np.where(m.sum(0) >= 2)[0]    # bỏ điểm lẻ (hạt bụi)
    if len(cols) == 0: print(f'{t:>5} {name:<28} (không thấy mực)'); continue
    a, b = cols.min() + x0, cols.max() + x0; print(f'{t:>5} {name:<28} x {a}-{b} tâm {(a + b) / 2:.1f}')
