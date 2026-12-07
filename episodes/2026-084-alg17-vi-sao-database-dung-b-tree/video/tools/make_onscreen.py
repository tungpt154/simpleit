"""make_onscreen.py — ALG-17: mọi con số/code trên hình lấy từ research/code (chạy lại + assert) → video/onscreen.json
Chạy: python3 video/tools/make_onscreen.py (chỉ thư viện chuẩn). film.js không gõ tay số nào của bài toán."""
import json, os, subprocess, sys
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V); CODE = os.path.join(EP, 'research', 'code')
src = open(os.path.join(CODE, 'btree_levels.py'), encoding='utf-8').read(); ref = open(os.path.join(CODE, 'output.txt'), encoding='utf-8').read()
run = subprocess.run([sys.executable, '-I', os.path.join(CODE, 'btree_levels.py')], capture_output=True, text=True, check=True, cwd=CODE).stdout
assert run == ref, 'output.txt khác kết quả chạy lại btree_levels.py'
L = src.split('\n')
code = L[3:12]            # dòng 4–12 (1-based), nguyên văn như script "Code trên màn hình"
assert code[0] == 'def levels(n, fanout):' and code[8] == '    return (n - 1).bit_length()' and code[6] == '' and max(map(len, code)) <= 34 and all(c.isascii() for c in code)
ns = {}; exec('\n'.join(code), ns); levels, ceil_log2 = ns['levels'], ns['ceil_log2']
rows = [l.split(' | ') for l in ref.strip().split('\n')[:4]]
assert rows[0] == ['N', 'binary(F=2)', 'F=100', 'F=500']
for r in rows[1:]:
    n = int(r[0]); assert [str(ceil_log2(n)), str(levels(n, 100)), str(levels(n, 500))] == r[1:], r
dot = lambda n: f'{n:,}'.replace(',', '.')
assert 100 ** 3 == 10 ** 6 and levels(10 ** 6, 100) == 3 and ceil_log2(10 ** 6) == 20 and 2 ** 20 == 1048576 and 2 ** 19 < 10 ** 6 < 2 ** 20
assert levels(10 ** 9, 500) == 4 and ceil_log2(10 ** 9) == 30
eq1 = f'100^3 = {dot(100 ** 3)}|{levels(10 ** 6, 100)} tầng'            # "→" vẽ bằng nét, không dùng ký tự
eq2 = f'2^20 ≈ {dot(10 ** 6)}|{ceil_log2(10 ** 6)} tầng'
bin_, f100, f500 = ceil_log2(10 ** 6), levels(10 ** 6, 100), levels(10 ** 9, 500)
json.dump({'code': code, 'header': rows[0], 'row6': rows[2], 'row9': rows[3], 'eq1': eq1.split('|'), 'eq2': eq2.split('|'), 'n6': dot(10 ** 6),
           'n': {'bin6': bin_, 'f100_6': f100, 'bin9': ceil_log2(10 ** 9), 'f500_9': f500}, 'py': 'Python 3.9.6'},
          open(os.path.join(V, 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json OK (chạy lại btree_levels.py, assert khớp output.txt):', eq1, '/', eq2, rows[2], rows[3])
