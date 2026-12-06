"""make_onscreen.py — ALG-20: mọi con số/code/hình học trên hình lấy từ research/code (chạy lại + assert) → video/onscreen.json
Chạy: python3 video/tools/make_onscreen.py (chỉ thư viện chuẩn). film.js không gõ tay số nào của bài toán.
Hình học (góc điểm trên vòng, chủ sở hữu từng cung) tính bằng đúng h/build_ring/lookup của snippet.py."""
import json, os, subprocess, sys, bisect, hashlib
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V); CODE = os.path.join(EP, 'research', 'code')
def run(f): return subprocess.run([sys.executable, '-I', os.path.join(CODE, f)], capture_output=True, text=True, check=True, cwd=CODE).stdout
snip = run('snippet.py'); ref_s = open(os.path.join(CODE, 'snippet_output.txt'), encoding='utf-8').read()
assert snip.replace('\r', '') == ref_s.split('\n', 1)[1] or snip == ref_s, 'snippet_output.txt khác kết quả chạy lại'
demo = run('consistent_hash_demo.py'); ref_d = open(os.path.join(CODE, 'output.txt'), encoding='utf-8').read()
assert demo.strip().split('\n') == ref_d.strip().split('\n')[2:] or demo.strip() == ref_d.strip().split('\n', 2)[2].strip(), 'output.txt khác kết quả chạy lại consistent_hash_demo.py'
src = open(os.path.join(CODE, 'snippet.py'), encoding='utf-8').read().split('\n')
# ---- dòng kết quả (nguyên văn snippet_output.txt) ----
res = [l for l in snip.strip().split('\n')]
assert res == ['mod N : 7955 / 10000', 'ring  : 2049 / 10000'], res
dot = lambda n: f'{n:,}'.replace(',', '.')
# ---- số từ output.txt ----
OD = {l.split(':')[0].strip(): l for l in ref_d.split('\n')}
import re
def num(pat, s): return re.search(pat, s).group(1)
v1 = [l for l in ref_d.split('\n') if l.startswith('vnodes=  1')][0]; v100 = [l for l in ref_d.split('\n') if l.startswith('vnodes=100')][0]
n99 = [l for l in ref_d.split('\n') if l.startswith('N=99')][0]; sp = [l for l in ref_d.split('\n') if l.startswith('ring 100 vn, 20')][0]
mod_moved = int(num(r'mod moved=\s*(\d+)', v100)); ring_moved = int(num(r'ring moved=\s*(\d+)', v100)); mod_old = int(num(r'between OLD nodes=(\d+)', v100)); ring_old = int(num(r'to OLD node=(\d+)', v100))
assert (mod_moved, ring_moved, mod_old, ring_old) == (7955, 2049, 5980, 0)
b1 = [num(r'max/mean=([\d.]+)', v1), num(r'min/mean=([\d.]+)', v1)]; b100 = [num(r'max/mean=([\d.]+)', v100), num(r'min/mean=([\d.]+)', v100)]
assert b1 == ['1.81', '0.30'] and b100 == ['1.10', '0.88']
m99 = float(num(r'mod ([\d.]+)', n99.split('|')[0])); r99 = float(num(r'ring\(100 vn\) ([\d.]+)', n99))
assert (m99, r99) == (0.990, 0.009)
lo, hi = float(num(r'min=([\d.]+)', sp)), float(num(r'max=([\d.]+)', sp)); assert (lo, hi) == (0.191, 0.207)
vc = lambda s: s.replace('.', ',')
pct = lambda x: vc(f'{x * 100:.1f}') + '%'
# ---- hình học vòng bằng đúng h / build_ring / lookup ----
exec('\n'.join(src[0:15]), globals := {'__name__': 'x'})  # import + h + build_ring + lookup (dòng 1–15 của snippet.py)
h, build_ring, lookup = globals['h'], globals['build_ring'], globals['lookup']
M = 1 << 256; old, new = list('ABCD'), list('ABCDE'); keys = ['key-' + str(i) for i in range(10000)]
BINS = 720
def owners(ring):  # chủ sở hữu của vị trí giữa mỗi ô (theo đúng quy tắc successor/bisect của lookup)
    out = []
    for b in range(BINS):
        p = int((b + .5) / BINS * M); i = bisect.bisect(ring, (p, '')); out.append(ring[i % len(ring)][1])
    return out
