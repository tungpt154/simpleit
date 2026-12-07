"""make_onscreen.py — ALG-16: mọi số/chuỗi/code trên hình đều do máy tính ra từ research/code, có assert. Ra ../onscreen.json.
Chạy: python3 -I tools/make_onscreen.py"""
import json, os, re, functools, collections
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.path.dirname(HERE); EP = os.path.dirname(V); RC = os.path.join(EP, 'research', 'code')
out = {}
# ---- 1) khung code: nguyên văn snippet.py dòng 12–13 và 20–25, chỉ bỏ 4 dấu cách thụt chung và ngắt dòng dài (không đổi ký tự) ----
src = open(os.path.join(RC, 'snippet.py'), encoding='utf-8').read().split('\n')
raw = src[11:13] + [''] + src[19:25]
assert raw[0].strip() == 'def _unlink(self, n):' and raw[1].strip() == 'n.prev.next, n.next.prev = n.next, n.prev' and raw[3].strip() == 'def get(self, k):' and raw[8].strip() == 'return n.v', raw
ded = [l[4:] if l.strip() else '' for l in raw]
assert all(l.startswith(' ' * 0) for l in ded) and max(len(l) for l in ded) == 45
code, wrapmark = [], []
for l in ded:
    if len(l) > 34:
        a, b = l.split(' = ', 1) ; a = a + ' ='; ind = len(l) - len(l.lstrip()); b = ' ' * (ind + 4) + b
        assert (a + ' ' + b.strip()) == l.replace(' = ', ' = ', 1) and len(a) <= 34 and len(b) <= 34
        code += [a, b]; wrapmark.append(len(code) - 2)
    else: code.append(l)
out['code'] = code; out['code_wrap'] = wrapmark
out['code_hi_line'] = next(i for i, l in enumerate(code) if '_unlink(n); self._push(n)' in l)
out['code_hi_text'] = '_unlink(n); self._push(n)'
# ---- 2) chạy thật LRU tự cài, so với output.txt ----
ns = {}; exec(compile(''.join(l + '\n' for l in src), 'snippet.py', 'exec'), ns)
LRU = ns['LRU']
def order(c):
    L, n = [], c.head.next
    while n is not c.tail: L.append(n.k); n = n.next
    return L
c = LRU(3); steps = []
for op, k in [('put', 'A'), ('put', 'B'), ('put', 'C'), ('get', 'A'), ('put', 'D')]:
    before = order(c); (c.put(k, 1) if op == 'put' else c.get(k)); after = order(c)
    ev = [x for x in before if x not in after]
    steps.append({'op': op, 'k': k, 'order': after, 'evict': ev[0] if ev else None})
exp = [l for l in open(os.path.join(RC, 'output.txt'), encoding='utf-8').read().split('\n')]
for s, e in zip(steps, exp[:5]):
    assert e.startswith(f"{s['op']} {s['k']} {s['order']} "), (e, s)
assert steps[-1]['evict'] == 'B' and steps[-1]['order'] == ['C', 'A', 'D']
out['steps'] = steps
out['step_lines'] = [f"{s['op']} {s['k']}  [" + ', '.join(s['order']) + ']' + (f"  · bỏ {s['evict']}" if s['evict'] else '') for s in steps]
# ---- 3) lru_cache(maxsize=2), chuỗi 1,2,1,3,2,1 ----
@functools.lru_cache(maxsize=2)
def f(n): return n * n
calls, ords, od = [], [], collections.OrderedDict(); last = (0, 0)
for n in [1, 2, 1, 3, 2, 1]:
    f(n); ci = f.cache_info(); hit = ci.hits > last[0]; last = (ci.hits, ci.misses)
    ev = None
    if hit: od.move_to_end(n)
    else:
        od[n] = 1
        if len(od) > 2: ev = od.popitem(last=False)[0]
    calls.append({'n': n, 'hit': hit, 'order': list(od), 'evict': ev})
ci = f.cache_info(); assert (ci.hits, ci.misses, ci.maxsize, ci.currsize) == (1, 5, 2, 2) and 'lru_cache CacheInfo(hits=1, misses=5, maxsize=2, currsize=2)' in open(os.path.join(RC, 'output.txt'), encoding='utf-8').read()
out['calls'] = calls; out['cacheinfo'] = repr(ci); assert repr(ci) == 'CacheInfo(hits=1, misses=5, maxsize=2, currsize=2)'
out['calls_line'] = ', '.join(str(x['n']) for x in calls); assert out['calls_line'] == '1, 2, 1, 3, 2, 1'
json.dump(out, open(os.path.join(V, 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json ok'); print('\n'.join(code)); print([(x['n'], 'hit' if x['hit'] else 'miss', x['order'], x['evict']) for x in calls]); print(out['step_lines'])
