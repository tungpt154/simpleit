"""ALG-03 - MOI chuoi so tren man hinh do code tinh, co assert. Chi dung thu vien chuan.
Chay: python3 onscreen_alg03.py > output.txt
Dinh nghia "lan so sanh" (dung thong nhat o ca hai thuat toan): moi lan DOC mot phan tu a[i]
va doi chieu no voi x (bang / nho hon / lon hon) tinh la 1 lan so sanh.
Nguon ly thuyet: Sedgewick-Wayne Algorithms 4e, Proposition B (<= lg N + 1 compares), S2 trong sources.md."""
import bisect, math, platform, sys

# ---- code hien tren man hinh (ASCII, moi dong <= 27 ky tu) ----
SNIPPET = """def find(a, x):
  low, high = 0, len(a) - 1
  while low <= high:
    mid = (low + high) // 2
    if a[mid] == x:
      return mid
    if a[mid] < x:
      low = mid + 1
    else:
      high = mid - 1
  return -1"""
assert all(len(l) <= 27 and all(ord(c) < 128 for c in l) for l in SNIPPET.split("\n"))
ns = {}
exec(SNIPPET, ns)
find = ns["find"]

# ---- ban dem so lan so sanh (cung logic, them bo dem) ----
def seq_count(a, x):
    c = 0
    for i, v in enumerate(a):
        c += 1
        if v == x:
            return i, c
    return -1, c

def bin_count(a, x, trace=None):
    low, high, c = 0, len(a) - 1, 0
    while low <= high:
        mid = (low + high) // 2
        c += 1
        if trace is not None:
            trace.append((c, low, high, mid, a[mid]))
        if a[mid] == x:
            return mid, c
        if a[mid] < x:
            low = mid + 1
        else:
            high = mid - 1
    return -1, c

def worst(n):
    """so lan so sanh toi da cua binary search tren n phan tu: vet can moi dich tim thay va moi
    khoang 'khong tim thay' (gia tri le va ngoai doan), tren mang 0,2,4,..."""
    a = list(range(0, 2 * n, 2))
    m = 0
    for x in range(-1, 2 * n + 1):
        i, c = bin_count(a, x)
        assert (i == -1) == (x % 2 == 1 or x < 0 or x >= 2 * n)
        if i != -1:
            assert a[i] == x
        m = max(m, c)
    return m

print("# ALG-03 output (moi so tren man hinh lay tu day)")
print("python", platform.python_version(), platform.system(), platform.machine())

# ---- 1. n = 16 ----
n = 16
a16 = [3 * i + 2 for i in range(n)]            # 2,5,8,...,47 (da sap xep)
assert a16 == sorted(a16) and len(a16) == 16
print("\n[A] n = 16, mang:", " ".join(map(str, a16)))
tr = []
x = 38
i, c = bin_count(a16, x, tr)
assert i == a16.index(x) == 12 and c == 4
assert find(a16, x) == i
print(f"tim x = {x}")
for k, low, high, mid, v in tr:
    rel = "=" if v == x else ("<" if v < x else ">")
    print(f"  buoc {k}: low={low:2d} high={high:2d} mid={mid:2d} a[mid]={v:2d} {rel} {x}"
          + ("  -> tim thay" if v == x else ("  -> low = mid + 1" if v < x else "  -> high = mid - 1")))
    # moi buoc khoang con lai giam mot nua (chieu dai con lai sau buoc)
sizes = []
low, high = 0, 15
for k, _, _, mid, v in tr:
    sizes.append(high - low + 1)
    if v < x: low = mid + 1
    elif v > x: high = mid - 1
print("  do dai khoang can xet truoc moi buoc:", sizes)
assert sizes == [16, 8, 4, 1]    # 4 phan tu: mid = 13, 41 > 38 -> con 1 phan tu (khong luon la mot nua chinh xac)
si, sc = seq_count(a16, x)
assert si == 12 and sc == 13
print(f"  tim tuan tu cung x = {x}: {sc} lan so sanh (chi so {si})")

w_bin16, w_seq16 = worst(16), 16
assert w_bin16 == 5 == math.floor(math.log2(16)) + 1
assert max(seq_count(a16, v)[1] for v in a16 + [-1]) == 16 == w_seq16
# gia tri xau nhat cho binary search tren a16 (tim thay): bao nhieu phan tu can 5 buoc
cnt = {}
for v in a16:
    cnt.setdefault(bin_count(a16, v)[1], []).append(v)
