"""make_onscreen.py — IT-16: mọi dòng code và dòng kết quả trên hình lấy từ research/code (chạy lại + assert) → video/onscreen.json
Chạy: python3 video/tools/make_onscreen.py (chỉ thư viện chuẩn). film.js không gõ tay code hay số kết quả."""
import json, os, re, subprocess, sys
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V); CODE = os.path.join(EP, 'research', 'code')
ref = open(os.path.join(CODE, 'output.txt'), encoding='utf-8').read()
def run(f): return subprocess.run([sys.executable, '-I', os.path.join(CODE, f)], capture_output=True, text=True, check=True, cwd=CODE, timeout=60).stdout
o1, o2 = run('lock_counter.py'), run('semaphore_limit.py')
m1 = re.fullmatch(r'counter = (\d+) \(ky vong (\d+)\)\n', o1); m2 = re.fullmatch(r'peak concurrent = (\d+) \(toi da (\d+)\)\n', o2)
assert m1 and m2 and m1.group(1) == m1.group(2) == '400000' and m2.group(1) == m2.group(2) == '3', (o1, o2)
assert o1.strip() in ref and o2.strip() in ref, 'output.txt khác kết quả chạy lại'
s1 = open(os.path.join(CODE, 'lock_counter.py'), encoding='utf-8').read().split('\n'); s2 = open(os.path.join(CODE, 'semaphore_limit.py'), encoding='utf-8').read().split('\n')
def strip_c(l): return re.sub(r'\s+#.*$', '', l)
by = {strip_c(l): l for l in s1}
code1 = ['import threading', '', 'counter = 0', 'lock = threading.Lock()', '', 'def work(n):', '    global counter', '    for _ in range(n):', '        with lock:', '            counter += 1']
for l in code1:
    if l: assert l in [strip_c(x) for x in s1], ('dòng không có trong lock_counter.py', l)
assert 'threads = [threading.Thread(target=work, args=(100_000,)) for _ in range(4)]' in s1       # 4 luồng × 100000
code2 = ['sem = threading.Semaphore(3)', 'def use_printer(i):', '    with sem:']
for l in code2: assert l in [strip_c(x) for x in s2], ('dòng không có trong semaphore_limit.py', l)
assert 'threads = [threading.Thread(target=use_printer, args=(i,)) for i in range(8)]' in s2      # 8 luồng
assert max(map(len, code1 + code2)) <= 28 and all(c.isascii() for c in code1 + code2)
json.dump({'code1': code1, 'code2': code2, 'out1': 'counter = ' + m1.group(1), 'out2': 'peak concurrent = ' + m2.group(1), 'py': 'Python 3'},
          open(os.path.join(V, 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json OK:', 'counter = ' + m1.group(1), '| peak concurrent = ' + m2.group(1))
