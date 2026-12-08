"""Sinh video/onscreen.json từ file chạy được (không gõ tay): chạy lại buggy/fixed (python3 -I) và trích dòng code.
Assert: log thật khớp run_output.txt; mỗi dòng code trên hình là dòng gốc của deadlock_demo.py (chỉ đổi thụt lề 4->2 ô/bậc, ghi '(rút gọn)')."""
import json, os, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); EP = os.path.dirname(os.path.dirname(HERE))
SRC = open(os.path.join(HERE, 'deadlock_demo.py'), encoding='utf-8').read().split('\n')
def run(mode):
    p = subprocess.run([sys.executable, '-I', os.path.join(HERE, 'deadlock_demo.py'), mode], capture_output=True, text=True, timeout=30, check=True)
    return [l for l in p.stdout.split('\n') if l]
bug, fix = run('buggy'), run('fixed')
ref = open(os.path.join(HERE, 'run_output.txt'), encoding='utf-8').read().split('\n')
norm = lambda L: [l.split('#')[0].rstrip() for l in L]
def strip_time(l): return l if 'tong thoi gian' not in l else 'tong'
assert [strip_time(l) for l in bug][:3] == [strip_time(l) for l in ref[0].split('|')][:3], (bug, ref[0])
assert [strip_time(l) for l in fix][:3] == [strip_time(l) for l in [x for x in ref if x.startswith('SUA')][0].split('|')][:3], fix
assert bug[1].strip() == 'A: HET GIO khi cho khoa thu hai (van giu khoa thu nhat)' and bug[2].strip().startswith('B: HET GIO')
assert fix[1].strip() == 'A: lay duoc ca hai khoa' and fix[2].strip() == 'B: lay duoc ca hai khoa'
def find(s):
    for l in SRC:
        if l.strip().split('  #')[0].strip() == s: return l
    raise AssertionError(s)
def code(s):                       # (nội dung dòng gốc, mức thụt lề gốc/4) -> chuỗi thụt 2 ô/bậc
    l = find(s); lvl = (len(l) - len(l.lstrip())) // 4
    return '  ' * lvl + s
LINES = ['TIMEOUT = 1.0', 'def worker(name, first, second, log):', 'with first:', 'time.sleep(0.1)', 'if second.acquire(timeout=TIMEOUT):']
code_lines = [code(s) for s in LINES] + ['      ...']
tuple_bug, tuple_fix = '(lock_2, lock_1)', '(lock_1, lock_2)'
order = [l for l in SRC if l.startswith('    order_b')][0]
assert order.strip() == 'order_b = (lock_1, lock_2) if fixed else (lock_2, lock_1)'
assert order.strip().endswith(tuple_bug) and tuple_fix in order
out = {'code': code_lines, 'bug': {'head': bug[0], 'a': bug[1].strip(), 'b': bug[2].strip()}, 'fix': {'head': fix[0], 'a': fix[1].strip(), 'b': fix[2].strip()},
       'tuple_bug': tuple_bug, 'tuple_fix': tuple_fix, 'order_line': order.strip()}
json.dump(out, open(os.path.join(EP, 'video', 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(json.dumps(out, ensure_ascii=False, indent=1))
