"""make_onscreen.py — ALG-19: mọi số/code trên hình lấy từ research/code (chạy lại + assert) → video/onscreen.json
Chạy: python3 video/tools/make_onscreen.py (chỉ thư viện chuẩn). film.js không gõ tay số nào của bài toán."""
import json, os, re, subprocess, sys, heapq
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V); CODE = os.path.join(EP, 'research', 'code')
snip = open(os.path.join(CODE, 'snippet.py'), encoding='utf-8').read(); sref = open(os.path.join(CODE, 'snippet_output.txt'), encoding='utf-8').read()
ref = open(os.path.join(CODE, 'output.txt'), encoding='utf-8').read()
run = subprocess.run([sys.executable, '-I', os.path.join(CODE, 'snippet.py')], capture_output=True, text=True, check=True, cwd=CODE).stdout
assert run == sref and sref.strip() == '[95, 91, 88]', 'snippet_output.txt khác kết quả chạy lại'
run2 = subprocess.run([sys.executable, '-I', os.path.join(CODE, 'topk_demo.py')], capture_output=True, text=True, check=True, cwd=CODE).stdout
assert run2.split('\n', 1)[1] == ref.split('\n', 1)[1] and run2.startswith('Python 3.9.6'), 'output.txt khác kết quả chạy lại topk_demo.py'
code = snip.rstrip('\n').split('\n')
assert len(code) == 14 and code[0] == 'import heapq' and code[9] == '    return sorted(heap, reverse=True)' and all(c.isascii() for c in code)
assert code[13] == 'assert top_k(scores, 3) == sorted(scores, reverse=True)[:3]' and len(code[13]) == 59 and max(map(len, code[:13])) == 41 and len(code[8]) == 38
# dòng 14 xuống dòng (không đổi nội dung): "assert top_k(scores, 3) ==" + "    sorted(scores, reverse=True)[:3]"
a, b = 'assert top_k(scores, 3) ==', '    sorted(scores, reverse=True)[:3]'
assert a + ' ' + b.strip() == code[13]
sa, sb = 'scores = [52, 91, 17, 88,', '          64, 95, 30, 77]'
assert sa + ' ' + sb.strip() == code[11]
scores = [int(x) for x in re.search(r'scores = \[(.*)\]', code[11]).group(1).split(', ')]; k = 3
assert scores == [52, 91, 17, 88, 64, 95, 30, 77]
# mô phỏng từng bước (cùng thuật toán dòng 3–10) và đối chiếu output.txt
heap, steps = [], []
for x in scores:
    if len(heap) < k: heapq.heappush(heap, x); act = 'push'
    elif x > heap[0]: heapq.heapreplace(heap, x); act = 'replace'
    else: act = 'skip'
    steps.append({'x': x, 'h0': heap[0], 'group': sorted(heap, reverse=True), 'act': act})
lines = [l for l in ref.split('\n') if l.startswith('them ')]
assert len(lines) == 8
for s, l in zip(steps, lines):
    m = re.match(r'them (\d+) -> heap\[0\] = (\d+) \| giu (\[.*\])', l); assert (int(m.group(1)), int(m.group(2)), m.group(3)) == (s['x'], s['h0'], str(s['group'])), (s, l)
assert [s['h0'] for s in steps] == [52, 52, 17, 52, 64, 88, 88, 88] and [s['act'] for s in steps] == ['push'] * 3 + ['replace'] * 3 + ['skip'] * 2
assert steps[-1]['group'] == [95, 91, 88]
m = re.search(r'n = (\d+) k = (\d+) so lan push/replace = (\d+)', ref); n, kk, rnd = map(int, m.groups()); assert (n, kk, rnd) == (100000, 10, 131)
m2 = re.search(r'tang dan: so lan push/replace = (\d+) = n', ref); asc = int(m2.group(1)); assert asc == n == 100000
# mảng heap thật sau mỗi bước (chỉ để kiểm; KHÔNG vẽ như mảng heap thật)
h2, real = [], []
for x in scores:
    if len(h2) < k: heapq.heappush(h2, x)
    elif x > h2[0]: heapq.heapreplace(h2, x)
    real.append(list(h2))
assert real[2] == [17, 91, 52]      # cây nhịp 3: gốc 17, con 91 và 52
json.dump({'code': code, 'code14wrap': [a, b], 'scoreswrap': [sa, sb], 'scores': scores, 'k': k, 'steps': steps, 'n': n, 'k2': kk, 'rnd': rnd, 'asc': asc, 'tree': real[2], 'py': 'Python 3.9.6'},
          open(os.path.join(V, 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json OK:', [s['h0'] for s in steps], steps[-1]['group'], rnd, asc, 'cây nhịp 3', real[2])
