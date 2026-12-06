"""ALG-06 fact-check: kiem nhip 5 (j = 0 dat trong vong ngoai) va cac so nhip 7-8.
Chi dung thu vien chuan. Dem so lan chay than vong trong (ops), khong do giay."""
import math, platform, re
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
# Ban nhip 5: CHI chuyen dong "j = 0" vao trong vong for i
B_RESET_SRC = """\
def b_reset(n):
  ops = 0
  for i in range(n):
    j = 0
    while j < n and j <= i:
      j += 1
      ops += 1
  return ops
"""
# Ban reset bo dieu kien j <= i (de xem khong phu thuoc dieu kien do)
B_RESET_FULL_SRC = """\
def b_reset_full(n):
  ops = 0
  for i in range(n):
    j = 0
    while j < n:
      j += 1
      ops += 1
  return ops
"""
for s in (B_SRC, B_RESET_SRC, B_RESET_FULL_SRC):
    for line in s.splitlines():
        assert len(line) <= 27, line
        assert all(32 <= ord(c) < 127 for c in line), line
ns = {}
for s in (B_SRC, B_RESET_SRC, B_RESET_FULL_SRC):
    exec(s, ns)
b, br, brf = ns["b"], ns["b_reset"], ns["b_reset_full"]
# khac biet duy nhat so voi B: vi tri dong "j = 0"
d = [l for l in B_RESET_SRC.splitlines() if l not in B_SRC.splitlines()]
print("dong khac B:", d)

for n in range(0, 400):
    assert b(n) == n
    assert br(n) == n * (n + 1) // 2, n      # 1+2+...+n
    assert brf(n) == n * n, n
    # moi vong ngoai i: vong trong chay dung i+1 lan (i < n)
for n in (10, 100, 1000):
    print("n=%5d  B=%6d  b_reset=%8d  b_reset_full=%8d" % (n, b(n), br(n), brf(n)))
assert br(200) / br(100) > 3.9 and brf(200) == 4 * brf(100)
print("b_reset(200)/b_reset(100) = %.4f" % (br(200) / br(100)))
print("b_reset(n)/n^2 n=1000: %.4f" % (br(1000) / 1000**2))

# nhip 7: so nhan doi n*ceil(log2 n); heuristic gap doi n
def log_inner(n):
    ops = 0
    for i in range(n):
        j = 1
        while j < n:
            j *= 2
            ops += 1
    return ops
for n in range(2, 600):
    assert log_inner(n) == n * math.ceil(math.log2(n)), n
    assert log_inner(n) == n * (n - 1).bit_length(), n
print("doubling: n*ceil(log2 n) dung voi moi 2<=n<600; 10,100,1000 ->",
      [log_inner(n) for n in (10, 100, 1000)])
print("heuristic gap doi n, n log n: 100->200: %d -> %d, ti le %.3f"
      % (log_inner(100), log_inner(200), log_inner(200) / log_inner(100)))
print("heuristic gap doi n, n log n: 1000->2000: ti le %.3f" % (log_inner(2000) / log_inner(1000)))
print("heuristic gap doi n, n(n-1)/2: 1000->2000: ti le %.3f" % ((2000*1999) / (1000*999)))
print("const 3: ", [3 * n for n in (10, 100, 1000)])
# nhip 6: 'ngan dan' hay 'dai dan'? so lan vong trong o moi i voi range(i)
print("range(i): so lan vong trong o i=0..5 =", [len(range(i)) for i in range(6)], "-> TANG dan, khong ngan dan")
print("range(i+1,n) (S2 2-SUM): n=6 o i=0..5 =", [len(range(i + 1, 6)) for i in range(6)], "-> ngan dan")
print("ALL ASSERTS PASSED")
