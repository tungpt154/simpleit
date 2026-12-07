"""Sinh MỌI chuỗi số/ngày/code hiện trên hình (video/onscreen.json), từ research/code/*.py|txt. Có assert; không gõ tay.
Chạy:  python3 research/code/onscreen_lemo.py        (build.sh gọi trước khi dựng; thoát != 0 nếu có chuỗi lệch)
Gồm: (1) ba dòng "trước khi sửa" nhịp 1–2 = demo.py thay 30 -> 14 ở hai dòng đã sửa; (2) ba dòng sau khi sửa (bản A) và bản B;
(3) dải ngữ cảnh/số ngày/hạn đổi trả nhịp 3; (4) khối output bản A/bản B và dòng Lưu ý; (5) final_output; (6) kết quả ruff nhịp 8."""
import ast, json, os, re, sys
from datetime import date, timedelta
D = os.path.dirname(os.path.abspath(__file__)); V = os.path.join(os.path.dirname(os.path.dirname(D)), 'video')
src = open(os.path.join(D, 'demo.py'), encoding='utf-8').read()
out = open(os.path.join(D, 'output.txt'), encoding='utf-8').read().split('\n')
fin = open(os.path.join(D, 'final_output.txt'), encoding='utf-8').read().split('\n')
rf = open(os.path.join(D, 'ruff_output.txt'), encoding='utf-8').read().split('\n')
rs = open(os.path.join(D, 'ruff_sample.py'), encoding='utf-8').read().split('\n')
fr = open(os.path.join(D, 'final_runtime.py'), encoding='utf-8').read().split('\n')
tree = ast.parse(src)
def const(name):
    for n in tree.body:
        if isinstance(n, ast.Assign) and n.targets[0].id == name if isinstance(n, ast.Assign) and isinstance(n.targets[0], ast.Name) else False:
            return ast.literal_eval(n.value) if not isinstance(n.value, ast.Call) else tuple(a.value for a in n.value.args)
    raise KeyError(name)
od = date(*const('ORDER_DATE')); td = date(*const('TODAY'))
days = (td - od).days
assert days == 19, days
def ret(fn):   # dòng return (đã bỏ comment cuối dòng) của hàm fn
    f = next(n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == fn)
    line = src.split('\n')[f.body[-1].lineno - 1]
    return re.sub(r'\s+#.*$', '', line.strip())
A = [ret('can_return_a'), ret('notice_a'), ret('return_deadline_a')]
B = [ret('can_return_b'), ret('notice_b'), ret('return_deadline_b')]
const_line = next(l for l in src.split('\n') if l.startswith('RETURN_WINDOW_DAYS = ')); const_line = re.sub(r'\s+#.*$', '', const_line)
assert const_line == 'RETURN_WINDOW_DAYS = 30'
assert A == ['return (today - order_date).days <= 30', 'return "Bạn được đổi trả trong 30 ngày."', 'return order_date + timedelta(days=14)'], A
assert B == ['return (today - order_date).days <= RETURN_WINDOW_DAYS', 'return f"Bạn được đổi trả trong {RETURN_WINDOW_DAYS} ngày."', 'return order_date + timedelta(days=RETURN_WINDOW_DAYS)'], B
# (1) trước khi sửa: thay 30 -> 14 đúng một lần ở dòng 1 và 2; dòng 3 giữ nguyên (đã là 14)
def to14(s):
    assert s.count('30') == 1, s
    return s.replace('30', '14')
BEFORE = [to14(A[0]), to14(A[1]), A[2]]
assert all(re.search(r'\b14\b', s) for s in BEFORE)
assert BEFORE[0] == 'return (today - order_date).days <= 14' and BEFORE[1] == 'return "Bạn được đổi trả trong 14 ngày."'
# (3) ngày: dải ngữ cảnh + hạn đổi trả (khớp output.txt)
deadline_a = od + timedelta(days=14); deadline_b = od + timedelta(days=30)
assert deadline_a.isoformat() == '2026-12-15' and deadline_b.isoformat() == '2026-12-31'
STRIP = f'mua {od.isoformat()} · hôm nay {td.isoformat()} · {days} ngày'
assert STRIP == 'mua 2026-12-01 · hôm nay 2026-12-20 · 19 ngày'
# (4) khối output
ia = out.index('== Bản A (số trần, sót 1 chỗ) =='); ib = out.index('== Bản B (hằng số) ==')
OA = out[ia:ia + 5]; OB = out[ib:ib + 5]; NOTE = next(l for l in out if l.startswith('Lưu ý:'))
assert OA[3] == f'hạn đổi trả: {deadline_a.isoformat()}' and OA[4].endswith('= True')
assert OB[3] == f'hạn đổi trả: {deadline_b.isoformat()}' and OB[4] == 'mâu thuẫn :  False', OB      # hai dấu cách, đúng file
assert OA[1] == 'can_return: True' and OB[1] == 'can_return: True' and 'trong 30 ngày.' in OA[2] and 'trong 30 ngày.' in OB[2]
assert 'RETURN_WINDOW_DAYS = 3 sai vẫn chạy' in NOTE
# (5) final_runtime
assert fin[0] == 'python 3.9.6' and fin[1] == 'trước: 14' and fin[2] == 'sau  : 30' and fin[3].startswith('không có ngoại lệ'), fin
FIN_CODE = [next(l for l in fr if l.startswith('RETURN_WINDOW_DAYS: Final = ')), next(l for l in fr if l.startswith('RETURN_WINDOW_DAYS = 30'))]
FIN_CODE = [re.sub(r'\s+#.*$', '', l) for l in FIN_CODE]; assert FIN_CODE == ['RETURN_WINDOW_DAYS: Final = 14', 'RETURN_WINDOW_DAYS = 30']
# (6) ruff: hàng nào bị cờ PLR2004 (số dòng trong ruff_sample.py)
flag = {int(m.group(1)) for l in rf for m in [re.match(r'ruff_sample\.py:(\d+):\d+: PLR2004', l)] if m}
def row(n, txt):
    line = rs[n - 1]; assert line.endswith(txt), (line, txt); return {'code': line.split(' = ', 1)[1], 'flag': n in flag}
R = {'le1': row(5, 'd <= 1'), 'le14': row(6, 'd <= 14'), 'td14': row(7, 'order_date + timedelta(days=14)'), 'eq2': row(8, 'd == 2')}
assert (R['le1']['flag'], R['le14']['flag'], R['td14']['flag'], R['eq2']['flag']) == (False, True, False, True), R
assert any(l.startswith('ruff 0.17.6') or ' ruff 0.17.6' in l for l in rf), rf[0]
J = {'before': BEFORE, 'after': A, 'b': B, 'const': const_line, 'strip': STRIP, 'days': days, 'deadline_a': deadline_a.isoformat(), 'deadline_b': deadline_b.isoformat(),
     'out_a': OA, 'out_b': OB, 'note': NOTE, 'fin_out': fin[:4], 'fin_code': FIN_CODE, 'ruff': R, 'ruff_rule': 'PLR2004'}
os.makedirs(V, exist_ok=True)
json.dump(J, open(os.path.join(V, 'onscreen.json'), 'w'), ensure_ascii=False, indent=1)
print(json.dumps(J, ensure_ascii=False, indent=1))
print('ĐẠT: mọi assert khớp demo.py / output.txt / final_output.txt / ruff_output.txt')
