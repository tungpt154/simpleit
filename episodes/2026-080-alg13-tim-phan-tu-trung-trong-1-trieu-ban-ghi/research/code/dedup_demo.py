# ALG-13 research demo. All data are ASSUMED (synthetic ids), not real records.
import sys, time, random


def dups_nested(items):
    """O(n^2): compare every pair. Returns (duplicates_found, comparisons)."""
    found = []
    comparisons = 0
    n = len(items)
    for i in range(n):
        for j in range(i + 1, n):
            comparisons += 1
            if items[i] == items[j]:
                found.append(items[i])
    return found, comparisons


def dups_set(items):
    """O(n) average: one set lookup per item. Returns (duplicates_found, lookups)."""
    seen = set()
    found = []
    lookups = 0
    for x in items:
        lookups += 1
        if x in seen:
            found.append(x)
        else:
            seen.add(x)
    return found, lookups


# 1. Correctness: both methods agree (as sets of values) on random data
random.seed(13)
for n in (0, 1, 2, 10, 200):
    data = [random.randrange(max(1, n)) for _ in range(n)]
    a, _ = dups_nested(data)
    b, _ = dups_set(data)
    assert set(a) == set(b), n
    assert (len(data) != len(set(data))) == (len(b) > 0)

# 2. Tiny example for the screen
ids = [7, 3, 9, 3, 5, 7]
a, ca = dups_nested(ids)
b, cb = dups_set(ids)
print("tiny ids:", ids)
print("nested: duplicates", sorted(set(a)), "comparisons", ca)
print("set:    duplicates", sorted(set(b)), "lookups", cb)
assert ca == 6 * 5 // 2 == 15 and cb == 6
assert sorted(set(a)) == sorted(set(b)) == [3, 7]

# 3. Comparison counts: all-unique worst case = n(n-1)/2 (measured for small n, formula for large)
for n in (100, 1000):
    _, c = dups_nested(list(range(n)))
    assert c == n * (n - 1) // 2
    print("measured unique n=%d: nested comparisons=%d, set lookups=%d" % (n, c, dups_set(list(range(n)))[1]))
for n in (1000, 1000000):
    pairs = n * (n - 1) // 2
    print("formula n=%d: pairs=%d  vs lookups=%d  ratio=%.1f" % (n, pairs, n, pairs / n))
assert 1000000 * 999999 // 2 == 499999500000

# 4. Early exit: nested loop above does not stop; the count is for a full scan of all pairs.

# 5. Hashable requirement
for bad in ([1, 2], {"a": 1}, {1, 2}):
    try:
        {bad}
    except TypeError as e:
        print("unhashable:", type(bad).__name__, "->", e)
    else:
        raise AssertionError("expected TypeError")
assert len({(1, 2), (1, 2)}) == 1               # tuple of hashables is hashable
assert len({frozenset([1, 2]), frozenset([2, 1])}) == 1
try:
    {(1, [2])}
except TypeError as e:
    print("tuple containing list:", e)
assert len({1, 1.0, True}) == 1                 # equal values are the same element
assert len({"a", "A"}) == 2                     # case-sensitive: different
assert len({"a", "a "}) == 2                    # trailing space: different
print("{1, 1.0, True} ->", {1, 1.0, True})

# 6. Sets do not keep order; a first-seen order list keeps it (explicit)
seen, order = set(), []
for x in ["b", "a", "b", "c", "a"]:
    if x not in seen:
        seen.add(x)
        order.append(x)
assert order == ["b", "a", "c"]

# 7. Worst case: all hash equal -> set degrades (assumed bad class)
cnt = {"eq": 0}
class Bad2:
    def __init__(self, v): self.v = v
    def __hash__(self): return 1
    def __eq__(self, o):
        cnt["eq"] += 1
        return self.v == o.v
s = set()
for v in range(1000):
    s.add(Bad2(v))
print("all-same-hash: 1000 inserts -> __eq__ calls =", cnt["eq"])
assert cnt["eq"] >= 1000 * 999 // 2 // 2     # clearly quadratic, not ~1000

# 8. Memory: set vs list (this machine / this Python; measured, not universal)
lst = list(range(1000000))
st = set(lst)
print("sys.getsizeof list(1M ints) container only: %d bytes" % sys.getsizeof(lst))
print("sys.getsizeof set(1M ints)  container only: %d bytes" % sys.getsizeof(st))
assert sys.getsizeof(st) > sys.getsizeof(lst)

# 9. Timing (machine-specific; for information only)
data = [random.randrange(10**9) for _ in range(1000000)]
t = time.perf_counter(); d, c = dups_set(data); t1 = time.perf_counter() - t
print("set method, n=1,000,000 random ids in [0,1e9): %.3f s, duplicates found=%d" % (t1, len(d)))
small = data[:3000]
t = time.perf_counter(); dups_nested(small); t2 = time.perf_counter() - t
print("nested method, n=3,000: %.3f s (%d comparisons)" % (t2, 3000 * 2999 // 2))
rate = (3000 * 2999 // 2) / t2
print("extrapolated nested n=1,000,000 at the same rate: ~%.0f s (estimate, not measured)" % (499999500000 / rate))
print("python", sys.version.split()[0])
print("OK")