r100o, r100n = build_ring(old, 100), build_ring(new, 100); r1 = build_ring(old, 1)
o100, n100 = owners(r100o), owners(r100n); o1 = owners(r1)
assert all(a == b or b == 'E' for a, b in zip(o100, n100)), 'ô đổi chủ phải sang E'
moved_bins = [1 if n == 'E' else 0 for n in n100]
pts1 = [{'node': n, 'a': h(n + '#0') / M} for n in old]
# khoá minh hoạ cho nhịp 4: khoá có cung tới nút kế dài vừa phải (0,16–0,30 vòng) trên vòng 1 điểm/nút
pos1 = sorted((h(n + '#0'), n) for n in old)
def succ_dist(k):
    p = h(k); i = bisect.bisect(r1, (p, '')); q = r1[i % 4][0]; return ((q - p) % M) / M, r1[i % 4][1]
cand = [(k, *succ_dist(k)) for k in keys[:300]]; cand = [c for c in cand if 0.16 <= c[1] <= 0.30]
key = cand[0]; assert lookup(r1, key[0]) == key[2]
kp = {'name': key[0], 'a': h(key[0]) / M, 'to': key[2], 'ta': h(key[2] + '#0') / M}
# số học đã kiểm: tỉ lệ khoá thật trên cung đổi chủ ~ 2049/10000
load1 = {n: [lookup(r1, k) for k in keys].count(n) for n in old}; mean = 2500
assert f'{max(load1.values()) / mean:.2f}' == '1.81' and f'{min(load1.values()) / mean:.2f}' == '0.30'
rr = build_ring(old, 100); l100 = {n: [lookup(rr, k) for k in keys].count(n) for n in old}
assert f'{max(l100.values()) / mean:.2f}' == '1.10' and f'{min(l100.values()) / mean:.2f}' == '0.88'
assert sum(1 for k in keys if lookup(r100o, k) != lookup(r100n, k)) == 2049 and len(r100o) == 400 and len(build_ring(old, 1)) == 4
# ---- code trên hình: nguyên văn snippet.py, xuống dòng hiển thị (không đổi nội dung) ----
def softwrap(line, width, hang=4):
    if len(line) <= width: return [line]
    ind = len(line) - len(line.lstrip(' ')); toks = line.lstrip(' ').split(' '); out = []; cur = ' ' * ind
    for t in toks:
        add = (t if cur.strip() == '' else ' ' + t)
        if len(cur) + len(add) > width and cur.strip(): out.append(cur); cur = ' ' * (ind + hang) + t
        else: cur += add
    out.append(cur); return out
WID = 34
def code(lines):
    d = []
    for l in lines:
        w = softwrap(l, WID)
        assert ''.join(x.strip() for x in w) == ''.join(l.split()) or ' '.join(x.strip() for x in w) == ' '.join(l.split())
        d += [{'s': x, 'cont': i > 0} for i, x in enumerate(w)]
    return d
li_br = src.index('def build_ring(nodes, vnodes=100):'); li_lk = src.index('def lookup(ring, key):')
assert max(len(src[li_br + 1]), len(src[li_lk + 1])) > 36 and len(src[li_br + 1]) >= 78
br = [src[li_br], src[li_br + 1]]; lk = [src[li_lk], src[li_lk + 1], src[li_lk + 2]]
assert lk[2] == '    return ring[i % len(ring)][1]' and all(c.isascii() for c in br + lk)
out = {'res': res, 'pct_mod': pct(mod_moved / 10000), 'pct_ring': pct(ring_moved / 10000), 'mod_moved': mod_moved, 'ring_moved': ring_moved, 'mod_old': mod_old, 'ring_old': ring_old,
       'frac_mod': mod_moved / 10000, 'frac_ring': ring_moved / 10000, 'pct99_mod': pct(m99), 'pct99_ring': pct(r99), 'frac99_mod': m99, 'frac99_ring': r99,
       'b1': [vc(x) for x in b1], 'b100': [vc(x) for x in b100], 'spread': [pct(lo), pct(hi)], 'pts400': len(r100o), 'pts4': len(build_ring(old, 1)),
       'bins': BINS, 'old100': o100, 'new100': n100, 'moved': moved_bins, 'old1': o1, 'epts': [h('E#' + str(v)) / M for v in range(100)], 'pts100': [[h(n + '#' + str(v)) / M, n] for n in old for v in range(100)], 'pts1': pts1, 'key': kp,
       'code_lookup': code(lk), 'code_build': code(br), 'py': 'Python 3.9.6', 'k20': 4, 'same_first': 4}
json.dump(out, open(os.path.join(V, 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False)
print('onscreen.json OK:', res, out['pct_mod'], out['pct_ring'], out['pct99_mod'], out['pct99_ring'], out['b1'], out['b100'], 'moved bins', sum(moved_bins), '/', BINS, 'key', kp['name'], '->', kp['to'])
print('\n'.join(d['s'] for d in out['code_build'] + out['code_lookup']))
