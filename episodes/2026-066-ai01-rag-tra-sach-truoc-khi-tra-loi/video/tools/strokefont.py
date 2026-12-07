"""strokefont.py — tạo dữ liệu nét (single-line, có thứ tự viết) từ font Itim (SIL OFL 1.1) bằng cách tách xương (skeleton).
Chạy:  <venv có scikit-image, fonttools, pillow, numpy> tools/strokefont.py  → fonts/itim-strokes.json
Mỗi ký tự: {adv, strokes:[[ [x,y],... ]]}  toạ độ theo em (1 em = 1.0; y xuống dưới, baseline y=0, x-height ≈ -0.5).
Thứ tự viết: thân chữ trước, dấu (mũ, móc, huyền, sắc, hỏi, ngã, nặng) sau; nét từ trên xuống, trái sang phải."""
import json, os, sys, unicodedata, math
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from skimage.morphology import skeletonize
from skimage.measure import label
from fontTools.ttLib import TTFont

HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE)
FONT = os.path.join(V, 'fonts', 'Itim-Regular.ttf')
S = 480                      # px/em khi rasterize
PAD = 160
tt = TTFont(FONT); cmap = tt.getBestCmap(); hmtx = tt['hmtx']; upm = tt['head'].unitsPerEm
pil = ImageFont.truetype(FONT, S)

def chars():
    out = set()
    for ch in 'aăâeêioôơuưyAĂÂEÊIOÔƠUƯY':
        out.add(ch)
        for t in '̣̀́̃̉': out.add(unicodedata.normalize('NFC', ch + t))
    out |= set('đĐbcdfghjklmnpqrstvwxzBCDFGHJKLMNPQRSTVWXZ0123456789.,:;?!-_()/|+=\'"…%')
    return sorted(out)

NB = [(-1,-1),(-1,0),(-1,1),(0,-1),(0,1),(1,-1),(1,0),(1,1)]
def neighbors(sk, p):
    y, x = p; r = []
    for dy, dx in NB:
        yy, xx = y+dy, x+dx
        if 0 <= yy < sk.shape[0] and 0 <= xx < sk.shape[1] and sk[yy, xx]: r.append((yy, xx))
    return r

def trace(sk):
    """Tách xương thành các đường (list điểm) giữa nút (đầu mút / ngã ba)."""
    pts = set(map(tuple, np.argwhere(sk)))
    deg = {p: len(neighbors(sk, p)) for p in pts}
    nodes = {p for p, d in deg.items() if d != 2}
    seen = set(); paths = []
    def walk(a, b):
        path = [a, b]; seen.add((a, b)); seen.add((b, a))
        while b not in nodes:
            nx = [q for q in neighbors(sk, b) if q != path[-2] and q not in path[-3:]]
            if not nx: break
            nx.sort(key=lambda q: abs(q[0]-b[0]) + abs(q[1]-b[1]))   # ưu tiên láng giềng 4-hướng
            c = nx[0]
            seen.add((b, c)); seen.add((c, b)); path.append(c); b = c
            if b in path[:-1]: break
        return path
    for n in nodes:
        for q in neighbors(sk, n):
            if (n, q) not in seen: paths.append(walk(n, q))
    # vòng kín không có nút
    left = pts - {p for path in paths for p in path}
    while left:
        s = min(left, key=lambda p: (p[0], p[1])); path = [s]; prev = None; cur = s
        while True:
            nx = [q for q in neighbors(sk, cur) if q != prev and q in left]
            if not nx: break
            # đi ngược chiều kim đồng hồ: ưu tiên bên trái
            nx.sort(key=lambda q: (q[1], q[0])); nxt = nx[0]
            path.append(nxt); prev, cur = cur, nxt; left.discard(cur)
            if len(path) > 4 and max(abs(cur[0]-s[0]), abs(cur[1]-s[1])) <= 1: path.append(s); break
        paths.append(path); left -= set(path)
    return paths, nodes, deg

def rdp(pts, eps):
    if len(pts) < 3: return pts
    a, b = np.array(pts[0], float), np.array(pts[-1], float); d = b - a; n = np.hypot(*d)
    dist = [abs(np.cross(d, np.array(p, float) - a)) / n if n else np.hypot(*(np.array(p, float) - a)) for p in pts[1:-1]]
    i = int(np.argmax(dist))
    if dist[i] > eps: return rdp(pts[:i+2], eps)[:-1] + rdp(pts[i+1:], eps)
    return [pts[0], pts[-1]]

