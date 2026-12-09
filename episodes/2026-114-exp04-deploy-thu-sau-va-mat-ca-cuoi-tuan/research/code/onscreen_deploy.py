"""onscreen_deploy.py — chuỗi số trên hình của EXP-04, lấy từ research/code/output.txt (không gõ tay), có assert.
Chạy: python3 research/code/onscreen_deploy.py  -> video/onscreen.json
Số liệu là MÔ PHỎNG (tham số giả định), không phải số đo thực."""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(os.path.dirname(HERE))
txt = open(os.path.join(HERE, 'output.txt'), encoding='utf-8').read()
blocks = re.split(r'\n(?=bug_rate=)', txt)
R = {}
for b in blocks:
    m = re.match(r'bug_rate=([\d.]+)% detect=(\d+) phút', b)
    if not m: continue
    key = (float(m.group(1)), int(m.group(2)))
    for line in b.splitlines()[1:]:
        mm = re.match(r'\s+(A2|A|B)\s+người bị ảnh hưởng=\s*(\d+) \(\s*([\d.]+)%\)', line)
        if mm: R[key + (mm.group(1),)] = (int(mm.group(2)), float(mm.group(3)))
vi = lambda p: f'{p:.1f}'.replace('.', ',') + '%'
head = txt.splitlines()[1]
assert 'USERS=20000' in head and 'STAGES=[0.05, 0.25, 1.0]' in head and 'THRESHOLD=0.01' in head, head
A30, A2_30, B30 = R[(30.0, 30, 'A')], R[(30.0, 30, 'A2')], R[(30.0, 30, 'B')]
A2_180, B180 = R[(30.0, 180, 'A2')], R[(30.0, 180, 'B')]
RA, RA2, RB = R[(0.3, 180, 'A')], R[(0.3, 180, 'A2')], R[(0.3, 180, 'B')]
assert vi(A30[1]) == '98,3%' and vi(B30[1]) == '1,3%' and vi(A2_30[1]) == '45,3%' and vi(A2_180[1]) == '94,3%' and vi(B180[1]) == '1,3%'
assert vi(RB[1]) == '2,6%' and vi(RA2[1]) == '2,8%'
out = {
  'users': '20.000', 'bug': '30%', 'rare': '0,3%', 'thr': '1%',
  'pct': {'A30': vi(A30[1]), 'A2_30': vi(A2_30[1]), 'A2_180': vi(A2_180[1]), 'B30': vi(B30[1]), 'B180': vi(B180[1]), 'RA2': vi(RA2[1]), 'RB': vi(RB[1])},
  'frac': {'A30': A30[1] / 100, 'A2_30': A2_30[1] / 100, 'A2_180': A2_180[1] / 100, 'B30': B30[1] / 100, 'B180': B180[1] / 100, 'RA2': RA2[1] / 100, 'RB': RB[1] / 100},
}
json.dump(out, open(os.path.join(EP, 'video', 'onscreen.json'), 'w'), ensure_ascii=False, indent=1)
print('onscreen.json', out['pct'])
