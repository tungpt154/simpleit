"""onscreen.py — chữ DỮ LIỆU trên hình (code, kết quả, listing dis) lấy từ máy, không gõ tay. Ra ../onscreen.json.
Chạy: python3 tools/onscreen.py   (cần python3 có sẵn; chạy file mẫu bằng chính interpreter đó)
  hook : 3 dòng code đọc từ research/code/onscreen_demo.py (chuỗi nguồn), chạy thật → stdout rỗng, dòng cuối stderr = 'SyntaxError: invalid syntax'
  rt   : file 2 dòng (print('dong 1') / print(1/0)) chạy thật → stdout 'dong 1\\n', stderr có ZeroDivisionError
  dis  : hai dòng của câu lệnh sau 'RESUME 0' trong research/code/dis_demo.py313.out (Python 3.13.12), tách cột"""
import ast, json, os, re, subprocess, sys, tempfile
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V); RC = os.path.join(EP, 'research', 'code')
src = open(os.path.join(RC, 'onscreen_demo.py'), encoding='utf-8').read()
w = re.findall(r'\.write\((".*?")\)', src)             # hai chuỗi ghi file: [bad.py, rt.py]
bad, rt = (ast.literal_eval(x) for x in w[:2])
def run(code):
    with tempfile.TemporaryDirectory() as d:
        f = os.path.join(d, 't.py'); open(f, 'w').write(code)
        return subprocess.run([sys.executable, '-I', f], capture_output=True, text=True)
r = run(bad); assert r.stdout == '' and r.returncode != 0
err = r.stderr.strip().splitlines()[-1]; assert err == 'SyntaxError: invalid syntax', err
r2 = run(rt); assert r2.stdout == 'dong 1\n' and 'ZeroDivisionError' in r2.stderr
lines = bad.rstrip('\n').split('\n'); assert len(lines) == 3 and lines[2] == "while True print('x')"
rtl = rt.rstrip('\n').split('\n'); assert rtl == ["print('dong 1')", 'print(1/0)']
out = open(os.path.join(RC, 'dis_demo.py313.out'), encoding='utf-8').read().split('\n')
assert out[0].startswith('Python 3.13'), out[0]
i = next(k for k, l in enumerate(out) if 'RESUME' in l)
rows = []
for l in out[i + 1:]:
    m = re.match(r'^\s*(?:\d+\s+)?(LOAD_CONST|STORE_NAME)\s+(\d+)\s+(\(.*\))\s*$', l)
    if m: rows.append([m.group(1), m.group(2), m.group(3)])
    if len(rows) == 2: break
assert rows == [['LOAD_CONST', '0', '(3)'], ['STORE_NAME', '0', '(x)']], rows
J = {'py': sys.version.split()[0], 'dis_py': out[0],
     'hook': {'lines': lines, 'out': 'không in gì', 'err': err},
     'rt': {'lines': rtl, 'out': 'dong 1', 'err': 'ZeroDivisionError'},
     'dis': {'call': 'dis.dis(code)', 'rows': rows, 'label1': 'Python 3.13, minh hoạ,', 'label2': 'đổi giữa các bản'}}
json.dump(J, open(os.path.join(V, 'onscreen.json'), 'w'), ensure_ascii=False, indent=1)
print('onscreen.json OK', J['hook']['lines'], rows)
