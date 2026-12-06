"""make_onscreen.py — ALG-10: MỌI chuỗi số/code trên hình lấy từ research/code (chạy lại + assert) → video/onscreen.json
Chạy: python3 video/tools/make_onscreen.py  (chỉ thư viện chuẩn). film.js không gõ tay số nào ngoài nhãn chữ của storyboard."""
import json, os, re, subprocess, sys
from decimal import Decimal, ROUND_HALF_UP, ROUND_DOWN, ROUND_UP, ROUND_HALF_EVEN
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V); CODE = os.path.join(EP, 'research', 'code')
rd = lambda n: open(os.path.join(CODE, n), encoding='utf-8').read()
ref, snip, snipout = rd('output.txt'), rd('snippet.py'), rd('snippet_output.txt')
run = lambda f: subprocess.run([sys.executable, '-I', os.path.join(CODE, f)], capture_output=True, text=True, check=True, cwd=CODE).stdout
strip = lambda s: [l for l in s.splitlines() if not l.startswith('Python ')]
assert strip(run('money_demo.py')) == strip(ref), 'output.txt khác kết quả chạy lại money_demo.py'
assert run('snippet.py') == snipout, 'snippet_output.txt khác kết quả chạy lại snippet.py'
assert 'ALL ASSERTS PASSED' in ref
L = snip.split('\n'); so = snipout.split('\n')
assert L[2] == 'print(0.1 + 0.1 + 0.1)' and L[3] == 'print(0.1 + 0.1 + 0.1 == 0.3)' and L[5] == 'd = Decimal("0.1")' and L[6] == 'print(d + d + d == Decimal("0.3"))'
assert L[7] == 'print(Decimal(0.1))' and L[9] == 'cents = 10 + 10 + 10' and L[10] == 'print(cents == 30)'
assert so[0] == '0.30000000000000004' and so[1] == 'False' and so[2] == 'True' and so[4] == 'True'
assert max(len(l) for l in L) == 34 and all(l.isascii() for l in L)
longd = so[3]; assert longd == str(__import__('decimal').Decimal(0.1)) and len(longd) == 57
g = lambda p: re.search(p, ref).group(1)
f6 = g(r'B2 float 1e6 x 0\.10 = (\S+) '); assert f6 == '100000.00000133288'
cents = int(g(r'B2 int cents\s+= (\d+) ->')); assert cents == 10000000; cents_s = '%d.%02d' % divmod(cents, 100); assert cents_s == '100000.00'
basket = g(r'B float  = (\S+)'); assert basket == '25.64' and g(r'B decimal= (\S+)') == '25.64'
third = g(r'G Decimal\(1\)/Decimal\(3\) = (\S+)'); assert third == '0.' + '3' * 28 and len(third) == 30
modes = {m: g(r'E ROUND_%s (\S+)' % m) for m in ('HALF_EVEN', 'HALF_UP', 'DOWN', 'UP')}
d = Decimal('7.325'); q = Decimal('0.01')
for m, fn in (('HALF_EVEN', ROUND_HALF_EVEN), ('HALF_UP', ROUND_HALF_UP), ('DOWN', ROUND_DOWN), ('UP', ROUND_UP)): assert str(d.quantize(q, rounding=fn)) == modes[m], m
line, total = g(r'E2 round per line = (\S+)'), g(r'E2 round per line = \S+ \| round on total = (\S+)'); assert (line, total) == ('0.09', '0.08')
sp = json.loads(g(r'F split 10000 cents in 3 = (\[[^\]]*\])')); assert sp == [3334, 3333, 3333] and sum(sp) == 10000
iso = {}
for cur in ('USD', 'EUR', 'VND', 'JPY', 'KWD'):
    x = g(r'J %s 10\*\*-minor = (\S+)' % cur); iso[cur] = {'0.01': 2, '1': 0, '0.001': 3}[x]
assert iso == {'USD': 2, 'EUR': 2, 'VND': 0, 'JPY': 0, 'KWD': 3}
assert 'Python 3.9.6' in ref
outro = open(os.path.join(os.path.dirname(os.path.dirname(EP)), 'series', 'dinh-sinh', 'outro.vi.txt'), encoding='utf-8').read().strip()
assert outro == 'Follow kênh và ấn thích để không bỏ lỡ video mới!'
digs = [longd[i:i + 19] for i in range(0, 57, 19)]; assert ''.join(digs) == longd
json.dump({'code': {'p1': L[2], 'p2': L[3], 'd': L[5], 'p3': L[6], 'c1': L[9], 'c2': L[10]}, 'out': {'sum': so[0], 'false': so[1], 'true': so[2], 'true2': so[4]},
           'f6': f6, 'cents': str(cents), 'cents_s': cents_s, 'basket': basket, 'third': third, 'long': longd, 'long_lines': digs, 'modes': modes, 'e2': [line, total],
           'split': sp, 'iso': iso, 'outro': outro, 'py': 'Python 3.9.6'}, open(os.path.join(V, 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json OK (chạy lại money_demo.py + snippet.py, assert khớp output.txt)')
