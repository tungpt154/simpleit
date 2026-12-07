"""make_onscreen.py — ALG-18: mọi số/code/vị trí ô trên hình lấy từ research/code (chạy lại + assert) → video/onscreen.json
Chạy: python3 video/tools/make_onscreen.py (chỉ thư viện chuẩn; nhập bloom_demo bằng sys.path, không sửa file). film.js không gõ tay số nào của bài toán."""
import json, os, subprocess, sys, math
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V); CODE = os.path.join(EP, 'research', 'code')
src = open(os.path.join(CODE, 'bloom_demo.py'), encoding='utf-8').read(); ref = open(os.path.join(CODE, 'output.txt'), encoding='utf-8').read()
run = subprocess.run([sys.executable, '-I', os.path.join(CODE, 'bloom_demo.py')], capture_output=True, text=True, check=True, cwd=CODE).stdout
assert run == ref, 'output.txt khác kết quả chạy lại bloom_demo.py'
sys.path.insert(0, CODE); import bloom_demo as B
L = src.split('\n')
code = L[16:22]                       # dòng 17–22 (1-based): add + might_contain, nguyên văn
assert code == ['    def add(self, item):', '        for p in self._idx(item):', '            self.bits[p] = 1', '', '    def might_contain(self, item):', '        return all(self.bits[p] for p in self._idx(item))'], code
assert max(map(len, code)) == 57 and all(c.isascii() for c in code)
# dòng 22 xuống dòng trong ngoặc (hợp lệ Python, không đổi chữ nào): ghép lại bằng một dấu cách = nguyên văn
long = code[5]; cut = long.index(' for p in')
wrapped = [long[:cut], '        ' + long[cut + 1:]]   # dòng nối tiếp thụt 8 cột (hợp lệ trong ngoặc)
assert wrapped[0].rstrip() + ' ' + wrapped[1].strip() == long and max(map(len, wrapped)) == 33, wrapped
t = B.Bloom(16, 3); items = ['an', 'binh', 'chi']
for w in items: t.add(w)
bits = ''.join(map(str, t.bits)); assert bits == '0111001011100010' and bits == ref.split('\n')[0].split('= ')[1]
idx = {w: list(t._idx(w)) for w in items + ['dung']}
assert t.might_contain('an') and not t.might_contain('dung') and any(t.bits[p] == 0 for p in idx['dung'])
assert all(bits[p] == '1' for w in items for p in idx[w]) and len(set(sum((idx[w] for w in items), []))) == 8 and bits.count('1') == 8
assert idx['an'][1] == idx['binh'][1] == 2          # ô 2 do an và binh dùng chung
stranger = None
for i in range(2000):
    s = 'guest%d' % i; ix = list(t._idx(s))
    if t.might_contain(s) and len(set(ix)) == 3: stranger = (s, ix); break
assert stranger and all(bits[p] == '1' for p in stranger[1])
# xoá "ngây thơ" trong mảng nhỏ: tắt 3 bit của an thì binh (dùng chung ô 2) bị báo "chắc chắn không có"
u = B.Bloom(16, 3)
for w in items: u.add(w)
for p in u._idx('an'): u.bits[p] = 0
assert not u.might_contain('binh') and u.might_contain('chi') and not u.might_contain('an')
# bảng số đo (tính lại bằng code)
rows_ref = [l.split() for l in ref.strip().split('\n')[5:9]]
assert [r[0] for r in rows_ref] == ['4', '8', '10', '16']
n, trials = 1000, 100000; rows = []
for bpi in (4, 8, 10, 16):
    m = bpi * n; k = max(1, round(math.log(2) * m / n)); fn, fp, ones = B.measure(n, m, k, trials); th = (1 - math.exp(-k * n / m)) ** k
    r = [r for r in rows_ref if r[0] == str(bpi)][0]; assert (int(r[2]), '%.4f' % th, '%.4f' % fp, int(r[-1])) == (k, r[3], r[4], 0) and fn == 0
    rows.append({'bpi': bpi, 'k': k, 'fp': fp, 'th': th, 'fp_count': round(fp * trials)})
P = lambda x, d: ('%.' + str(d) + 'f%%') % (x * 100)
txt = [  # (dòng 1, dòng 2, dòng 3|None) — định dạng: 2 chữ số thập phân cho 3 hàng đầu, 3 chữ số cho hàng 16 bit (đếm thật 45/100000)
 ('4 bit/phần tử · k=3', 'đo ' + P(rows[0]['fp'], 2) + ' · công thức ' + P(rows[0]['th'], 2), None),
 ('8 bit · k=6', 'đo ' + P(rows[1]['fp'], 2) + ' · công thức ' + P(rows[1]['th'], 2), None),
 ('10 bit · k=7', 'đo ' + P(rows[2]['fp'], 2) + ' · công thức ' + P(rows[2]['th'], 2), None),
 ('16 bit · k=11', 'đo ' + P(rows[3]['fp'], 3) + ' · công thức ' + P(rows[3]['th'], 3), '(%d/100000)' % rows[3]['fp_count'])]
assert [t_[1] for t_ in txt] == ['đo 15.08% · công thức 14.69%', 'đo 2.27% · công thức 2.16%', 'đo 0.80% · công thức 0.82%', 'đo 0.045% · công thức 0.046%'] and txt[3][2] == '(45/100000)', txt
for i, r in enumerate(rows): r['t'] = txt[i]
assert rows[0]['k'] == 3 and rows[1]['k'] == 6 and rows[2]['k'] == 7 and rows[3]['k'] == 11
formula = 'f = (1 - e^(-kn/m))^k'
json.dump({'code': code, 'wrapped': wrapped, 'bits': bits, 'idx': idx, 'stranger': stranger[1], 'rows': rows, 'formula': formula, 'del_victim': 'binh',
           'out_an': 'tiny: an    -> maybe', 'out_dung': 'tiny: dung  -> definitely not', 'py': 'Python 3.9.6'},
          open(os.path.join(V, 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json OK:', bits, idx, 'stranger', stranger[0], stranger[1], [r['t'][1] for r in rows])