print("  so phan tu tim thay sau 1,2,3,4,5 lan so sanh:", [len(cnt.get(k, [])) for k in range(1, 6)])
assert [len(cnt.get(k, [])) for k in range(1, 6)] == [1, 2, 4, 8, 1]
print(f"  n = 16: toi da tuan tu = {w_seq16}, toi da chia doi = {w_bin16}")

# ---- 2. n = 1.000.000 ----
N = 1_000_000
w_bin = worst(N)
assert w_bin == 20 == math.floor(math.log2(N)) + 1
assert 2 ** 19 < N < 2 ** 20 and 2 ** 20 == 1048576
aN = list(range(0, 2 * N, 2))
assert seq_count(aN, aN[-1])[1] == N and seq_count(aN, 1)[1] == N      # xau nhat: tim thay o cuoi / khong co
assert bin_count(aN, aN[-1])[1] <= 20 and bin_count(aN, 1)[1] <= 20
print(f"\n[B] n = {N:,}".replace(",", "."))
print(f"  tim tuan tu - xau nhat: {N:,} lan so sanh".replace(",", "."))
print(f"  chia doi - xau nhat (quet moi x): {w_bin} lan so sanh")
print(f"  log2({N:,}) = {math.log2(N):.4f} ; floor + 1 = {math.floor(math.log2(N)) + 1}".replace(",", "."))
print(f"  ty le {N:,} / {w_bin} = {N // w_bin:,}".replace(",", "."))
assert N // w_bin == 50000

# ---- 3. bang cac n (cung quy tac) ----
print("\n[C] n, toi da tuan tu, toi da chia doi (= floor(log2 n)+1; dong n = 10^9 chi theo cong thuc, khong quet)")
for k in (16, 1000, 1_000_000, 1_000_000_000):
    print(f"  {k:,}".replace(",", "."), k, math.floor(math.log2(k)) + 1 if k != 1_000_000_000 else 30)
assert math.floor(math.log2(1000)) + 1 == 10 and math.floor(math.log2(10**9)) + 1 == 30
for k in (1, 2, 3, 4, 7, 8, 15, 16, 17, 100, 1000):         # kiem tra cong thuc bang dem that
    assert worst(k) == math.floor(math.log2(k)) + 1, k
print("  (cong thuc floor(log2 n)+1 da doi chieu bang dem that voi n = 1,2,3,4,7,8,15,16,17,100,1000,1000000)")

# ---- 4. bisect (thu vien chuan) cho cung ket qua vi tri ----
for v in a16:
    assert bisect.bisect_left(a16, v) == a16.index(v)
assert bisect.bisect_left(a16, 38) == 12 and bisect.bisect_left(a16, 39) == 13 and bisect.bisect_right(a16, 38) == 13
print("\n[D] bisect_left(a16, 38) =", bisect.bisect_left(a16, 38), "; bisect_right(a16, 38) =", bisect.bisect_right(a16, 38),
      "; bisect_left(a16, 39) =", bisect.bisect_left(a16, 39))

# ---- 5. khong sap xep thi sai ----
bad = [8, 2, 14, 5, 11, 17, 20, 23]
miss = [v for v in bad if find(bad, v) != bad.index(v)]
assert miss != []
print("[E] mang khong sap xep", bad, "-> find bo sot:", miss)

# ---- 6. tran so nguyen 32 bit (mo phong; Python int khong tran) ----
def int32(v):
    v &= 0xFFFFFFFF
    return v - (1 << 32) if v >= 1 << 31 else v
lo_, hi_ = 2**30, 2**30 + 10
assert lo_ + hi_ > 2**31 - 1 and int32(lo_ + hi_) < 0 and (lo_ + hi_) // 2 > 0
assert int32(lo_ + (hi_ - lo_) // 2) == lo_ + 5
print(f"[F] mo phong int 32 bit: low={lo_} high={hi_} low+high={lo_+hi_} -> {int32(lo_+hi_)}; low+(high-low)//2 = {lo_+(hi_-lo_)//2}; 2^31-1 = {2**31-1}")
print("    Python int khong tran: (low+high)//2 =", (lo_ + hi_) // 2)
print("\nALL ASSERTS PASSED")
