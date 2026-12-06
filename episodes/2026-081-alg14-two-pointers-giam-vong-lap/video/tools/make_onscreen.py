"""make_onscreen.py — ALG-14: mọi số/code trên hình lấy từ research/code (chạy lại + assert) → video/onscreen.json
Chạy: python3 video/tools/make_onscreen.py (chỉ thư viện chuẩn). film.js không gõ tay số nào của bài toán."""
import json, os, subprocess, sys
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V); CODE = os.path.join(EP, 'research', 'code')
ref = open(os.path.join(CODE, 'output.txt'), encoding='utf-8').read()
run = subprocess.run([sys.executable, '-I', os.path.join(CODE, 'two_pointers_demo.py')], capture_output=True, text=True, check=True, cwd=CODE).stdout
assert run == ref, 'output.txt khác kết quả chạy lại two_pointers_demo.py'
snip = open(os.path.join(CODE, 'snippet.py'), encoding='utf-8').read().split('\n')
code = snip[:11]
assert code[0] == 'def two_sum(a, target):' and code[10] == '    return None' and all(c.isascii() for c in code) and max(map(len, code)) == 24
run2 = subprocess.run([sys.executable, '-I', os.path.join(CODE, 'snippet.py')], capture_output=True, text=True, check=True, cwd=CODE).stdout
assert run2 == open(os.path.join(CODE, 'snippet_output.txt')).read() and run2.strip() == '(2, 3)'
ns = {}; exec('\n'.join(code), ns); two_sum = ns['two_sum']

def trace(a, t):
    i, j, st = 0, len(a) - 1, []
    while i < j:
        s = a[i] + a[j]
        act = 'done' if s == t else ('i' if s < t else 'j')
        st.append({'i': i, 'j': j, 'a': a[i], 'b': a[j], 's': s, 'act': act})
        if s == t: return (i, j), st
        if s < t: i += 1
        else: j -= 1
    return None, st
dot = lambda n: f'{n:,}'.replace(',', '.')
A4 = [1, 3, 4, 6, 8, 11, 15]
r4, st4 = trace(A4, 10); assert r4 == (2, 3) == two_sum(A4, 10) and len(st4) == 6 and [x['s'] for x in st4] == [16, 12, 9, 11, 9, 10]
n = 1000; b = list(range(0, 2 * n, 2)); _, st_n = trace(b, 1)
assert len(st_n) == 999 == n - 1 and n * (n - 1) // 2 == 499500 == 500 * 999
brute12 = sum(1 for i in range(len(A4)) for j in range(i + 1, len(A4)) if (i, j) <= (2, 3))
assert brute12 == 12 and 'brute   : (2, 3, 12)' in ref and 'twoptr  : (2, 3, 6)' in ref
A6 = [1, 3, 4, 8, 6]; r6, st6 = trace(A6, 12)
assert r6 is None and two_sum(A6, 12) is None and [x['s'] for x in st6] == [7, 9, 10, 14] and [(x['i'], x['j']) for x in st6] == [(0, 4), (1, 4), (2, 4), (3, 4)]
assert (4, 8) not in [(x['a'], x['b']) for x in st6] and (8, 4) not in [(x['a'], x['b']) for x in st6]
S6 = sorted(A6); r6s, st6s = trace(S6, 12); assert r6s == (2, 4) and S6[2] + S6[4] == 12 and [(x['i'], x['j']) for x in st6s] == [(0, 4), (1, 4), (2, 4)]
assert 'unsorted [1, 3, 4, 8, 6] target 12: brute True twoptr False' in ref
# bước 3 của ví dụ nhịp 4 (i=0, j=4): 1 + 8 = 9 < 10, các số giữa i và j
s3 = st4[2]; mid = A4[s3['i'] + 1:s3['j']]
assert (s3['a'], s3['b'], s3['s']) == (1, 8, 9) and mid == [3, 4, 6] and all(1 + x <= 9 < 10 for x in mid)
assert 499500 == 1000 * 999 // 2
out = {'code': code, 'A4': A4, 'st4': st4, 'brute12': brute12, 'A6': A6, 'st6': st6, 'S6': S6, 'st6s': st6s, 'wall': {'cells': 500, 'pairs': dot(499500), 'steps': dot(999), 'per_cell': 999},
       'mid5': mid, 'py': 'Python 3.9.6'}
json.dump(out, open(os.path.join(V, 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json OK:', [x['s'] for x in st4], 'brute', brute12, '| 499.500 = 500 x 999 | nhịp 6', [x['s'] for x in st6], '->', [x['s'] for x in st6s])
