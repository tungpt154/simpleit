"""ALG-18 Bloom filter demo. All data is HYPOTHETICAL (made-up usernames). ASCII only."""
import hashlib
import math


class Bloom:
    def __init__(self, m, k):
        self.m, self.k = m, k
        self.bits = bytearray(m)  # one byte per bit, simple

    def _idx(self, item):
        # k positions from k salted SHA-256 digests (deterministic across runs)
        for i in range(self.k):
            d = hashlib.sha256((str(i) + ":" + item).encode()).digest()
            yield int.from_bytes(d[:8], "big") % self.m

    def add(self, item):
        for p in self._idx(item):
            self.bits[p] = 1

    def might_contain(self, item):
        return all(self.bits[p] for p in self._idx(item))


def measure(n, m, k, trials):
    b = Bloom(m, k)
    members = ["user%d" % i for i in range(n)]
    for u in members:
        b.add(u)
    # 1) no false negatives (nothing deleted)
    fn = sum(1 for u in members if not b.might_contain(u))
    assert fn == 0
    # 2) false positives on strangers
    fp = sum(1 for i in range(trials) if b.might_contain("guest%d" % i))
    ones = sum(b.bits)
    return fn, fp / trials, ones / m


if __name__ == "__main__":
    # Tiny demo: m=16 bits, k=3, 3 items
    t = Bloom(16, 3)
    for w in ["an", "binh", "chi"]:
        t.add(w)
    print("tiny: bits =", "".join(map(str, t.bits)))
    for w in ["an", "dung"]:
        print("tiny: %-5s -> %s" % (w, "maybe" if t.might_contain(w) else "definitely not"))
    assert t.might_contain("an") and t.might_contain("binh") and t.might_contain("chi")

    n, trials = 1000, 100000
    print("n=%d items, %d never-added queries (hypothetical data)" % (n, trials))
    print("bits/item  m      k  theory_fp  measured_fp  fraction_of_1_bits  false_neg")
    results = {}
    for bpi in (4, 8, 10, 16):
        m = bpi * n
        k = max(1, round(math.log(2) * m / n))
        fn, fp, ones = measure(n, m, k, trials)
        theory = (1 - math.exp(-k * n / m)) ** k
        results[bpi] = (fp, theory)
        print("%-10d %-6d %-2d %-10.4f %-12.4f %-19.3f %d" % (bpi, m, k, theory, fp, ones, fn))
        assert abs(fp - theory) < 0.3 * theory + 0.002  # empirical close to textbook formula
    # more memory => fewer false positives
    assert results[4][0] > results[8][0] > results[10][0] > results[16][0]
    # deletion by clearing bits breaks the filter (false negative appears)
    b = Bloom(8 * n, 6)
    for i in range(n):
        b.add("user%d" % i)
    for p in b._idx("user0"):
        b.bits[p] = 0  # naive "delete"
    broken = sum(1 for i in range(1, n) if not b.might_contain("user%d" % i))
    print("after clearing bits of user0: other real members now reported 'definitely not':", broken)
    assert not b.might_contain("user0")
    assert broken >= 1
    print("ALL ASSERTS PASSED")
