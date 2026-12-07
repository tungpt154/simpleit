"""make_onscreen.py — ALG-11: mọi số/code trên hình lấy từ research/code (chạy lại + assert) -> video/onscreen.json
Chạy: python3 video/tools/make_onscreen.py (chỉ thư viện chuẩn). film.js không gõ tay số nào của bài toán.
Thứ tự mở nút của lưới lấy bằng cùng thuật toán/phá hoà (f, g, (x, y)) của shortest_path_demo.py, assert khớp output.txt (55/10, 92/82, chi phí 9/25)."""
import heapq, json, os, subprocess, sys
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); EP = os.path.dirname(V); CODE = os.path.join(EP, 'research', 'code')
ref = open(os.path.join(CODE, 'output.txt'), encoding='utf-8').read()
run = subprocess.run([sys.executable, '-I', os.path.join(CODE, 'shortest_path_demo.py')], capture_output=True, text=True, check=True, cwd=CODE).stdout
assert run == ref, 'output.txt khác kết quả chạy lại shortest_path_demo.py'
snip = open(os.path.join(CODE, 'snippet.py'), encoding='utf-8').read(); L = snip.split('\n')
sref = open(os.path.join(CODE, 'snippet_output.txt'), encoding='utf-8').read().strip()
srun = subprocess.run([sys.executable, '-I', os.path.join(CODE, 'snippet.py')], capture_output=True, text=True, check=True, cwd=CODE).stdout.strip()
assert srun == sref == "{'A': 0, 'B': 3, 'C': 1, 'D': 4, 'E': 7}", (srun, sref)
code = L[0:14]          # dòng 1-14: import heapq ... return dist (nguyên văn)
assert code[0] == 'import heapq' and code[2] == 'def dijkstra(graph, src):' and code[13] == '    return dist' and all(c.isascii() for c in code)
# --- đồ thị 5 nút (nguyên văn research/code) ---
ns = {'NOP': lambda *a, **k: None}; exec(open(os.path.join(CODE, 'shortest_path_demo.py'), encoding='utf-8').read().split('# ---- 2.')[0].replace('print(', 'NOP('), ns)
EDGES = ns['EDGES']; trace = ns['trace']; route = ns['route']; dist = ns['dist']
assert EDGES == [('A', 'B', 4), ('A', 'C', 1), ('C', 'B', 2), ('B', 'D', 1), ('C', 'D', 5), ('D', 'E', 3)]
assert trace == [('A', 0), ('C', 1), ('B', 3), ('D', 4), ('E', 7)] and route == ['A', 'C', 'B', 'D', 'E'] and dist['E'] == 7
assert 4 > 1 + 2 == 3
# --- lưới ---
W = H = 10; START, GOAL = (0, 0), (9, 0)
def search(walls, h):
    def nb(c):
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            n = (c[0] + dx, c[1] + dy)
            if 0 <= n[0] < W and 0 <= n[1] < H and n not in walls: yield n
    g = {START: 0}; done = []; seen = set(); pq = [(h(START), 0, START)]; prev = {}
    while pq:
        f, d, u = heapq.heappop(pq)
        if u in seen: continue
        seen.add(u); done.append(u)
        if u == GOAL:
            p = [u]
            while p[-1] != START: p.append(prev[p[-1]])
            return d, done, p[::-1]
        for v in nb(u):
            if d + 1 < g.get(v, 1e9): g[v] = d + 1; prev[v] = u; heapq.heappush(pq, (d + 1 + h(v), d + 1, v))
man = lambda c: abs(c[0] - GOAL[0]) + abs(c[1] - GOAL[1])
none = set(); WALLS = {(4, y) for y in range(0, 8)}
c1, d1, _ = search(none, lambda c: 0); c2, a1, pa1 = search(none, man)
c3, d2, _ = search(WALLS, lambda c: 0); c4, a2, pa2 = search(WALLS, man)
assert (c1, len(d1), c2, len(a1)) == (9, 55, 9, 10) and (c3, len(d2), c4, len(a2)) == (25, 92, 25, 82)
assert 'Khong tuong: Dijkstra 9 55 | A* 9 10' in run and 'Dijkstra: chi phi 25 so nut mo 92' in run and 'A* (Manhattan): chi phi 25 so nut mo 82' in run
dd = {c: i for i, c in enumerate(d1)}; assert max(dist_ for dist_ in [man((0, 0))]) == 9
json.dump({'code': code, 'result': sref, 'py': 'Python 3.9.6', 'edges': EDGES, 'order': trace, 'route': route,
           'grid': {'W': W, 'H': H, 'start': START, 'goal': GOAL, 'walls': sorted(WALLS), 'dij_open': d1, 'astar_open': a1, 'path0': pa1, 'dij_wall_open': d2, 'astar_wall_open': a2, 'path_wall': pa2,
                    'n': {'dij': len(d1), 'astar': len(a1), 'dij_w': len(d2), 'astar_w': len(a2), 'cost0': c1, 'cost_w': c3}},
           'sag': {'edges': [['S', 'G', 10], ['S', 'A', 1], ['A', 'G', 1]], 'hA': 100, 'wrong': 10, 'best': 2}},
          open(os.path.join(V, 'onscreen.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('onscreen.json OK', len(d1), len(a1), len(d2), len(a2), pa1, 'wall path len', len(pa2) - 1)
