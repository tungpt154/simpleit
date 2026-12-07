import bisect
import hashlib


def h(s):
    return int(hashlib.sha256(s.encode()).hexdigest(), 16)


def build_ring(nodes, vnodes=100):
    return sorted((h(n + "#" + str(v)), n) for n in nodes for v in range(vnodes))


def lookup(ring, key):
    i = bisect.bisect(ring, (h(key), ""))
    return ring[i % len(ring)][1]


keys = ["key-" + str(i) for i in range(10000)]
old, new = ["A", "B", "C", "D"], ["A", "B", "C", "D", "E"]

mod_moved = sum(h(k) % 4 != h(k) % 5 for k in keys)
r_old, r_new = build_ring(old), build_ring(new)
ring_moved = sum(lookup(r_old, k) != lookup(r_new, k) for k in keys)
print("mod N :", mod_moved, "/", len(keys))
print("ring  :", ring_moved, "/", len(keys))
assert ring_moved < mod_moved
