"""ALG-11 demo: Dijkstra (heapq) tren do thi nho gia dinh, Dijkstra vs A* tren luoi gia dinh.
Moi du lieu la gia dinh. Chay: python3 -I shortest_path_demo.py"""
import heapq

# ---- 1. Do thi nho gia dinh (vo huong, trong so khong am) ----
EDGES = [("A", "B", 4), ("A", "C", 1), ("C", "B", 2), ("B", "D", 1),
         ("C", "D", 5), ("D", "E", 3)]
G = {}
for u, v, w in EDGES:
    G.setdefault(u, []).append((v, w))
    G.setdefault(v, []).append((u, w))


def dijkstra(graph, src, trace=None):
    dist = {src: 0}
    prev = {}
    done = set()
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if u in done:          # muc cu (lazy deletion)
            continue
        done.add(u)
        if trace is not None:
            trace.append((u, d))
        for v, w in graph.get(u, []):
            nd = d + w
            if nd < dist.get(v, float("inf")):
                dist[v] = nd
                prev[v] = u
                heapq.heappush(pq, (nd, v))
    return dist, prev


def path_to(prev, src, dst):
    p = [dst]
    while p[-1] != src:
        p.append(prev[p[-1]])
    return p[::-1]


trace = []
dist, prev = dijkstra(G, "A", trace)
print("Dijkstra thu tu mo nut:", trace)
print("dist:", dict(sorted(dist.items())))
route = path_to(prev, "A", "E")
print("duong A->E:", route, "chi phi", dist["E"])
assert trace == [("A", 0), ("C", 1), ("B", 3), ("D", 4), ("E", 7)]
assert dist == {"A": 0, "B": 3, "C": 1, "D": 4, "E": 7}
assert route == ["A", "C", "B", "D", "E"]
# canh truc tiep A-B dai 4 nhung A-C-B chi 3
assert dist["B"] == 3 < 4

# ---- 2. Luoi gia dinh: Dijkstra vs A* ----
W, H = 10, 10
WALLS = {(4, y) for y in range(0, 8)}  # buc tuong doc, ho o y=8,9
START, GOAL = (0, 0), (9, 0)


def neighbors(c):
    x, y = c
    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        nx, ny = x + dx, y + dy
        if 0 <= nx < W and 0 <= ny < H and (nx, ny) not in WALLS:
            yield (nx, ny)


def manhattan(c, goal=GOAL):
    return abs(c[0] - goal[0]) + abs(c[1] - goal[1])


def search(h):
    """h = 0 -> Dijkstra. Tra ve (chi phi, so nut da mo)."""
    g = {START: 0}
    done = set()
    pq = [(h(START), 0, START)]
    while pq:
        f, d, u = heapq.heappop(pq)
        if u in done:
            continue
        done.add(u)
        if u == GOAL:
            return d, len(done)
        for v in neighbors(u):
            nd = d + 1
            if nd < g.get(v, float("inf")):
                g[v] = nd
                heapq.heappush(pq, (nd + h(v), nd, v))
    return None, len(done)


cost_d, n_d = search(lambda c: 0)
cost_a, n_a = search(manhattan)
print("Luoi %dx%d, %d o tuong" % (W, H, len(WALLS)))
print("Dijkstra: chi phi", cost_d, "so nut mo", n_d)
print("A* (Manhattan): chi phi", cost_a, "so nut mo", n_a)
assert cost_d == cost_a == 25  # cung chi phi toi uu (9 sang phai + 16 vong tuong)
assert n_a < n_d

# Luoi KHONG co tuong: A* mo rat it nut
WALLS_BACKUP = set(WALLS)
WALLS.clear()
cost_d0, n_d0 = search(lambda c: 0)
cost_a0, n_a0 = search(manhattan)
print("Khong tuong: Dijkstra", cost_d0, n_d0, "| A*", cost_a0, n_a0)
assert cost_d0 == cost_a0 == 9
assert n_a0 < n_d0
WALLS.update(WALLS_BACKUP)

# ---- 3. Heuristic danh gia QUA CAO -> co the khong toi uu ----
G2 = {"S": [("G", 10), ("A", 1)], "A": [("G", 1)], "G": []}
H_OVER = {"S": 0, "A": 100, "G": 0}   # h(A)=100 > khoang cach that A->G = 1


def astar_graph(graph, h, src, goal):
    pq = [(h[src], 0, src)]
    done = set()
    while pq:
        f, d, u = heapq.heappop(pq)
        if u in done:
            continue
        done.add(u)
        if u == goal:
            return d
        for v, w in graph[u]:
            heapq.heappush(pq, (d + w + h[v], d + w, v))


c_ok = astar_graph(G2, {"S": 0, "A": 0, "G": 0}, "S", "G")
c_over = astar_graph(G2, H_OVER, "S", "G")
print("h=0 -> chi phi", c_ok, "| h(A)=100 (qua cao) -> chi phi", c_over)
assert c_ok == 2 and c_over == 10

# ---- 4. Trong so AM: Dijkstra (mo moi nut mot lan) cho sai ----
G3 = {"S": [("A", 2), ("B", 3)], "B": [("A", -2)], "A": [("C", 1)], "C": []}
d3, _ = dijkstra(G3, "S")
print("Trong so am: Dijkstra bao dist[C] =", d3["C"], "(that su S-B-A-C = 3-2+1 = 2)")
assert d3["C"] == 3 and 3 + (-2) + 1 == 2
print("OK")
