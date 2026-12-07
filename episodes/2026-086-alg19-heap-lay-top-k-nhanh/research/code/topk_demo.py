"""ALG-19 demo: Top K bang min-heap kich thuoc k. Du lieu la gia dinh."""
import heapq
import random
import sys


def top_k(nums, k):
    heap = []
    for x in nums:
        if len(heap) < k:
            heapq.heappush(heap, x)
        elif x > heap[0]:
            heapq.heapreplace(heap, x)
    return sorted(heap, reverse=True)


def top_k_counting(nums, k):
    """Giong top_k nhung dem so lan vao heap (push + replace)."""
    heap, ops = [], 0
    for x in nums:
        if len(heap) < k:
            heapq.heappush(heap, x)
            ops += 1
        elif x > heap[0]:
            heapq.heapreplace(heap, x)
            ops += 1
    return sorted(heap, reverse=True), ops


print("Python", sys.version.split()[0])

# 1. Vi du nho (snippet)
scores = [52, 91, 17, 88, 64, 95, 30, 77]
r = top_k(scores, 3)
print("scores top3 =", r)
assert r == sorted(scores, reverse=True)[:3] == [95, 91, 88]

# 2. heap[0] la phan tu nho nhat trong k phan tu lon nhat dang giu
h = []
trace = []
for x in scores:
    if len(h) < 3:
        heapq.heappush(h, x)
    elif x > h[0]:
        heapq.heapreplace(h, x)
    trace.append((x, h[0], sorted(h, reverse=True)))
for t in trace:
    print("them", t[0], "-> heap[0] =", t[1], "| giu", t[2])
assert h[0] == 88

# 3. Doi chieu voi nlargest va sorted tren nhieu bo du lieu (co trung lap, am, k lon)
rng = random.Random(2026)
for trial in range(2000):
    n = rng.randint(0, 40)
    nums = [rng.randint(-20, 20) for _ in range(n)]
    k = rng.randint(1, 45)
    expect = sorted(nums, reverse=True)[:k]
    assert top_k(nums, k) == expect
    assert heapq.nlargest(k, nums) == expect
print("2000 bo ngau nhien: top_k == nlargest == sorted()[:k]  OK")

# 4. Bien: k >= n, n = 0, trung lap
assert top_k([], 3) == []
assert top_k([5, 5, 5, 1], 2) == [5, 5]
assert top_k([4, 9], 5) == [9, 4]
print("bien OK: rong, trung lap, k>n")

# 5. Dem so lan thao tac heap tren du lieu gia dinh ngau nhien
n, k = 100000, 10
rng = random.Random(7)
data = [rng.randint(0, 10**9) for _ in range(n)]
res, ops = top_k_counting(data, k)
assert res == sorted(data, reverse=True)[:k]
print("n =", n, "k =", k, "so lan push/replace =", ops, "(%.3f%% so phan tu)" % (100.0 * ops / n))
# du lieu tang dan = xau nhat: moi phan tu moi deu lon hon heap[0]
asc = list(range(n))
res2, ops2 = top_k_counting(asc, k)
assert res2 == sorted(asc, reverse=True)[:k]
assert ops2 == n
print("du lieu tang dan: so lan push/replace =", ops2, "= n (xau nhat)")

# 6. heappush/heapreplace giu bat bien heap; heapify tu list
arr = [9, 4, 7, 1, 8, 2]
heapq.heapify(arr)
assert arr[0] == 1
assert all(arr[i] <= arr[c] for i in range(len(arr)) for c in (2*i+1, 2*i+2) if c < len(arr))
print("heapify:", arr, "heap[0] =", arr[0])

# 7. Tuple (diem, ten) lam key
players = [("an", 52), ("binh", 91), ("chi", 17), ("dung", 88)]
best = heapq.nlargest(2, players, key=lambda p: p[1])
assert best == [("binh", 91), ("dung", 88)]
print("nlargest key:", best)
print("ALL ASSERTS PASSED")
