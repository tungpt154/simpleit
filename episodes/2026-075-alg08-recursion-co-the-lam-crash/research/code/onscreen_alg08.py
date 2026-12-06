"""ALG-08: recursion va RecursionError. Moi so cua video do file nay tinh va assert.
Khong do giay. Chay: python3 onscreen_alg08.py > output.txt"""
import platform
import sys

# ---- Code tren man hinh (ASCII, <= 27 ky tu/dong) ----
SNIPPET_OK = """def total(n):
    if n == 0:
        return 0
    return n + total(n - 1)
"""
SNIPPET_BAD = """def total(n):
    return n + total(n - 1)
"""
SNIPPET_LOOP = """def total(n):
    s = 0
    while n > 0:
        s += n
        n -= 1
    return s
"""
SNIPPET_TAIL = """def total(n, a=0):
    if n == 0:
        return a
    return total(n-1, a+n)
"""

for name, s in [("OK", SNIPPET_OK), ("BAD", SNIPPET_BAD), ("LOOP", SNIPPET_LOOP), ("TAIL", SNIPPET_TAIL)]:
    for line in s.splitlines():
        assert all(32 <= ord(c) < 127 for c in line), (name, line)
        assert len(line) <= 27, (name, line, len(line))


def load(src):
    ns = {}
    exec(src, ns)
    return ns["total"]


def tri(n):
    return n * (n + 1) // 2


total_ok = load(SNIPPET_OK)
total_bad = load(SNIPPET_BAD)
total_loop = load(SNIPPET_LOOP)
total_tail = load(SNIPPET_TAIL)

print("[ENV] Python", platform.python_version(), platform.python_implementation(), platform.system(), platform.machine())

# A. gioi han mac dinh
limit = sys.getrecursionlimit()
print("[A] sys.getrecursionlimit() =", limit)
assert limit == 1000

# B. dung: total(10) = 55; total(100) = 5050
assert total_ok(10) == tri(10) == 55
assert total_ok(100) == tri(100) == 5050
print("[B] total(10) =", total_ok(10), "| total(100) =", total_ok(100))

# C. thieu dieu kien dung -> RecursionError
try:
    total_bad(10)
    raise AssertionError("phai nem RecursionError")
except RecursionError as e:
    msg = str(e)
    print("[C] total_bad(10) -> RecursionError:", msg)
    print("[C] issubclass(RecursionError, RuntimeError) =", issubclass(RecursionError, RuntimeError))
    assert "recursion" in msg.lower()
    assert issubclass(RecursionError, RuntimeError)

# D. dung dieu kien dung nhung qua sau
try:
    total_ok(100000)
    raise AssertionError("phai nem RecursionError")
except RecursionError as e:
    print("[D] total(100000) co dieu kien dung nhung van -> RecursionError:", e)

# E. do sau lon nhat chay duoc tu muc module (phu thuoc phien ban/noi goi, chi de tham khao)
def max_ok_n():
    lo, hi = 0, 5000
    while lo < hi:
        mid = (lo + hi + 1) // 2
        try:
            total_ok(mid)
            lo = mid
        except RecursionError:
            hi = mid - 1
    return lo

mx = max_ok_n()
print("[E] n lon nhat total(n) chay duoc khi goi tu ham max_ok_n (tham khao; phu thuoc phien ban va so frame da dung):", mx)
assert 900 <= mx < 1000
assert total_ok(mx) == tri(mx)
# Gioi han tinh bang so frame da dung (ke ca frame cua max_ok_n), nen mx chi la tham khao.

# F. vong lap: cung ket qua, khong gioi han do sau
assert total_loop(100) == 5050
assert total_loop(100000) == tri(100000) == 5000050000
print("[F] vong lap total(100000) =", total_loop(100000))

# G. bien the 'tail' van loi (Python khong toi uu tail call)
assert total_tail(100) == 5050
try:
    total_tail(100000)
    raise AssertionError("phai nem RecursionError")
except RecursionError as e:
    print("[G] bien the tail total(100000, 0) -> RecursionError:", e)

# H. setrecursionlimit: dua moi, de thay gioi han la cai dat cua Python (khong khuyen khich)
old = sys.getrecursionlimit()
sys.setrecursionlimit(3000)
assert sys.getrecursionlimit() == 3000
assert total_ok(2500) == tri(2500)
print("[H] limit=3000: total(2500) =", total_ok(2500))
sys.setrecursionlimit(old)
assert sys.getrecursionlimit() == 1000
try:
    sys.setrecursionlimit(5)  # qua thap so voi do sau hien tai -> RecursionError (docs 3.5.1+)
except RecursionError:
    print("[H] setrecursionlimit(5) o do sau hien tai -> RecursionError (khop docs)")
    sys.setrecursionlimit(old)
else:
    sys.setrecursionlimit(old)
    print("[H] setrecursionlimit(5) khong loi o muc module (do sau hien tai nho); ghi nhan")

# I. thay bang stack tuong minh (list) - cung ket qua, khong de quy
def total_stack(n):
    stack, s = [n], 0
    while stack:
        k = stack.pop()
        if k > 0:
            s += k
            stack.append(k - 1)
    return s
assert total_stack(100000) == tri(100000)
print("[I] stack tuong minh total(100000) =", total_stack(100000))
print("OK: moi assert dat")
