#!/usr/bin/env python3
"""check_data.py — data.json phải khớp retry_sim.py / output.txt (không gõ tay số nào).
Chạy: python3 video/tools/check_data.py   (thoát != 0 nếu lệch)"""
import importlib.util, json, math, os, re, sys
D = os.path.dirname(os.path.abspath(__file__)); VID = os.path.dirname(D); EP = os.path.dirname(VID)
CODE = os.path.join(EP, 'research', 'code')
spec = importlib.util.spec_from_file_location('retry_sim', os.path.join(CODE, 'retry_sim.py'))
sim = importlib.util.module_from_spec(spec); spec.loader.exec_module(sim)
data = json.load(open(os.path.join(VID, 'data.json'), encoding='utf-8'))
names = ['A', 'B', 'C', 'D', 'E']
res = [sim.run(n, k, d, b) for n, k, d, b in sim.POLICIES]
for nm, (_, rows, _, _) in zip(names, res):               # 1) data.json == chạy lại mô phỏng
    assert data['offered'][nm] == [r[2] for r in rows], nm + ' offered lệch mô phỏng'
    assert data['ok'][nm] == [r[3] for r in rows], nm + ' ok lệch mô phỏng'
txt = open(os.path.join(CODE, 'output.txt'), encoding='utf-8').read().split('=' * 78)[1:]
assert len(txt) == 5
for nm, block in zip(names, txt):                          # 2) data.json == output.txt (đã commit)
    L = block.splitlines()
    def grab(p):
        i = next(k for k, l in enumerate(L) if l.startswith(p))
        return [int(x) for x in L[i].split(':', 1)[1].split()] + [int(x) for x in L[i + 1].split(')', 1)[1].split()]
    assert grab('tải vào:') == data['offered'][nm], nm + ' khác output.txt'
    assert int(re.search(r'đỉnh tải = (\d+)', block).group(1)) == max(data['offered'][nm])
O = data['offered']; N = data['N']
assert data['N'] == 100 and data['CAPACITY'] == 150 and data['OVERLOAD_GOODPUT'] == 40
assert (data['OUT_START'], data['OUT_END']) == (10, 15)          # lỗi giây 10..14 = 5 giây
assert data['OUT_END'] - data['OUT_START'] == 5
assert all(data['ok']['A'][t] == 0 for t in range(10, 15)) and data['ok']['A'][15] == 40
assert O['A'][44] == 2340 and abs(O['A'][44] / N - 23.4) < 1e-9 and max(O['A']) == 2340
assert [O['A'][t] for t in range(10, 16)] == [100, 200, 300, 400, 500, 600]
assert max(O['B']) == 400 and O['B'][44] == 335
assert O['C'][44] == 328 and O['D'][44] == 323 and 320 <= O['C'][44] <= 335 and 320 <= O['D'][44] <= 335   # "≈330"
assert max(O['E']) == 112 and O['E'][44] == 100
assert (max(O['B']) - 0) / N == 4.0 and max(3 + 1, 0) == 4         # tối đa 3 retry -> 4 lần gọi
for nm in names: assert all(O[nm][t] == 100 for t in range(0, 10)), nm  # bình thường 100 req/s trước lỗi
print('check_data OK: A 2340@44 (23,4x) · B peak 400 / 335@44 · C 328 / D 323 · E peak 112 -> 100 · lỗi giây 10-14')