def merge_strokes(paths):
    """Nối các đoạn ở ngã ba theo hướng đi thẳng nhất (đổi hướng ít nhất)."""
    paths = [list(p) for p in paths if len(p) > 1]
    def dirv(p, end):   # vector hướng tại đầu mút
        q = p[:6] if end == 0 else p[-6:][::-1]
        a, b = np.array(q[0], float), np.array(q[-1], float); v = b - a; n = np.hypot(*v); return v / n if n else v
    changed = True
    while changed:
        changed = False; best = None
        for i, p in enumerate(paths):
            for j, q in enumerate(paths):
                if i >= j: continue
                for ei in (0, 1):
                    for ej in (0, 1):
                        a = p[0] if ei == 0 else p[-1]; b = q[0] if ej == 0 else q[-1]
                        if max(abs(a[0]-b[0]), abs(a[1]-b[1])) > 2: continue
                        c = float(np.dot(dirv(p, ei), dirv(q, ej)))       # -1 = đi thẳng
                        if c < -0.5 and (best is None or c < best[0]): best = (c, i, j, ei, ej)
        if best:
            _, i, j, ei, ej = best; p, q = paths[i], paths[j]
            if ei == 0: p = p[::-1]
            if ej == 1: q = q[::-1]
            paths[i] = p + q[1:]; del paths[j]; changed = True
    return paths

def glyph(ch):
    if ord(ch) not in cmap: return None
    img = Image.new('L', (int(S*1.6)+2*PAD, int(S*2.2)+2*PAD), 0)
    d = ImageDraw.Draw(img); ox, oy = PAD, PAD + int(S*1.1)
    d.text((ox, oy), ch, font=pil, fill=255, anchor='ls')           # baseline tại oy
    m = np.array(img) > 127
    if not m.any(): return {'adv': hmtx[cmap[ord(ch)]][0]/upm, 'strokes': []}
    sk = skeletonize(m)
    comp = label(sk, connectivity=2)
    strokes_by_comp = []
    for c in range(1, comp.max()+1):
        sub = comp == c
        if sub.sum() < 4: 
            ys, xs = np.nonzero(sub); strokes_by_comp.append(([[(ys.mean(), xs.mean()), (ys.mean(), xs.mean()+0.5)]], sub)); continue
        paths, nodes, deg = trace(sub)
        # tỉa gai ngắn (< 0.045 em) nối vào ngã ba
        sp = int(0.045*S)
        keep = []
        for p in paths:
            ends = [deg[p[0]] == 1, deg[p[-1]] == 1]
            if len(p) < sp and (ends[0] != ends[1]) and len(paths) > 1: continue
            keep.append(p)
        paths = merge_strokes(keep or paths)
        strokes_by_comp.append((paths, sub))
    out = []
    # thứ tự: thân (thành phần lớn nhất theo bbox) trước, dấu sau; dấu sắp theo vị trí
    def bb(sub): ys, xs = np.nonzero(sub); return ys.min(), ys.max(), xs.min(), xs.max()
    comps = []
    for paths, sub in strokes_by_comp:
        y0, y1, x0, x1 = bb(sub); comps.append((paths, (y1-y0)*(x1-x0) + 0.0, y0, x0))
    big = max(c[1] for c in comps)
    body = [c for c in comps if c[1] >= 0.4*big]; marks = [c for c in comps if c[1] < 0.4*big]
    body.sort(key=lambda c: c[3]); marks.sort(key=lambda c: (c[3]))
    for paths, *_ in body + marks:
        ps = []
        for p in paths:
            # hướng: bắt đầu từ đầu mút cao hơn / trái hơn (với nét gần ngang: trái trước)
            a, b = p[0], p[-1]
            if (b[0] + 0.35*b[1]) < (a[0] + 0.35*a[1]) and not (abs(a[0]-b[0]) < 0.04*S and False): p = p[::-1]
            ps.append(p)
        ps.sort(key=lambda p: (p[0][0] + 0.35*p[0][1]))
        for p in ps:
            q = rdp(p, 0.012*S) if len(p) > 3 else p
            # làm mượt nhẹ
            pts = [[(x - ox)/S, (y - oy)/S] for y, x in q]
            out.append([[round(a, 4), round(b, 4)] for a, b in pts])
    return {'adv': round(hmtx[cmap[ord(ch)]][0]/upm, 4), 'strokes': out}

if __name__ == '__main__':
    only = sys.argv[1] if len(sys.argv) > 1 else None
    G = {}
    for ch in ([only] if only else chars()):
        g = glyph(ch)
        if g: G[ch] = g
    if not only:
        json.dump({'font': 'Itim-Regular (OFL)', 'chars': G}, open(os.path.join(V, 'fonts', 'itim-strokes.json'), 'w'), ensure_ascii=False)
        print(len(G), 'glyphs', sum(len(g['strokes']) for g in G.values()), 'strokes')
