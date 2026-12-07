"""make_onscreen.py — ALG-04: MỌI số/code trên hình do code tính hoặc lấy từ research/code, assert với output.txt → video/onscreen.json
Chạy: python3 video/tools/make_onscreen.py   (chỉ thư viện chuẩn; chạy lại onscreen_alg04.py, so với output.txt đã kiểm)
film.js KHÔNG gõ tay số nào; nhãn chữ là literal của storyboard."""
import ast, json, os, re, subprocess, sys
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V)
CODE = os.path.join(EP, 'research', 'code')
src = open(os.path.join(CODE, 'onscreen_alg04.py'), encoding='utf-8').read()
ref = open(os.path.join(CODE, 'output.txt'), encoding='utf-8').read()
run = subprocess.run([sys.executable, os.path.join(CODE, 'onscreen_alg04.py')], capture_output=True, text=True, check=True).stdout
strip = lambda s: [l for l in s.splitlines() if not l.startswith('Python ')]
assert strip(run) == strip(ref), 'output.txt khác kết quả chạy lại onscreen_alg04.py'
assert 'Tat ca assert PASS' in ref
def snip(name):
    return next(n.value.value for n in ast.parse(src).body if isinstance(n, ast.Assign) and n.targets[0].id == name).rstrip('\n').split('\n')
get_code, ins_code = snip('SNIP_GET'), snip('SNIP_INSERT')
assert len(get_code) == 11 and len(ins_code) == 9 and max(map(len, get_code + ins_code)) <= 28
dots = lambda n: f'{n:,}'.replace(',', '.')
num = lambda s: int(s.replace(',', ''))
# [A] lấy phần tử thứ i
A = [(num(a), num(b), int(c), num(d)) for a, b, c, d in re.findall(r'n=\s*([\d,]+) i=\s*([\d,]+): array (\d+) buoc \| linked list ([\d,]+) buoc', ref)]
assert [(n, i) for n, i, _, _ in A] == [(10, 7), (1000, 900), (1000000, 900000)] and all(c == 1 and d == i for _, i, c, d in A)
# [B] chèn vào giữa
B = [(num(a), num(b), num(c)) for a, b, c in re.findall(r'n=\s*([\d,]+): array dich ([\d,]+) \| linked list: tim ([\d,]+) \+ noi 2 phep gan', ref)]
assert [(n, s, h) for n, s, h in B] == [(10, 5, 4), (1000, 500, 499), (1000000, 500000, 499999)] and all(s == n // 2 and h == n // 2 - 1 for n, s, h in B)
# [C] chèn sau nút đã có
C = re.findall(r'n=\s*([\d,]+): (\d+) phep gan \(khong phu thuoc n\)', ref); assert [(num(a), int(b)) for a, b in C] == [(10, 2), (1000, 2), (1000000, 2)]
# [D] xoá đầu
D = [(num(a), num(b)) for a, b in re.findall(r'n=\s*([\d,]+): array dich ([\d,]+) \| linked list 1$', ref, re.M)]
assert D == [(10, 9), (1000, 999), (1000000, 999999)]
# [E] append
m = re.search(r'chuoi cap phat dau: \[([\d, ]+)\]; (\d+) lan cap phat lai cho 1\.000\.000 append', ref)
seq = [int(x) for x in m.group(1).split(',')]; resizes = int(m.group(2)); assert seq[:7] == [4, 8, 16, 24, 32, 40, 52] and resizes == 86
# outro
ROOT = os.path.dirname(os.path.dirname(EP))
outro = open(os.path.join(ROOT, 'series', 'dinh-sinh', 'outro.vi.txt'), encoding='utf-8').read().strip()
vo = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8'))
assert outro == 'Follow kênh và ấn thích để không bỏ lỡ video mới!' and [b['text'] for b in vo['beats'] if b.get('kind') == 'outro'] == [outro] and vo['total'] == 72.98
N, I = A[2][0], A[2][1]; K = B[2][1]
S = dict(
    get_code=get_code, ins_code=ins_code, outro=outro, outro_words=outro.split(' '),
    N=dots(N), I=dots(I), K=dots(K),
    hook_array='1 bước', hook_ll=dots(A[2][3]) + ' bước',
    label_n=f'n = {dots(N)} · lấy phần tử thứ i = {dots(I)}',
    get_rows=[[f'n = {dots(n)}, i = {dots(i)}', str(c), dots(d)] for n, i, c, d in A],
    ins_big=f'n = {dots(N)}, k = {dots(K)} → dịch {dots(K)} phần tử',
    ins_arr_shift=dots(B[2][1]),
    assign_line=f'2 phép gán với n = 10, 1.000, 1.000.000',
    mid_head=f'n = {dots(N)}, k = {dots(K)}',
    mid_arr=f'Array: dịch {dots(B[2][1])}', mid_ll=f'Linked list: tìm {dots(B[2][2])} + nối 2 phép gán',
    mid_small=f'n = 10 ({B[0][1]} · {B[0][2]} + 2), n = 1.000 ({B[1][1]} · {B[1][2]} + 2)',
    steps_big=f'{dots(B[2][1])} và {dots(B[2][2])} là số bước, không phải giây',
    del_head=f'n = {dots(N)}', del_arr=f'array: dịch {dots(D[2][1])}', del_ll='linked list: 1 bước',
    alloc_chain=', '.join(map(str, seq[:7])) + ' ...', alloc_list=[str(x) for x in seq[:7]],
    alloc_note=f'{dots(N)} lần append: ~{resizes} lần cấp phát lại (mô phỏng công thức CPython)',
    take_small=f'số bước ở n = {dots(N)}: lấy thứ i 1 vs {dots(I)}',
    # số của thanh tỉ lệ (B7): chỉ dùng cho độ dài hình, không hiện
    bar_shift=B[2][1], bar_hops=B[2][2],
)
json.dump(S, open(os.path.join(V, 'onscreen.json'), 'w'), ensure_ascii=False, indent=1)
print('onscreen.json OK; mọi giá trị đã assert với output.txt')
