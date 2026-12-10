"""Ghép vài ảnh thành một tấm xem nhanh: python3 sheet.py out.jpg a.jpg b.jpg ... (crop vùng 180..900 x 230..1460, giảm 0.5)"""
import sys
from PIL import Image
out, files = sys.argv[1], sys.argv[2:]
ims = [Image.open(f).crop((120, 230, 960, 1460)) for f in files]
w, h = ims[0].size; k = .55
ims = [i.resize((int(w * k), int(h * k))) for i in ims]
W = sum(i.size[0] for i in ims) + 8 * (len(ims) - 1)
sh = Image.new('RGB', (W, ims[0].size[1]), 'white'); x = 0
for i in ims: sh.paste(i, (x, 0)); x += i.size[0] + 8
sh.save(out, quality=90)
