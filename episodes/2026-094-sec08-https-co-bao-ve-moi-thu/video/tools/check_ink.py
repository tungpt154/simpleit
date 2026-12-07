"""check_ink.py - đo tâm NÉT MỰC (silkscreen #F2EEE1) trên khung RENDER của mp4 (điểm ảnh): mỗi dòng = khung, vùng y, x min-max, tâm (mục tiêu 540 ± 1; khối code căn trái: tâm của cả khối).
Dùng: python3 tools/check_ink.py  (đọc out/f/f_<t>.png đã trích từ mp4 xuất ra bằng ffmpeg). Phụ đề: chữ trắng ngà trong tấm tối; cụm hai thẻ/cluster: đo cả cặp."""
import numpy as np, sys
from PIL import Image
SILK = np.array((242, 238, 225))
# (khung, tên, y0, y1, x0, x1)
Z = [
 ('5.5', 'tiêu đề B1', 290, 520, 120, 960), ('5.5', 'tag ví dụ', 540, 670, 120, 960), ('5.5', 'khung kết nối (viền)', 700, 830, 120, 960), ('5.5', 'conn: ổ khoá+chữ', 740, 800, 200, 880), ('5.5', 'resp_card', 990, 1045, 200, 880), ('5.5', 'code A (khối)', 1100, 1200, 200, 880), ('5.5', 'phụ đề', 1340, 1440, 120, 960),
 ('14', 'h2', 280, 360, 120, 960), ('14', 'cụm 2 hộp (viền silk)', 480, 650, 120, 960), ('14', 'threats', 750, 880, 120, 960), ('14', 'hedge2', 930, 1050, 120, 960), ('14', 'phụ đề', 1340, 1440, 120, 960),
 ('22.5', 'cụm + chứng chỉ', 330, 520, 120, 960), ('22.5', 'cert_bind/err_box khung', 760, 940, 200, 880), ('22.5', 'err_box (khối)', 770, 930, 215, 865), ('22.5', 'err_cap', 985, 1120, 120, 960), ('22.5', 'src3 (khung)', 1190, 1310, 120, 960),
 ('30.5', 'h4', 280, 460, 120, 960), ('30.5', 'bind4', 500, 560, 120, 960), ('30.5', 'ba hàng (viền)', 600, 910, 120, 960), ('30.5', 'not4', 940, 1070, 120, 960), ('30.5', 'src4', 1200, 1310, 120, 960),
 ('36.5', 'lbl_pipe', 270, 340, 120, 960), ('36.5', 'cụm 2 hộp', 400, 590, 120, 960), ('36.5', 'code C (khối)', 780, 950, 215, 865), ('36.5', 'src5', 1200, 1310, 120, 960),
 ('45.6', 'h6', 280, 360, 120, 960), ('45.6', 'infer_note', 395, 520, 215, 865), ('45.6', 'hai linh kiện (viền)', 790, 960, 120, 960), ('45.6', 'out_scope', 1030, 1170, 120, 960), ('45.6', 'demo_toy', 1200, 1310, 120, 960),
 ('52.5', 'h7', 280, 460, 120, 960), ('52.5', 'khung app', 500, 1160, 120, 960), ('52.5', 'code D', 735, 800, 270, 810), ('52.5', 'output', 910, 960, 215, 865), ('52.5', 'ctx7', 995, 1110, 215, 865),
 ('62.9', 's1', 280, 460, 120, 960), ('62.9', 's2', 515, 570, 120, 960), ('62.9', 's3', 615, 750, 120, 960), ('62.9', 'op8 (khung)', 950, 1155, 120, 960), ('62.9', 'op8 (chữ)', 970, 1140, 215, 865), ('62.9', 'src8', 1170, 1310, 215, 865),
 ('66', 'tts_label', 1200, 1300, 215, 865), ('66', 'phụ đề outro', 1340, 1440, 120, 960),
]
cache = {}
for t, name, y0, y1, x0, x1 in Z:
    im = cache.setdefault(t, np.asarray(Image.open(f'out/f/f_{t}.png').convert('RGB')).astype(int))
    reg = im[y0:y1, x0:x1]; m = np.abs(reg - SILK).sum(2) < 90
    cols = np.where(m.sum(0) >= 2)[0]
    if len(cols) == 0: print(f'{t:>5} {name:<26} (không thấy mực)'); continue
    a, b = cols.min() + x0, cols.max() + x0; print(f'{t:>5} {name:<26} x {a}-{b} tâm {(a + b) / 2:.1f}')
