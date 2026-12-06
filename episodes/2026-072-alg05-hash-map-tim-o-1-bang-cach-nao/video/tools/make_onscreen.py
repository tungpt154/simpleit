"""make_onscreen.py — ALG-05: mọi số/chuỗi số trên hình do code tính + assert với research/code/output.txt → video/onscreen.json
Chạy: python3 video/tools/make_onscreen.py  (chỉ thư viện chuẩn). film.js không gõ tay số nào ngoài nhãn của storyboard."""
import ast, json, os, re, subprocess, sys
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V); ROOT = os.path.dirname(os.path.dirname(EP))
CODE = os.path.join(EP, 'research', 'code')
src = open(os.path.join(CODE, 'onscreen_alg05.py'), encoding='utf-8').read()
ref = open(os.path.join(CODE, 'output.txt'), encoding='utf-8').read()
run = subprocess.run([sys.executable, os.path.join(CODE, 'onscreen_alg05.py')], capture_output=True, text=True, check=True).stdout
strip = lambda s: [l for l in s.splitlines() if not l.startswith('Moi truong')]
assert strip(run) == strip(ref), 'output.txt khác kết quả chạy lại onscreen_alg05.py'
assert 'OK: tat ca assert deu qua' in ref
vn = lambda x, nd: (f'{x:.{nd}f}').replace('.', ',')
dots = lambda n: f'{n:,}'.replace(',', '.')
snippet = next(n.value.value for n in ast.parse(src).body if isinstance(n, ast.Assign) and n.targets[0].id == 'SNIPPET')
code = snippet.split('\n')
if code[-1] == '': code = code[:-1]
assert len(code) == 14 and max(len(l) for l in code) == 26
# [B] 6 khóa
keys = []
for m in re.finditer(r'^  (\w+)\s+sum=(\d+)\s+bucket=(\d+)$', ref, re.M):
    k, s, b = m[1], int(m[2]), int(m[3]); assert sum(map(ord, k)) == s and s % 8 == b; keys.append(dict(k=k, sum=s, b=b))
assert [k['k'] for k in keys] == ['cat', 'dog', 'ant', 'bee', 'fox', 'owl'] and [k['b'] for k in keys] == [0, 2, 3, 4, 5, 2]
cmp_ = {m[1]: int(m[2]) for m in re.finditer(r"get\('(\w+)'\): (\d) so sanh", ref)}
assert cmp_ == dict(cat=1, dog=1, ant=1, bee=1, fox=1, owl=2)
tot = int(re.search(r'tong (\d+), trung binh ([\d.]+)', ref)[1]); avg = float(re.search(r'tong (\d+), trung binh ([\d.]+)', ref)[2])
assert tot == 7 == sum(cmp_.values()) and abs(avg - 7 / 6) < 0.005
# [C] bảng
rows = []
for m in re.finditer(r'M=(\d+)\s+load factor n/M=[\d.]+\s+TB so sanh=([\d.]+)\s+toi da=(\d+)\s+chuoi dai nhat=(\d+)', ref):
    rows.append(dict(m=dots(int(m[1])), avg=vn(float(m[2]), 2), mx=str(int(m[3])))); assert m[3] == m[4]
assert [r['m'] for r in rows] == ['8', '64', '512', '1.024', '4.096'] and [r['avg'] for r in rows] == ['63,00', '15,13', '2,60', '2,18', '1,07'] and [r['mx'] for r in rows] == ['127', '40', '7', '6', '2']
bad = re.search(r'h\(k\)=0 \(M=1024\): TB so sanh=([\d.]+) toi da=(\d+) chuoi dai nhat=(\d+)', ref); assert (bad[1], bad[2], bad[3]) == ('500.5', '1000', '1000')
lst = re.search(r'list 1000 phan tu: trung binh ([\d.]+), toi da (\d+)', ref); assert (lst[1], lst[2]) == ('500.5', '1000')
# [D]
assert re.search(r"khoa list\s+-> TypeError: unhashable type: 'list'", ref)
err = "TypeError: unhashable type: 'list'"
ns = {}
try: {[1, 2]: 'x'}
except TypeError as e: assert f'TypeError: {e}' == err
# outro
outro = open(os.path.join(ROOT, 'series', 'dinh-sinh', 'outro.vi.txt'), encoding='utf-8').read().strip()
vo = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
assert outro == 'Follow kênh và ấn thích để không bỏ lỡ video mới!' and [b['text'] for b in vo['beats'] if b.get('kind') == 'outro'] == [outro] and vo['total'] == 72.52
S = dict(code=code, keys=keys, cmp=cmp_, tot=tot, avg117=vn(avg, 2), table=rows,
         hook_seq=vn(500.5, 1), hook_tab=vn(float(re.search(r'M=4096.*?TB so sanh=([\d.]+)', ref)[1]), 2),
         bad_avg=vn(500.5, 1), bad_max=dots(1000), err=err, outro_words=outro.split(' '), N=dots(1000))
assert S['hook_seq'] == '500,5' and S['hook_tab'] == '1,07' and S['avg117'] == '1,17'
json.dump(S, open(os.path.join(V, 'onscreen.json'), 'w'), ensure_ascii=False, indent=1)
print('onscreen.json OK')
