"""ALG-09 - dem so phep so sanh (khong do giay). Chi thu vien chuan. ASCII.
Quy uoc: moi lan hoi 'a < b' giua hai phan tu = 1 phep so sanh (ca ba thuat toan)."""
import math, platform, random, sys

# ---- Code tren man hinh (ASCII, <= 27 ky tu/dong) ----
SNIPPET = '''\
def insertion(a):
    n = 0
    for i in range(1, len(a)):
        j = i
        while j > 0:
            n += 1
            if a[j-1] <= a[j]:
                break
            a[j-1], a[j] = a[j], a[j-1]
            j -= 1
    return n
'''
ns = {}
exec(SNIPPET, ns)
insertion = ns["insertion"]   # <= a[j-1] <= a[j] : 1 so sanh moi lan; on dinh

def merge_sort(a):
    """Top-down mergesort, tra ve (list da sap xep, so so sanh)."""
    if len(a) <= 1:
        return list(a), 0
    mid = len(a) // 2
    l, cl = merge_sort(a[:mid])
    r, cr = merge_sort(a[mid:])
    out, i, j, c = [], 0, 0, cl + cr
    while i < len(l) and j < len(r):
        c += 1
        if r[j] < l[i]:
            out.append(r[j]); j += 1
        else:
            out.append(l[i]); i += 1
    out.extend(l[i:]); out.extend(r[j:])
    return out, c

def binary_insertion(a):
    """Insertion sort tim cho bang chia doi (kieu bisect_right); tra ve so so sanh."""
    c = 0
    for i in range(1, len(a)):
        x = a[i]; lo, hi = 0, i
        while lo < hi:
            mid = (lo + hi) // 2
            c += 1
            if x < a[mid]:
                hi = mid
            else:
                lo = mid + 1
        a[lo + 1:i + 1] = a[lo:i]
        a[lo] = x
    return c

class Cnt:
    """Boc gia tri de dem so lan __lt__ ma sorted() cua Python goi."""
    n = 0
    __slots__ = ("v",)
    def __init__(self, v): self.v = v
    def __lt__(self, o):
        Cnt.n += 1
        return self.v < o.v

def timsort_count(a):
    Cnt.n = 0
    out = sorted(Cnt(v) for v in a)
    assert [x.v for x in out] == sorted(a)
    return Cnt.n

