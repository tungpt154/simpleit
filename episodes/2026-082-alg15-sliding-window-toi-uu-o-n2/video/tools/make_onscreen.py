"""make_onscreen.py — ALG-15: mọi con số/code trên hình lấy từ research/code (chạy lại + assert) → video/onscreen.json
Chạy: python3 video/tools/make_onscreen.py (chỉ thư viện chuẩn). film.js không gõ tay số nào của bài toán."""
import json, os, subprocess, sys
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V); CODE = os.path.join(EP, 'research', 'code')
ref = open(os.path.join(CODE, 'output.txt'), encoding='utf-8').read()
run = subprocess.run([sys.executable, '-I', os.path.join(CODE, 'window_demo.py')], capture_output=True, text=True, check=True, cwd=CODE).stdout
assert run == ref, 'output.txt khác kết quả chạy lại window_demo.py'
L = ref.strip().split('\n')
src = open(os.path.join(CODE, 'snippet.py'), encoding='utf-8').read().split('\n')
code = src[6:13]                               # dòng 7–13: def sliding
assert code[0] == 'def sliding(a, k):' and code[4] == '        s += a[i] - a[i - k]' and max(map(len, code)) <= 30 and all(c.isascii() for c in code)
ns = {}; exec('\n'.join(src[:13]), ns); naive, sliding = ns['naive'], ns['sliding']
tiny = [2, 1, 5, 1, 3, 2]; k = 3
sums = [sum(tiny[i:i + k]) for i in range(len(tiny) - k + 1)]
assert sums == [8, 7, 9, 6] and max(sums) == 9 and naive(tiny, k) == sliding(tiny, k) == 9 and sums.index(9) == 2
assert L[0] == 'tiny [2, 1, 5, 1, 3, 2] k=3 -> (9, 8) (9, 8)'
rows = [l.split() for l in L[2:8]]; assert rows[0] == ['n', 'k', 'naive_adds', 'sliding_ops']
data = [list(map(int, r)) for r in rows[1:]]
for n, kk, na, sl in data:
    assert na == (n - kk + 1) * (kk - 1) and sl == (kk - 1) + 2 * (n - kk), (n, kk)
by = {(d[0], d[1]): d for d in data}
dot = lambda n: f'{n:,}'.replace(',', '.')
tbl = [by[(1000, 10)], by[(1000, 500)], by[(100000, 50000)]]
assert [d[2:] for d in tbl] == [[8919, 1989], [249999, 1499], [2499999999, 149999]]
assert 2499999999 < 2.5e9 and 149999 < 150000
# tiny: số phép
n_tiny = (len(tiny) - k + 1) * (k - 1); s_tiny = (k - 1) + 2 * (len(tiny) - k); assert n_tiny == 8 and s_tiny == 8
# cặp phản chứng
def newmax(a, k):  # max của cửa sổ thứ hai
    return max(a[1:1 + k])
A, B = [5, 1, 1, 1], [5, 4, 1, 1]
assert (max(A[:3]), max(B[:3])) == (5, 5) and (A[0], B[0]) == (5, 5) and (A[3], B[3]) == (1, 1) and (newmax(A, 3), newmax(B, 3)) == (1, 4)
assert L[-1] == 'counter-pair k=3: [5,1,1,1] -> new max 1 | [5,4,1,1] -> new max 4 (same old max 5, same out 5, same in 1)'
# 8 + 1 - 2 = 7 (cửa sổ 1 → 2)
assert 8 + 1 - 2 == 7 == sums[1] and tiny[3] == 1 and tiny[0] == 2
cell = lambda a: '[' + ', '.join(map(str, a)) + ']'
json.dump({'code': code, 'tiny': tiny, 'k': k, 'sums': sums, 'sumtxt': [f'{"+".join(map(str, tiny[i:i + k]))} = {sums[i]}' for i in range(4)],
           'tiny_ops': [n_tiny, s_tiny], 'table': [[dot(d[0]), dot(d[1]), dot(d[2]), dot(d[3])] for d in tbl], 'hook': [dot(by[(100000, 50000)][2]), dot(by[(100000, 50000)][3])],
           'A': A, 'B': B, 'A_txt': cell(A), 'B_txt': cell(B), 'newmax': [1, 4], 'py': 'Python 3.9.6', 'eq': '8 + 1 - 2 = 7'},
          open(os.path.join(V, 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json OK', tbl, sums)
