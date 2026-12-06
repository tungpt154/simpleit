"""ALG-07 Stack va Queue: code tren man hinh + so lieu do code dem (khong do giay)."""
import platform
import sys
from collections import deque

# ---- Code tren man hinh (ASCII, chay that bang exec) ----
SNIPPET = '''from collections import deque

stack = []
queue = deque()
for x in [1, 2, 3]:
    stack.append(x)
    queue.append(x)

print(stack.pop())
print(stack.pop())
print(stack.pop())
print(queue.popleft())
print(queue.popleft())
print(queue.popleft())
'''

def run_snippet():
    import io, contextlib
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        exec(SNIPPET, {})
    return buf.getvalue().split()

out = run_snippet()
assert out == ['3', '2', '1', '1', '2', '3'], out
print('[A] stack ra:', out[:3], '| queue ra:', out[3:])

# ---- Ban co dem: so phan tu phai dich khi pop(0) tren list (mo hinh theo docs) ----
class CountingList:
    """list tu viet bang mang: pop(k) dich n-k-1 phan tu (theo docs time-complexity [2])."""
    def __init__(self, items):
        self.a = list(items)
        self.moves = 0
    def pop(self, k=-1):
        n = len(self.a)
        if k < 0:
            k += n
        self.moves += n - k - 1
        return self.a.pop(k)

# Doi chieu mo hinh voi hanh vi that: thu tu phan tu va so lan dich
for n in (1, 2, 10, 1000):
    c = CountingList(range(n))
    first = c.pop(0)
    assert first == 0 and c.moves == n - 1
    c2 = CountingList(range(n))
    assert c2.pop() == n - 1 and c2.moves == 0
print('[B] pop(0) dich n-1 phan tu; pop() cuoi dich 0 phan tu (mo hinh, n = 1, 2, 10, 1000)')

# Rut het hang doi n phan tu
def drain_list(n):
    c = CountingList(range(n))
    order = [c.pop(0) for _ in range(n)]
    assert order == list(range(n))          # van la FIFO
    return c.moves

def drain_deque(n):
    d = deque(range(n))
    order = [d.popleft() for _ in range(n)]
    assert order == list(range(n))          # cung FIFO
    return n                                # moi popleft = 1 thao tac lay ra (khong dich)

for n in (10, 1000, 100000):
    moves = drain_list(n)
    assert moves == n * (n - 1) // 2
    print(f'[C] n = {n}: rut het bang list.pop(0): {moves} lan dich; deque.popleft: 0 lan dich')

# ---- Ung dung: undo (stack), BFS (queue), DFS (stack) ----
history = []
for action in ['go', 'type', 'delete']:
    history.append(action)
assert history.pop() == 'delete'            # undo lay hanh dong gan nhat
assert history.pop() == 'type'
print('[D] undo: thu tu hoan tac = delete, type (hanh dong gan nhat truoc)')

graph = {'A': ['B', 'C'], 'B': ['D'], 'C': ['E'], 'D': [], 'E': []}

def bfs(start):
    seen, q, order = {start}, deque([start]), []
    while q:
        u = q.popleft()
        order.append(u)
        for v in graph[u]:
            if v not in seen:
                seen.add(v)
                q.append(v)
    return order

def dfs(start):
    seen, st, order = set(), [start], []
    while st:
        u = st.pop()
        if u in seen:
            continue
        seen.add(u)
        order.append(u)
        for v in reversed(graph[u]):
            st.append(v)
    return order

assert bfs('A') == ['A', 'B', 'C', 'D', 'E']
assert dfs('A') == ['A', 'B', 'D', 'C', 'E']
print('[E] BFS (queue):', bfs('A'), '| DFS (stack):', dfs('A'))

# ---- Loi khi rong ----
for container, op in ((list(), 'pop'), (deque(), 'popleft')):
    try:
        getattr(container, op)()
        raise SystemExit('phai bao loi')
    except IndexError:
        pass
print('[F] pop/popleft tren rong -> IndexError')

# deque lam duoc ca hai dau (docs: generalization of stacks and queues)
d = deque([1, 2, 3])
d.appendleft(0)
assert d.pop() == 3 and d.popleft() == 0 and list(d) == [1, 2]
print('[G] deque: ca hai dau pop/popleft hoat dong')

print('Python', sys.version.split()[0], platform.platform())
