"""make_onscreen.py — ALG-08: MỌI chuỗi số/code trên hình do code tính, assert với research/code/output.txt → video/onscreen.json
Chạy: python3 video/tools/make_onscreen.py   (thư viện chuẩn; chạy lại research/code/onscreen_alg08.py, so với output.txt đã qua fact-check)
film.js chỉ gõ nhãn chữ (literal của storyboard); số và code lấy từ onscreen.json."""
import ast, json, os, re, subprocess, sys
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V); ROOT = os.path.dirname(os.path.dirname(EP))
CODE = os.path.join(EP, 'research', 'code'); SRC = os.path.join(CODE, 'onscreen_alg08.py')
ref = open(os.path.join(CODE, 'output.txt'), encoding='utf-8').read()
run = subprocess.run([sys.executable, '-I', SRC], capture_output=True, text=True, check=True).stdout
strip = lambda s: [l for l in s.splitlines() if not l.startswith('[ENV]')]
assert strip(run) == strip(ref), 'output.txt khác kết quả chạy lại onscreen_alg08.py'
assert 'OK: moi assert dat' in ref
tree = ast.parse(open(SRC, encoding='utf-8').read())
snip = {n.targets[0].id: n.value.value for n in tree.body if isinstance(n, ast.Assign) and n.targets[0].id.startswith('SNIPPET_')}
code = {k.split('_')[1].lower(): v.rstrip('\n').split('\n') for k, v in snip.items()}
assert set(code) == {'ok', 'bad', 'loop', 'tail'} and all(len(l) <= 27 for v in code.values() for l in v)
assert [len(code[k]) for k in ('ok', 'bad', 'loop', 'tail')] == [4, 2, 6, 4]
tri = lambda n: n * (n + 1) // 2
limit = int(re.search(r'\[A\] sys\.getrecursionlimit\(\) = (\d+)', ref)[1]); assert limit == 1000
b = re.search(r'\[B\] total\(10\) = (\d+) \| total\(100\) = (\d+)', ref); v10, v100 = int(b[1]), int(b[2]); assert (v10, v100) == (tri(10), tri(100)) == (55, 5050)
c = re.search(r'\[C\] total_bad\(10\) -> RecursionError: (.+)', ref)[1]; assert c == 'maximum recursion depth exceeded'
assert re.search(r'\[C\] issubclass\(RecursionError, RuntimeError\) = True', ref)
assert re.search(r'\[D\] total\(100000\) co dieu kien dung nhung van -> RecursionError', ref)
assert re.search(r'\[G\] bien the tail total\(100000, 0\) -> RecursionError', ref)
big = int(re.search(r'\[F\] vong lap total\(100000\) = (\d+)', ref)[1]); assert big == tri(100000) == 5000050000
assert int(re.search(r'\[I\] stack tuong minh total\(100000\) = (\d+)', ref)[1]) == big
# vết n = 3 (minh hoạ nhịp 2–3): trả ngược từ đáy 0 → 1 → 3 → 6, tính bằng chính hàm total của video
ns = {}; exec('\n'.join(code['ok']), ns); tr = [ns['total'](k) for k in range(4)]; assert tr == [0, 1, 3, 6] and all(tr[k] == tri(k) for k in range(4))
outro = open(os.path.join(ROOT, 'series', 'dinh-sinh', 'outro.vi.txt'), encoding='utf-8').read().strip()
vo = json.load(open(os.path.join(EP, 'assets', 'audio', 'vo.vi', 'vo.json'), encoding='utf-8')); assert vo['beats'][-1]['text'] == outro
json.dump({'code': code, 'limit': limit, 'v10': v10, 'v100': v100, 'big': big, 'errC': c, 'trace': tr, 'outro': outro, 'py': '3.9.6'},
          open(os.path.join(V, 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json OK: limit', limit, '| 100 →', v100, '| 100000 →', big, '| trace', tr)