def data(kind, n, seed=1):
    rnd = random.Random(seed)
    a = list(range(n))
    if kind == "sorted": return a
    if kind == "reversed": return a[::-1]
    if kind == "random":
        rnd.shuffle(a); return a
    if kind == "nearly":   # da sap xep, doi cho 1% cap (it nhat 1 cap) o vi tri ngau nhien
        for _ in range(max(1, n // 100)):
            i = rnd.randrange(n - 1); a[i], a[i + 1] = a[i + 1], a[i]
        return a
    raise ValueError(kind)

def inversions(a):
    return sum(1 for i in range(len(a)) for j in range(i + 1, len(a)) if a[i] > a[j])

def run_all(a):
    exp = sorted(a)
    b = list(a); ci = insertion(b); assert b == exp
    s, cm = merge_sort(a); assert s == exp
    b = list(a); cb = binary_insertion(b); assert b == exp
    ct = timsort_count(a)
    return ci, cm, cb, ct

if __name__ == "__main__":
    print("Python", sys.version.split()[0], platform.platform())
    # A. Cong thuc so sanh insertion sort tren dau vao cuc doan
    for n in (2, 10, 100, 1000):
        assert insertion(list(range(n))) == n - 1                 # tot nhat: n-1 [algs4]
        assert insertion(list(range(n))[::-1]) == n * (n - 1) // 2  # xau nhat dao nguoc
    print("A. insertion: da sap xep n-1; dao nguoc n(n-1)/2  (n=2,10,100,1000 OK)")
    # B. So so sanh <= inversions + (n-1) ; so doi cho == inversions
    for seed in range(20):
        a = data("random", 60, seed)
        inv = inversions(a)
        c = insertion(list(a))
        assert inv <= c <= inv + len(a) - 1
    print("B. so sanh insertion nam trong [inv, inv + n - 1]  (20 mang ngau nhien n=60 OK)")
    # C. Bang so sanh
    print("\nC. So phep so sanh (insertion | merge | binary-insertion | sorted() cua Python)")
    print("%-9s %6s %10s %8s %8s %8s %10s" % ("kieu", "n", "insertion", "merge", "bin-ins", "sorted()", "n*lg(n)"))
    table = {}
    for kind in ("random", "sorted", "nearly", "reversed"):
        for n in (4, 8, 16, 32, 64, 100, 1000):
            a = data(kind, n)
            r = run_all(a)
            table[(kind, n)] = r
            print("%-9s %6d %10d %8d %8d %8d %10.0f" % ((kind, n) + r + (n * math.log2(n),)))
    # D. Khang dinh duoc assert
    # D1. da sap xep: insertion = n-1, merge >= (1/2) n lg n  (algs4: giua 1/2 N lg N va N lg N)
    for n in (8, 16, 32, 64, 100, 1000):
        ci, cm, cb, ct = table[("sorted", n)]
        assert ci == n - 1
        assert cm <= n * math.ceil(math.log2(n))
        if n & (n - 1) == 0:   # n la luy thua cua 2: can duoi 1/2 n lg n dung
            assert cm >= 0.5 * n * math.log2(n)
        assert ct == n - 1            # timsort: 'as few as N-1' [listsort.txt]
    # D2. merge sort: <= n*ceil(lg n) moi n; voi n = 2^k: trong [1/2 n lg n, n lg n] (algs4)
    for (kind, n), (ci, cm, cb, ct) in table.items():
        assert cm <= n * math.ceil(math.log2(n)), (kind, n, cm)
        if n & (n - 1) == 0:
            assert 0.5 * n * math.log2(n) <= cm <= n * math.log2(n), (kind, n, cm)
    # D3. dao nguoc: insertion n(n-1)/2 ; ngau nhien n lon: insertion ~ n^2/4 (trong +-10%)
    for n in (100, 1000):
        assert table[("reversed", n)][0] == n * (n - 1) // 2
    r1000 = table[("random", 1000)][0]
    assert 0.9 * (1000 ** 2 / 4) <= r1000 <= 1.1 * (1000 ** 2 / 4), r1000
    # D4. n=1000: ngau nhien, insertion >> merge ; gan sap xep (1% doi cho), insertion < merge
    assert table[("random", 1000)][0] > 10 * table[("random", 1000)][1]
    assert table[("nearly", 1000)][0] < table[("nearly", 1000)][1]
    # D5. Voi n NHO, theo SO SO SANH, merge KHONG hon insertion tren du lieu ngau nhien? (xem ket qua duoi)
    print("\nD. Ngau nhien, nhieu hat giong (seed 0..199): trung binh so sanh, insertion vs merge")
    avg = {}
    for n in (2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 32):
        ti = tm = 0
        for seed in range(200):
            a = data("random", n, seed)
            ti += insertion(list(a)); tm += merge_sort(a)[1]
        avg[n] = (ti / 200, tm / 200)
        print("  n=%3d  insertion %8.3f   merge %8.3f   %s" % (n, avg[n][0], avg[n][1],
              "insertion it hon" if avg[n][0] < avg[n][1] else ("bang" if avg[n][0] == avg[n][1] else "merge it hon")))
    # E. Du lieu gan sap xep: n = 1000, 1 cap doi cho (khong random)
    a = list(range(1000)); a[500], a[501] = a[501], a[500]
    ci, cm, cb, ct = run_all(a)
    assert inversions(a) == 1
    print("\nE. n=1000, dung 1 cap ke nhau bi doi cho (1 inversion): insertion %d, merge %d, bin-ins %d, sorted() %d" % (ci, cm, cb, ct))
    assert ci <= 1 + 999 and ci < cm
    # F. Binary insertion: so so sanh gan merge sort nhung van di chuyen O(n^2) (chi dem so sanh o day)
    print("\nF. binary insertion (tim vi tri bang chia doi) van la insertion sort: so sanh it, nhung dich chuyen phan tu van ~ n^2/4 (khong dem o day)")
    print("ALL ASSERTS PASSED")
