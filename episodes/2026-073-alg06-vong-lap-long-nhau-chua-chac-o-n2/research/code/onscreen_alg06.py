"""ALG-06 - dem so phep toan cua cac vong lap long nhau. Chi dung thu vien chuan.
Dinh nghia: 1 "phep toan" = 1 lan chay than vong trong (bien dem ops tang 1).
Khong do giay. Moi so cua video do file nay tinh va assert."""
import math
import platform
import sys

# ---- Code TREN MAN HINH (ASCII, <= 27 ky tu/dong) ---------------------
A_SRC = """\
def a(n):
  ops = 0
  for i in range(n):
    for j in range(n):
      ops += 1
  return ops
"""
B_SRC = """\
def b(n):
  ops = 0
  j = 0
  for i in range(n):
    while j < n and j <= i:
      j += 1
      ops += 1
  return ops
"""
# b: hai vong long nhau, nhung j chi tang, khong bao gio ve 0.

for src in (A_SRC, B_SRC):
    for line in src.splitlines():
        assert len(line) <= 27, line
        assert all(32 <= ord(c) < 127 for c in line), line

ns = {}
exec(A_SRC, ns)
exec(B_SRC, ns)
a, b = ns["a"], ns["b"]

# ---- Cac bien the khac (de scriptwriter chon) -------------------------
def const_inner(n, k=3):      # vong trong chay hang so k lan
    ops = 0
    for i in range(n):
        for j in range(k):
            ops += 1
    return ops

def tri_inner(n):             # vong trong chay i lan: 0+1+...+(n-1)
    ops = 0
    for i in range(n):
        for j in range(i):
            ops += 1
    return ops

def log_inner(n):             # vong trong nhan doi: 1,2,4,... < n
    ops = 0
    for i in range(n):
        j = 1
        while j < n:
            j *= 2
            ops += 1
    return ops

def two_pointer(n, k=5):      # a = 0..n-1 da sap xep; dem buoc con tro j
    arr = list(range(n))
    j = 0
    inner = 0
    for i in range(n):
        while j < n and arr[j] - arr[i] <= k:
            j += 1
            inner += 1
    return inner

def counter_flips(n):         # Erickson: tang bo dem nhi phan n lan, dem so bit doi
    bits = [0] * (n.bit_length() + 2)
    flips = 0
    for _ in range(n):
        i = 0
        while bits[i] == 1:
            bits[i] = 0
            i += 1
            flips += 1
        bits[i] = 1
        flips += 1
    return flips

SIZES = [10, 100, 1000]
rows = {}
for n in SIZES:
    ra, rb = a(n), b(n)
    assert ra == n * n
    assert rb == n                         # j di tu 0 den n: dung n buoc
    assert const_inner(n) == 3 * n
    assert tri_inner(n) == n * (n - 1) // 2
    assert log_inner(n) == n * math.ceil(math.log2(n))
    assert two_pointer(n) <= n
    assert counter_flips(n) == 2 * n - bin(n).count("1")
    assert counter_flips(n) < 2 * n
    rows[n] = (ra, rb)

# tong 0+1+...+(n-1) = n(n-1)/2 voi nhieu n (kiem cong thuc)
for n in range(0, 300):
    assert tri_inner(n) == n * (n - 1) // 2
# ty le khi gap doi n: n^2 gap 4, tuyen tinh gap 2
assert a(200) == 4 * a(100) and b(200) == 2 * b(100)
assert tri_inner(2000) / tri_inner(1000) > 3.99
# bo dem nhi phan: moi lan tang co the doi toi ~log2(n) bit, nhung tong < 2n
n = 1024
worst_single = n.bit_length()
assert counter_flips(n) == 2 * n - 1 and counter_flips(n) < n * worst_single

print("Python", platform.python_version(), platform.platform())
print("A: for i / for j in range(n)          -> ops = n*n")
print("B: for i / while j<n and j<=i (j only grows) -> ops = n")
print("%8s %12s %8s" % ("n", "A", "B"))
for n in SIZES:
    print("%8d %12d %8d" % (n, rows[n][0], rows[n][1]))
print()
print("Bien the khac (ops):")
print("%8s %10s %10s %12s %12s %10s %12s" % ("n", "inner=3", "tri", "doubling", "n*ceil(lg n)", "2ptr(k=5)", "ctr flips"))
for n in SIZES:
    print("%8d %10d %10d %12d %12d %10d %12d" % (
        n, const_inner(n), tri_inner(n), log_inner(n), n * math.ceil(math.log2(n)),
        two_pointer(n), counter_flips(n)))
print()
print("tri_inner(n) == n*(n-1)/2 voi moi n < 300: OK")
print("a(200)/a(100) =", a(200) // a(100), "; b(200)/b(100) =", b(200) // b(100))
print("counter n=1024: flips =", counter_flips(1024), "= 2n-1; n*bit_length =", 1024 * 11)
print("ALL ASSERTS PASSED")
