"""make_onscreen.py — ALG-07: chuỗi số/code trên hình do code tính + assert → ../onscreen.json (film.js đọc file này; nhãn chữ là literal của storyboard).
Chạy lại research/code/onscreen_alg07.py (exec đúng SNIPPET), đối chiếu với output.txt, rồi định dạng số kiểu Việt (dấu chấm ngăn nghìn)."""
import json, os, re, subprocess, sys, io, contextlib
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V)
CODE = os.path.join(EP, 'research', 'code')
src = open(os.path.join(CODE, 'onscreen_alg07.py'), encoding='utf-8').read()
m = re.search(r"SNIPPET = '''(.*?)'''", src, re.S); snippet = m.group(1)
buf = io.StringIO()
with contextlib.redirect_stdout(buf): exec(snippet, {})
out = buf.getvalue().split(); assert out == ['3', '2', '1', '1', '2', '3'], out
lines = snippet.rstrip('\n').split('\n'); assert len(lines) == 14, len(lines)
assert lines[0] == 'from collections import deque' and len(lines[0]) == 29
assert max(len(l) for l in lines) == 29
res = subprocess.run([sys.executable, '-I', os.path.join(CODE, 'onscreen_alg07.py')], capture_output=True, text=True, cwd=CODE)
assert res.returncode == 0, res.stderr
want = open(os.path.join(CODE, 'output.txt'), encoding='utf-8').read().split('\n')
got = res.stdout.split('\n')
assert [l for l in got if not l.startswith('Python ')] == [l for l in want if not l.startswith('Python ')], 'output.txt khác lần chạy lại'
def drain(n): return n * (n - 1) // 2
N = {10: 45, 1000: 499500, 100000: 4999950000}
for n, v in N.items():
    assert drain(n) == v and f'[C] n = {n}: rut het bang list.pop(0): {v} lan dich' in res.stdout
dot = lambda v: f'{v:,}'.replace(',', '.')
graph = {'A': ['B', 'C'], 'B': ['D'], 'C': ['E'], 'D': [], 'E': []}
assert "[E] BFS (queue): ['A', 'B', 'C', 'D', 'E'] | DFS (stack): ['A', 'B', 'D', 'C', 'E']" in res.stdout
assert '[D] undo: thu tu hoan tac = delete, type' in res.stdout and '[F] pop/popleft tren rong -> IndexError' in res.stdout
J = {'code': lines, 'stack_out': '3, 2, 1', 'queue_out': '1, 2, 3', 'table': [[f'n = {dot(n)}: {dot(v)}', n, v] for n, v in N.items()],
     'formula': 'n(n-1)/2', 'bfs': 'A B C D E', 'dfs': 'A B D C E', 'undo_in': 'go, type, delete', 'undo_out': ['delete', 'type'],
     'big': f'n = 100.000 → {dot(N[100000])} lần dịch (mô hình)', 'edges': [['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'E']],
     'outro': open(os.path.join(os.path.dirname(os.path.dirname(EP)), 'series', 'dinh-sinh', 'outro.vi.txt'), encoding='utf-8').read().strip()}
assert J['table'][2][0] == 'n = 100.000: 4.999.950.000' and J['big'] == 'n = 100.000 → 4.999.950.000 lần dịch (mô hình)'
json.dump(J, open(os.path.join(V, 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json OK:', J['table'], J['outro'])
