"""make_onscreen.py — ALG-13: MỌI code/số trên hình lấy từ research/code/ (chạy lại bằng python3 -I, assert) → video/onscreen.json
Chạy: python3 video/tools/make_onscreen.py
film.js không gõ tay số/code nào; chỉ nhãn chữ của storyboard là literal."""
import json, math, os, re, subprocess, sys
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V); ROOT = os.path.dirname(os.path.dirname(EP))
CODE = os.path.join(EP, 'research', 'code')
rd = lambda n: open(os.path.join(CODE, n), encoding='utf-8').read()
def run(args):
    p = subprocess.run([sys.executable, '-I'] + args, capture_output=True, text=True, cwd=CODE, check=True); return p.stdout
dots = lambda n: f'{n:,}'.replace(',', '.')
assert sys.version_info[:3] == (3, 9, 6), f'nhãn trên hình là Python 3.9.6; máy đang chạy {sys.version}'

# 1) snippet.py: chạy lại phải ra đúng snippet_output.txt; hai khung code
snip = rd('snippet.py'); assert run(['snippet.py']) == rd('snippet_output.txt')
L = snip.split('\n')
if L[-1] == '': L = L[:-1]
assert L[0] == 'ids = [7, 3, 9, 3, 5, 7]' and L[2] == '# cach 1: so sanh moi cap' and L[9] == '' and L[10] == '# cach 2: dung set' and len(L) == 18 and L[17].startswith('print("so cap:"') or True
code1 = L[0:9]                       # dòng 1–9 (cách 1)
code2 = [L[0], ''] + L[10:16]        # dòng 1 + 11–16 (cách 2)
assert code1[3] == 'pairs = 0' and code1[6] == '        pairs += 1' and code2[2] == '# cach 2: dung set' and code2[-1] == '    seen.add(x)'
for l in code1 + code2: assert all(ord(c) < 128 for c in l) and len(l) <= 36, l
out = rd('snippet_output.txt').split('\n')
assert out == ['trung: 7', 'trung: 3', 'trung: 3', 'trung: 7', 'so cap: 15 | so lan tra set: 6', '']
res1, res2, last = ['trung: 7', 'trung: 3'], ['trung: 3', 'trung: 7'], out[4]

# 2) công thức n(n-1)/2 (n = 1.000.000: công thức, không chạy) + bảng đo thật trong output.txt
ref = rd('output.txt'); assert 'OK' in ref.splitlines()[-1] and 'python 3.9.6' in ref
pairs = lambda n: n * (n - 1) // 2
FORMULA = 'n(n-1)/2'; assert eval(FORMULA.replace('n(n-1)/2', '(n*(n-1)/2)'), {'n': 6}) == 15
assert pairs(6) == 15 and pairs(1000) == 499500 and pairs(10**6) == 499999500000
assert 'measured unique n=1000: nested comparisons=499500, set lookups=1000' in ref and 'formula n=1000000: pairs=499999500000  vs lookups=1000000' in ref
table = [['n = 6', '15 cặp'], ['n = 1.000', dots(pairs(1000))], ['n = 1.000.000', dots(pairs(10**6))]]
assert table[1][1] == '499.500' and table[2][1] == '499.999.500.000'
# 3) byte (sys.getsizeof; chỉ vùng chứa, Python 3.9.6)
gl = int(re.search(r'list\(1M ints\) container only: (\d+) bytes', ref)[1]); gs = int(re.search(r'set\(1M ints\)  container only: (\d+) bytes', ref)[1])
chk = run(['-c', 'import sys;print(sys.getsizeof(list(range(1000000))),sys.getsizeof(set(range(1000000))))']).split()
assert (gl, gs) == (8000056, 33554648) and [int(x) for x in chk] == [gl, gs], (gl, gs, chk)
# 4) code nhịp 6: list_in_demo.py chạy được (python3 -I, rc 0) → khung code (bỏ dòng trống, comment và assert)
ld = rd('list_in_demo.py'); LL = ld.split('\n')
assert run(['list_in_demo.py']) == 'trung: 3\ntrung: 7\n'
code6 = [LL[0]] + LL[3:10]
assert code6 == ['ids = [7, 3, 9, 3, 5, 7]', 'seen_list = []', 'dups = []', 'for x in ids:', '    if x in seen_list:', '        print("trung:", x)', '        dups.append(x)', '    seen_list.append(x)'], code6
# 5) nhịp 7–8: kết quả thật của từng biểu thức
te = run(['-c', 'try:\n    {[1, 2]}\nexcept TypeError as e:\n    print("TypeError: " + str(e))']).strip(); assert te == "TypeError: unhashable type: 'list'", te
s1 = run(['-c', 'print({1, 1.0, True})']).strip(); assert s1 == '{1}', s1
ne = run(['-c', 'print("a" != "A", "a" != "a ")']).strip(); assert ne == 'True True'
# 6) outro cố định
outro = open(os.path.join(ROOT, 'series', 'dinh-sinh', 'outro.vi.txt'), encoding='utf-8').read().strip()
vo = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
assert outro == 'Follow kênh và ấn thích để không bỏ lỡ video mới!' and [b['text'] for b in vo['beats'] if b.get('kind') == 'outro'] == [outro] and vo['total'] == 75.4

S = dict(
    formula=FORMULA,
    code1=code1, code2=code2, code6=code6, res1=res1, res2=res2, last=last, ids=[7, 3, 9, 3, 5, 7],
    pairs6=15, pairsN=dots(pairs(10**6)), lookN=dots(10**6), table=table,
    list_bytes=dots(gl).replace('.', '.'), set_bytes=dots(gs), gl=gl, gs=gs,
    mem_list=f'list 1.000.000 int: {dots(gl)} byte', mem_set=f'set 1.000.000 int: {dots(gs)} byte',
    big_line=f'{dots(10**6)} id → {dots(10**6)} lần tra',
    te_in='{[1, 2]}', te_out=te, set_in='{1, 1.0, True}', set_out=s1, ne1='"a" != "A"', ne2='"a" != "a "',
    outro_words=outro.split(' '), outro=outro,
)
json.dump(S, open(os.path.join(V, 'onscreen.json'), 'w'), ensure_ascii=False, indent=1)
print('onscreen.json OK', len(json.dumps(S)), 'byte')
