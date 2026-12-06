"""Đo tâm NÉT MỰC trên frame render (không dùng hộp bao của mã vẽ): với mỗi chữ/thẻ căn giữa (want = 540) trong boxes.json, tìm các pixel 'sáng hơn nền'
trong dải y của phần tử, hạn chế x trong hộp ± 24 px, lấy mép trái/phải ngoài cùng → (trái+phải)/2 − 540. Dung sai ±1 px.
Với chữ: ngưỡng độ sáng; với thẻ: dùng viền 1 px (sáng hơn bề mặt)."""
import json, os, sys
import numpy as np
from PIL import Image
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'out', 'measure'); B = json.load(open(os.path.join(D, 'boxes.json')))
res = []; worst = (0, '')
for t, L in sorted(B.items(), key=lambda kv: float(kv[0])):
    im = np.asarray(Image.open(os.path.join(D, f'nosub_{t}.png')).convert('RGB')).astype(int); lum = im.max(axis=2)
    for b in L:
        if b['want'] is None or abs(b['want'] - 540) > .5 or b['a'] < .95 or b['kind'] not in ('text', 'card'): continue
        y0, y1 = int(b['y0']) + 1, int(b['y1']) - 1; x0, x1 = max(0, int(b['x0']) - 24), min(1080, int(b['x1']) + 24)
        if b['kind'] == 'text':
            reg = lum[y0:y1, x0:x1]; thr = 95
            m = reg > thr
        else:   # thẻ: quét từ NGOÀI vào ở dải giữa chiều cao; mép = điểm đầu tiên sáng hơn nền ngoài ≥ 7 (viền 1 px)
            ym = int((b['y0'] + b['y1']) / 2); xa, xb = max(0, int(b['x0']) - 20), min(1080, int(b['x1']) + 20); row = lum[ym - 1:ym + 2, xa:xb].max(axis=0)
            bgl = int(np.median(row[:6])); bgr = int(np.median(row[-6:])); lft = np.where(row > bgl + 7)[0]; rgt = np.where(row > bgr + 7)[0]
            if len(lft) == 0 or len(rgt) == 0: continue
            l, r = xa + lft[0], xa + rgt[-1] + 1; c = (l + r) / 2 - 540
            res.append((float(t), b['kind'], b['name'][:34], l, r, c))
            if abs(c) > abs(worst[0]): worst = (c, f"t={t} {b['kind']} {b['name'][:30]}")
            continue
        cols = np.where(m.any(axis=0))[0]
        if len(cols) < 2: continue
        l, r = x0 + cols[0], x0 + cols[-1] + 1; c = (l + r) / 2 - 540
        res.append((float(t), b['kind'], b['name'][:34], l, r, c))
        if abs(c) > abs(worst[0]): worst = (c, f"t={t} {b['kind']} {b['name'][:30]}")
print(f'{len(res)} phép đo (chữ/thẻ căn giữa, trên ảnh render)')
for r in res:
    flag = '' if abs(r[5]) <= 1.5 else '  <-- lệch'
    print(f't={r[0]:>5} {r[1]:<4} {r[2]:<36} [{r[3]},{r[4]}] tâm {r[5]:+.1f}{flag}')
big = [r for r in res if abs(r[5]) > 1.5]
print('lớn nhất:', f'{worst[0]:+.2f} px', worst[1]); print('số phép đo lệch >1,5 px:', len(big))
