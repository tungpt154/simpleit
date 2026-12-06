"""make_onscreen.py — ALG-09: MỌI số/code trên hình do code tính + assert với research/code/output.txt → video/onscreen.json
Chạy: python3 video/tools/make_onscreen.py (chỉ thư viện chuẩn). Chạy lại research/code/onscreen_alg09.py và so với output.txt đã kiểm.
film.js KHÔNG gõ tay số nào ngoài các nhãn chữ trong storyboard; mọi số khác lấy từ file này. Code `insertion` KHÔNG đổi (dòng dài nhất 39 ký tự, assert)."""
import ast, json, math, os, re, subprocess, sys
from decimal import Decimal, ROUND_HALF_UP
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V)
CODE = os.path.join(EP, 'research', 'code')
src = open(os.path.join(CODE, 'onscreen_alg09.py'), encoding='utf-8').read()
ref = open(os.path.join(CODE, 'output.txt'), encoding='utf-8').read()
run = subprocess.run([sys.executable, '-I', os.path.join(CODE, 'onscreen_alg09.py')], capture_output=True, text=True, check=True).stdout
strip = lambda s: [l for l in s.splitlines() if not l.startswith('Python ')]
assert strip(run) == strip(ref), 'output.txt khác kết quả chạy lại onscreen_alg09.py'
assert 'ALL ASSERTS PASSED' in ref
snippet = next(n.value.value for n in ast.parse(src).body if isinstance(n, ast.Assign) and n.targets[0].id == 'SNIPPET')
code = snippet.rstrip('\n').split('\n')
assert len(code) == 11 and max(len(l) for l in code) == 39 and code[0] == 'def insertion(a):' and code[6].strip() == 'if a[j-1] <= a[j]:' and code[7].strip() == 'break'
dots = lambda n: f'{int(n):,}'.replace(',', '.')
def row(kind, n):
    m = re.search(rf'^{kind}\s+{n}\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s*$', ref, re.M); assert m, (kind, n)
    return dict(ins=int(m[1]), merge=int(m[2]), binins=int(m[3]), py=int(m[4]))
srt, rnd = row('sorted', 1000), row('random', 1000)
assert srt['ins'] == 999 and srt['merge'] == 4932 and srt['py'] == 999 and rnd['ins'] == 250099 and rnd['merge'] == 8705
m = re.search(r'^E\. n=1000, dung 1 cap ke nhau bi doi cho \(1 inversion\): insertion (\d+), merge (\d+),', ref, re.M); hook = dict(ins=int(m[1]), merge=int(m[2]))
assert hook == dict(ins=1000, merge=4933)
def avg(n):
    m = re.search(rf'^\s*n=\s*{n}\s+insertion\s+([\d.]+)\s+merge\s+([\d.]+)\s+(.*)$', ref, re.M); assert m and 'merge it hon' in m[3]
    r2 = lambda s: str(Decimal(s).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP)).replace('.', ',')
    return dict(ins=r2(m[1]), merge=r2(m[2]), insv=float(m[1]), mergev=float(m[2]))
d8, d16 = avg(8), avg(16)
assert (d8['ins'], d8['merge'], d16['ins'], d16['merge']) == ('18,98', '15,72', '71,65', '45,72')
n = 1000; half = round(0.5 * n * math.log2(n)); assert half == 4983 and 4932 < half
n2_4 = n * n // 4; assert n2_4 == 250000
ROOT = os.path.dirname(os.path.dirname(EP))
outro = open(os.path.join(ROOT, 'series', 'dinh-sinh', 'outro.vi.txt'), encoding='utf-8').read().strip()
vo = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
assert outro == 'Follow kênh và ấn thích để không bỏ lỡ video mới!' and [b['text'] for b in vo['beats'] if b.get('kind') == 'outro'] == [outro] and vo['total'] == 79.33
S = dict(code=code, n=dots(n), hook_ins=dots(hook['ins']), hook_merge=dots(hook['merge']), hook_ins_v=hook['ins'], hook_merge_v=hook['merge'],
         srt_ins=dots(srt['ins']), srt_merge=dots(srt['merge']), srt_merge_v=srt['merge'], srt_py=dots(srt['py']),
         rnd_ins=dots(rnd['ins']), rnd_merge=dots(rnd['merge']), rnd_ins_v=rnd['ins'], rnd_merge_v=rnd['merge'], n2_4=dots(n2_4), half=dots(half),
         d8=d8, d16=d16, outro=outro)
json.dump(S, open(os.path.join(V, 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json OK:', {k: v for k, v in S.items() if k not in ('code',)})
