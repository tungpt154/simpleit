"""ALG-15 research demo: max sum of k consecutive elements.
Naive (recompute each window) vs sliding window (add new, subtract old).
All data is hypothetical. Counts are counted by code, not estimated."""
import random
from collections import deque
from itertools import islice


def max_sum_naive(a, k):
    """Recompute every window from scratch. Returns (best, additions)."""
    n = len(a)
    if k <= 0 or k > n:
        raise ValueError("need 1 <= k <= len(a)")
    best, ops = None, 0
    for i in range(n - k + 1):
        s = a[i]
        for j in range(i + 1, i + k):
            s += a[j]
            ops += 1
        if best is None or s > best:
            best = s
    return best, ops


def max_sum_sliding(a, k):
    """Add the new element, subtract the one leaving. Returns (best, add_sub_ops)."""
    n = len(a)
    if k <= 0 or k > n:
        raise ValueError("need 1 <= k <= len(a)")
    s, ops = a[0], 0
    for j in range(1, k):
        s += a[j]
        ops += 1
    best = s
    for i in range(k, n):
        s += a[i]
        s -= a[i - k]
        ops += 2
        if s > best:
            best = s
    return best, ops


def sliding_window(iterable, n):  # recipe from Python itertools docs
    iterator = iter(iterable)
    window = deque(islice(iterator, n - 1), maxlen=n)
    for x in iterator:
        window.append(x)
        yield tuple(window)


def brute(a, k):  # independent oracle using slicing + built-in sum
    return max(sum(a[i:i + k]) for i in range(len(a) - k + 1))


if __name__ == "__main__":
    # 1. tiny example
    a = [2, 1, 5, 1, 3, 2]
    assert max_sum_naive(a, 3) == (9, 8)       # 4 windows x 2 additions
    assert max_sum_sliding(a, 3) == (9, 8)     # 2 + 3*2 = 8 (tiny n: not fewer)
    print("tiny", a, "k=3 ->", max_sum_naive(a, 3), max_sum_sliding(a, 3))

    # 2. random equality incl. negatives, many sizes (seeded)
    rng = random.Random(15)
    for _ in range(2000):
        n = rng.randint(1, 40)
        k = rng.randint(1, n)
        arr = [rng.randint(-50, 50) for _ in range(n)]
        r = brute(arr, k)
        assert max_sum_naive(arr, k)[0] == r
        assert max_sum_sliding(arr, k)[0] == r
    print("2000 random cases (negatives included): naive == sliding == brute")

    # 3. operation counts
    print("n        k        naive_adds      sliding_ops")
    for n, k in [(1000, 10), (1000, 100), (1000, 500), (10000, 5000), (100000, 50000)]:
        arr = [rng.randint(-9, 9) for _ in range(n)]
        # count with formula check against the instrumented functions on smaller n
        if n <= 10000:
            b1, o1 = max_sum_naive(arr, k)
            b2, o2 = max_sum_sliding(arr, k)
            assert b1 == b2
        else:
            b2, o2 = max_sum_sliding(arr, k)
            o1 = (n - k + 1) * (k - 1)
        assert o1 == (n - k + 1) * (k - 1)
        assert o2 == (k - 1) + 2 * (n - k)
        print(f"{n:<8} {k:<8} {o1:<15} {o2}")

    # 4. edge cases
    assert max_sum_naive([7], 1) == (7, 0) and max_sum_sliding([7], 1) == (7, 0)
    for bad in (0, -1, 4):
        for f in (max_sum_naive, max_sum_sliding):
            try:
                f([1, 2, 3], bad)
                raise SystemExit("expected ValueError")
            except ValueError:
                pass
    assert max_sum_sliding([-5, -2, -9, -1], 2)[0] == -7   # all negative still OK
    print("edge cases ok (k=1, k=0, k<0, k>n raise; all-negative works)")

    # 5. Python itertools recipe agrees (not an optimization: sum() per window is O(k))
    assert max(sum(w) for w in sliding_window(a, 3)) == 9
    assert list(sliding_window("ABCDEFG", 3)) == [tuple(x) for x in ("ABC","BCD","CDE","DEF","EFG")]
    print("itertools-docs recipe sliding_window reproduces windows ABC..EFG")

    # 6. float drift: sliding with floats may differ from recompute
    f = [0.1] * 3 + [1e16] + [0.1] * 6
    k = 3
    d_naive = min(sum(f[i:i + k]) for i in range(len(f) - k + 1))
    d_slide_min = None
    s_ = sum(f[:k]); mn = s_
    for i in range(k, len(f)):
        s_ += f[i]; s_ -= f[i - k]; mn = min(mn, s_)
    print("float case (min window sum): recompute", d_naive, "| sliding", mn, "| equal:", d_naive == mn)
    # integers never drift
    big = [10**18, 1, -10**18, 1, 1, 1]
    assert max_sum_sliding(big, 3)[0] == brute(big, 3)
    print("int case exact")

    # 7. window max is NOT add/subtract: subtracting does not work for max
    m = [5, 1, 1, 1]
    # naive reasoning "new max = old max with outgoing removed" has no inverse:
    # after 5 leaves, you cannot tell the new max from old max alone.
    assert max(m[1:4]) == 1 and max(m[0:3]) == 5
    print("window max needs different state (e.g. deque), not subtract")
    # 7b. counter-pair: same old max (5), same leaving number (5), same new number (1),
    # but different new max -> new max cannot be a function of (old max, leaving, new) alone
    p, q = [5, 1, 1, 1], [5, 4, 1, 1]
    assert max(p[0:3]) == max(q[0:3]) == 5
    assert p[0] == q[0] == 5 and p[3] == q[3] == 1
    assert max(p[1:4]) == 1 and max(q[1:4]) == 4
    print("counter-pair k=3: [5,1,1,1] -> new max 1 | [5,4,1,1] -> new max 4 (same old max 5, same out 5, same in 1)")
