"""sheet.py — contact sheet of stills: python3 tools/sheet.py out/s name t1 t2 ... (stills must exist as out/s/<prefix>_<t>.jpg)"""
import sys
from PIL import Image, ImageDraw
d, name, *ts = sys.argv[1:]
cols = 6; w = 360; h = 400
rows = (len(ts) + cols - 1) // cols
sh = Image.new('RGB', (cols * w, rows * (h + 18)), (255, 255, 255)); dr = ImageDraw.Draw(sh)
for i, t in enumerate(ts):
    im = Image.open(f'{d}/{name}_{t}.jpg').crop((0, 230, 1080, 1470)).resize((w, int(1240 * w / 1080)))
    x, y = (i % cols) * w, (i // cols) * (h + 18); sh.paste(im, (x, y + 18)); dr.text((x + 4, y + 2), t, fill=(200, 0, 0))
sh.save(f'{d}/sheet_{name}.png')
