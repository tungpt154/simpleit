"""make_onscreen.py — ALG-06: MỌI chuỗi số/code trên hình do code tính, rồi assert với research/code/*output.txt → video/onscreen.json
Chạy: python3 video/tools/make_onscreen.py   (chỉ thư viện chuẩn; chạy lại onscreen_alg06.py và check_b_reset.py, so với output đã kiểm).
film.js KHÔNG gõ tay số nào ngoài nhãn của storyboard; mọi số khác lấy từ file này."""
import ast, json, os, re, subprocess, sys
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V)
CODE = os.path.join(EP, 'research', 'code')
rd = lambda f: open(os.path.join(CODE, f), encoding='utf-8').read()
strip = lambda s: [l for l in s.splitlines() if not l.startswith('Python ')]
for prog, ref in (('onscreen_alg06.py', 'output.txt'), ('check_b_reset.py', 'check_b_reset_output.txt')):
    run = subprocess.run([sys.executable, os.path.join(CODE, prog)], capture_output=True, text=True, check=True).stdout
    assert strip(run) == strip(rd(ref)), f'{ref} khác kết quả chạy lại {prog}'
    assert 'ALL ASSERTS PASSED' in rd(ref)
S1, S2 = rd('onscreen_alg06.py'), rd('check_b_reset.py')
def const(src, name): return next(n.value.value for n in ast.parse(src).body if isinstance(n, ast.Assign) and n.targets[0].id == name)
A_SRC, B_SRC, R_SRC = const(S1, 'A_SRC'), const(S1, 'B_SRC'), const(S2, 'B_RESET_SRC')
assert B_SRC == const(S2, 'B_SRC')
code = {k: s.rstrip('\n').split('\n') for k, s in (('A', A_SRC), ('B', B_SRC), ('R', R_SRC))}
assert [len(code[k]) for k in 'ABR'] == [6, 8, 8]
for k in 'ABR': assert all(len(l) <= 27 and all(32 <= ord(c) < 127 for c in l) for l in code[k]), k
dots = lambda n: f'{n:,}'.replace(',', '.')
# ô (i, j) mà thân vòng trong chạy, n = 10, mô phỏng đúng các dòng code hiện trên hình (đếm = hàm đã exec)
ns = {}; [exec(s, ns) for s in (A_SRC, B_SRC, R_SRC)]
N = 10
def cells_A(n): return [(i, j) for i in range(n) for j in range(n)]
def cells_B(n):
    out, j = [], 0
    for i in range(n):
        while j < n and j <= i: out.append((i, j)); j += 1
    return out
def cells_R(n):
    out = []
    for i in range(n):
        j = 0
        while j < n and j <= i: out.append((i, j)); j += 1
    return out
def cells_T(n): return [(i, j) for i in range(n) for j in range(i)]
def cells_C(n): return [(i, j) for i in range(n) for j in range(3)]
cells = {'A': cells_A(N), 'B': cells_B(N), 'R': cells_R(N), 'T': cells_T(N), 'C': cells_C(N)}
fn = {'A': ns['a'], 'B': ns['b'], 'R': ns['b_reset']}
for k in 'ABR': assert len(cells[k]) == fn[k](N), k
assert len(cells['T']) == N * (N - 1) // 2 == 45 and len(cells['C']) == 30
SZ = [10, 100, 1000]
tab = {'A': [dots(ns['a'](n)) for n in SZ], 'B': [dots(ns['b'](n)) for n in SZ], 'R': [dots(ns['b_reset'](n)) for n in SZ],
       'T': [dots(n * (n - 1) // 2) for n in SZ], 'C': [dots(3 * n) for n in SZ]}
ref1, ref2 = rd('output.txt'), rd('check_b_reset_output.txt')
assert tab['A'] == ['100', '10.000', '1.000.000'] and tab['B'] == ['10', '100', '1.000'] and tab['R'] == ['55', '5.050', '500.500']
assert tab['T'] == ['45', '4.950', '499.500'] and tab['C'] == ['30', '300', '3.000']
for k in ('A', 'B'):   # đối chiếu output.txt đã kiểm
    for n, v in zip(SZ, tab[k]): assert re.search(rf'^\s*{n}\s+' + (r'(\d+)\s+(\d+)\s*$'), ref1, re.M)
assert re.search(r'1000\s+1000000\s+1000', ref1) and re.search(r'n= 1000  B=  1000  b_reset=  500500', ref2)
assert 'a(200)/a(100) = 4 ; b(200)/b(100) = 2' in ref1
assert 'ti le 2.200' in ref2 and 'ti le 2.286' in ref2
for n, c in zip(SZ, tab['T']): assert dots(n * (n - 1) // 2) == c
json.dump({'code': code, 'cells': {k: [list(c) for c in v] for k, v in cells.items()}, 'tab': tab, 'n': N, 'hookA': tab['A'][2], 'hookB': tab['B'][2],
           'x4': '×4', 'x2': '×2', 'nlogn': '2,2'}, open(os.path.join(V, 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json:', {k: len(v) for k, v in cells.items()}, tab)
