"""make_onscreen.py — ALG-03: MỌI chuỗi số/chữ-số trên hình do code tính, rồi assert với research/code/output.txt → video/onscreen.json
Chạy: python3 video/tools/make_onscreen.py     (chỉ dùng thư viện chuẩn; chạy lại research/code/onscreen_alg03.py và so với output.txt đã kiểm)
film.js KHÔNG gõ tay số nào ngoài mục "lit" của storyboard (nhãn); mọi số khác lấy từ file này."""
import ast, json, math, os, re, subprocess, sys
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V)
CODE = os.path.join(EP, 'research', 'code')
src = open(os.path.join(CODE, 'onscreen_alg03.py'), encoding='utf-8').read()
ref = open(os.path.join(CODE, 'output.txt'), encoding='utf-8').read()
# 1) chạy lại chương trình nguồn → phải ra đúng output.txt (trừ dòng phiên bản python)
run = subprocess.run([sys.executable, os.path.join(CODE, 'onscreen_alg03.py')], capture_output=True, text=True, check=True).stdout
strip = lambda s: [l for l in s.splitlines() if not l.startswith('python ')]
assert strip(run) == strip(ref), 'output.txt khác kết quả chạy lại onscreen_alg03.py'
assert 'ALL ASSERTS PASSED' in ref
# 2) code hiện trên màn hình = SNIPPET của onscreen_alg03.py (lấy bằng ast, không gõ lại)
snippet = next(n.value.value for n in ast.parse(src).body if isinstance(n, ast.Assign) and n.targets[0].id == 'SNIPPET')
code = snippet.split('\n'); assert len(code) == 11 and all(len(l) <= 27 for l in code)
dots = lambda n: f'{n:,}'.replace(',', '.')
# 3) mảng 16 số và 4 bước (mục [A])
m = re.search(r'\[A\] n = 16, mang: ([\d ]+)', ref); a16 = [int(x) for x in m.group(1).split()]
assert len(a16) == 16 and a16 == sorted(a16)
x = int(re.search(r'tim x = (\d+)', ref).group(1)); assert x == 38 and x in a16
steps = []
for mm in re.finditer(r'buoc (\d): low=\s*(\d+) high=\s*(\d+) mid=\s*(\d+) a\[mid\]=\s*(\d+) ([<>=]) (\d+)\s+-> (.+)', ref):
    k, low, high, mid, v, rel, xx, act = int(mm[1]), int(mm[2]), int(mm[3]), int(mm[4]), int(mm[5]), mm[6], int(mm[7]), mm[8].strip()
    assert xx == x and a16[mid] == v and mid == (low + high) // 2 and k == len(steps) + 1
    steps.append(dict(k=k, low=low, high=high, mid=mid, v=v, rel=rel, act=act))
assert len(steps) == 4 and [s['mid'] for s in steps] == [7, 11, 13, 12] and steps[-1]['act'] == 'tim thay'
for s in steps:
    s['bar'] = f"low={s['low']} high={s['high']} mid={s['mid']}" if s['k'] == 1 else f"low={s['low']} high={s['high']} mid={s['mid']} · {s['v']} {s['rel']} {x}" + (' → thấy' if s['act'] == 'tim thay' else '')
