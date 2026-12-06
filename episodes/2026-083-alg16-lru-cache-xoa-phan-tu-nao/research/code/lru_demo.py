"""ALG-16 demo: LRU cache = dict + doubly linked list. All data is hypothetical."""
import random
from collections import OrderedDict
from functools import lru_cache


class Node:
    def __init__(self, key=None, val=None):
        self.key, self.val = key, val
        self.prev = self.next = None


class LRU:
    def __init__(self, cap):
        self.cap = cap
        self.map = {}                       # key -> Node
        self.head, self.tail = Node(), Node()   # sentinels
        self.head.next, self.tail.prev = self.tail, self.head
        # order: head <-> oldest ... newest <-> tail

    def _unlink(self, n):
        n.prev.next, n.next.prev = n.next, n.prev

    def _push_newest(self, n):
        last = self.tail.prev
        last.next = n
        n.prev, n.next = last, self.tail
        self.tail.prev = n

    def get(self, key):
        n = self.map.get(key)
        if n is None:
            return None
        self._unlink(n)
        self._push_newest(n)
        return n.val

    def put(self, key, val):
        n = self.map.get(key)
        if n:
            n.val = val
            self._unlink(n)
            self._push_newest(n)
            return None
        evicted = None
        if len(self.map) == self.cap:
            old = self.head.next            # least recently used
            self._unlink(old)
            del self.map[old.key]
            evicted = old.key
        n = Node(key, val)
        self.map[key] = n
        self._push_newest(n)
        return evicted

    def keys(self):                          # oldest -> newest
        out, n = [], self.head.next
        while n is not self.tail:
            out.append(n.key)
            n = n.next
        return out


# --- Part 1: the walkthrough shown on screen (capacity 3) ---
c = LRU(3)
log = []
for k, v in [("A", 1), ("B", 2), ("C", 3)]:
    c.put(k, v)
    log.append(("put " + k, c.keys(), None))
assert c.keys() == ["A", "B", "C"]
assert c.get("A") == 1
log.append(("get A", c.keys(), None))
assert c.keys() == ["B", "C", "A"]
ev = c.put("D", 4)
log.append(("put D", c.keys(), ev))
assert ev == "B" and c.keys() == ["C", "A", "D"]
assert c.get("B") is None                    # B was evicted
assert c.get("C") == 3 and c.keys() == ["A", "D", "C"]
for step, ks, e in log:
    print(step, ks, "evict=" + str(e))
print("final", c.keys())

# update of existing key refreshes recency and never evicts
c2 = LRU(2)
c2.put("x", 1); c2.put("y", 2)
assert c2.put("x", 10) is None and c2.keys() == ["y", "x"] and c2.get("x") == 10
assert c2.put("z", 3) == "y"
print("update-refresh ok", c2.keys())

# --- Part 2: random differential test vs OrderedDict reference ---
class Ref:
    def __init__(self, cap):
        self.cap, self.d = cap, OrderedDict()
    def get(self, k):
        if k not in self.d:
            return None
        self.d.move_to_end(k)
        return self.d[k]
    def put(self, k, v):
        if k in self.d:
            self.d.move_to_end(k)
            self.d[k] = v
            return None
        self.d[k] = v
        if len(self.d) > self.cap:
            return self.d.popitem(last=False)[0]
        return None

rng = random.Random(2026)
for cap in (1, 2, 3, 5, 8):
    a, b = LRU(cap), Ref(cap)
    for _ in range(20000):
        k = rng.randrange(cap * 2)
        if rng.random() < 0.5:
            assert a.get(k) == b.get(k)
        else:
            v = rng.randrange(1000)
            assert a.put(k, v) == b.put(k, v)
        assert a.keys() == list(b.d.keys())
        assert len(a.map) <= cap
print("differential test vs OrderedDict: 5 capacities x 20000 ops OK")

# --- Part 3: functools.lru_cache behaviour (hits/misses/maxsize) ---
@lru_cache(maxsize=2)
def sq(n):
    return n * n

sq(1); sq(2); sq(1); sq(3)      # 3 evicts 2 (1 was used more recently)
info = sq.cache_info()
assert (info.hits, info.misses, info.maxsize, info.currsize) == (1, 3, 2, 2)
sq(2)                           # miss: 2 was evicted; cache [1,3] -> evicts 1 -> [3,2]
assert sq.cache_info().misses == 4
sq(1)                           # miss: 1 was evicted by the previous call
assert sq.cache_info().misses == 5
print("lru_cache", sq.cache_info())

print("done")