steps[0]['result'] = f"a[mid]={steps[0]['v']} {steps[0]['rel']} {x} → low = mid + 1"; assert steps[0]['act'] == 'low = mid + 1'
sizes = [int(v) for v in re.search(r'truoc moi buoc: \[([\d, ]+)\]', ref).group(1).split(',')]; assert sizes == [16, 8, 4, 1]
m = re.search(r'tim tuan tu cung x = 38: (\d+) lan so sanh \(chi so (\d+)\)', ref); seq13, idx38 = int(m.group(1)), int(m.group(2)); assert (seq13, idx38) == (13, 12) == (13, a16.index(x))
bin4 = len(steps); assert bin4 == 4
# 4) n = 1.000.000 (mục [B]) và bảng (mục [C])
N = int(re.search(r'\[B\] n = ([\d.]+)', ref).group(1).replace('.', '')); assert N == 10**6
seqN = int(re.search(r'tim tuan tu - xau nhat: ([\d.]+) lan', ref).group(1).replace('.', '')); binN = int(re.search(r'chia doi - xau nhat \(quet moi x\): (\d+) lan', ref).group(1))
assert seqN == N and binN == 20 == math.floor(math.log2(N)) + 1 and 2**19 < N < 2**20
table = []
for mm in re.finditer(r'^  ([\d.]+) (\d+) (\d+)$', ref, re.M):
    n = int(mm[2]); assert mm[1].replace('.', '') == str(n); table.append(dict(n=dots(n), seq=dots(n), bin=str(int(mm[3])), formula_only=(n == 10**9)))
assert [t['n'] for t in table] == ['16', '1.000', '1.000.000', '1.000.000.000'] and [t['bin'] for t in table] == ['5', '10', '20', '30'] and [t['formula_only'] for t in table] == [0, 0, 0, 1]
for t in table: assert int(t['bin']) == math.floor(math.log2(int(t['n'].replace('.', '')))) + 1
bound = f"2^19 = {dots(2**19)} < {dots(N)} < 2^20 = {dots(2**20)}"; assert (2**19, 2**20) == (524288, 1048576)
# 5) bisect (mục [D]) và mảng chưa sắp xếp (mục [E])
bl = int(re.search(r'bisect_left\(a16, 38\) = (\d+)', ref).group(1)); assert bl == idx38 == 12
m = re.search(r'\[E\] mang khong sap xep \[([\d, ]+)\] -> find bo sot: \[([\d, ]+)\]', ref); bad = [int(v) for v in m.group(1).split(',')]; miss = [int(v) for v in m.group(2).split(',')]
assert bad == [8, 2, 14, 5, 11, 17, 20, 23] and miss == [8, 14]
# 5b) câu outro cố định: phải khớp series/dinh-sinh/outro.vi.txt và beat outro của vo.json
ROOT = os.path.dirname(os.path.dirname(EP))
outro = open(os.path.join(ROOT, 'series', 'dinh-sinh', 'outro.vi.txt'), encoding='utf-8').read().strip()
vo = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
assert outro == 'Follow kênh và ấn thích để không bỏ lỡ video mới!' and [b['text'] for b in vo['beats'] if b.get('kind') == 'outro'] == [outro] and vo['total'] == 71.16
# 6) xuất
S = dict(
    code=code, a16=[str(v) for v in a16], x=str(x), steps=steps, chain='Khoảng cần xét trước mỗi bước: ' + ' → '.join(map(str, sizes)),
    seq13=seq13, bin4=bin4, chip_bin=f'chia đôi: {bin4} lần', chip_seq=f'tuần tự: {seq13} lần',
    N=dots(N), binN=str(binN), table=table, bound=bound,
    note_worst=f'{binN} là trường hợp xấu nhất; tìm {x} chỉ cần {bin4}',
    idx38=str(bl), bisect_call=f'bisect_left(a, {x})', unsorted='[' + ', '.join(map(str, bad)) + ']', unsorted_list=[str(v) for v in bad], miss=[str(v) for v in miss],
    miss_txt='find bỏ sót: ' + ' và '.join(map(str, miss)), cnt20=binN,
    outro_words=outro.split(' '), hook_seq=dots(N), hook_bin=str(binN),
    take3=f'tối đa {binN} lần với {dots(N)} phần tử',
    label_n=f'n = {dots(N)} phần tử đã sắp xếp · số lần so sánh do code đếm',
    find_target=f'tìm x = {x}', cond_seq=f'1. đã sắp xếp',
)
json.dump(S, open(os.path.join(V, 'onscreen.json'), 'w'), ensure_ascii=False, indent=1)
print('onscreen.json:', len(json.dumps(S)), 'byte; mọi giá trị đã assert với output.txt')
