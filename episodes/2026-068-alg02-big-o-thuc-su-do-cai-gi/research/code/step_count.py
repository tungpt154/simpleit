"""ALG-02 - Big O thuc su do cai gi?  Dem BUOC (khong do giay).

Hai ham GIA DINH:
  a(n): lam 100 * n buoc  (O(n))
  b(n): lam n * n buoc    (O(n^2))
Ham `count_*` chay vong lap that va dem so lan lap; ham `steps_*` la cong thuc.
Assert chung to hai cai khop nhau, roi in bang so lieu dung tren man hinh.
Python 3 (thu vien chuan).
"""
import math


def count_a(n):
    steps = 0
    for _ in range(n):
        for _ in range(100):
            steps += 1
    return steps


def count_b(n):
    steps = 0
    for _ in range(n):
        for _ in range(n):
            steps += 1
    return steps


def steps_a(n):
    return 100 * n


def steps_b(n):
    return n * n


# 1) cong thuc khop voi so buoc dem that
for n in (1, 7, 10, 100, 250):
    assert count_a(n) == steps_a(n)
    assert count_b(n) == steps_b(n)
assert count_a(1000) == 100_000
assert count_b(1000) == 1_000_000

# 2) bang so lieu cua video
print("n      a(n)=100*n   b(n)=n*n")
table = {}
for n in (10, 100, 1000):
    table[n] = (steps_a(n), steps_b(n))
    print(f"{n:<6} {steps_a(n):<12} {steps_b(n)}")
assert table[10] == (1000, 100)          # n nho: b it buoc hon
assert table[100] == (10000, 10000)      # bang nhau
assert table[1000] == (100000, 1000000)  # n lon: a it buoc hon

# 3) diem giao nhau
below = [n for n in range(1, 2001) if steps_b(n) < steps_a(n)]
equal = [n for n in range(1, 2001) if steps_b(n) == steps_a(n)]
above = [n for n in range(1, 2001) if steps_b(n) > steps_a(n)]
print("b it buoc hon a khi n =", below[0], "..", below[-1])
print("b bang a khi n =", equal)
print("b nhieu buoc hon a khi n >=", above[0])
assert below == list(range(1, 100))
assert equal == [100]
assert above == list(range(101, 2001))

# 4) ti le b/a tang theo n (khi n lon, hang tang nhanh hon thang)
for n in (10, 100, 1000, 10000):
    print(f"n={n:<6} b/a = {steps_b(n) / steps_a(n):g}")
assert steps_b(10000) / steps_a(10000) == 100

# 5) bo hang so va so hang bac thap: 3n^2 + 5n + 7 la O(n^2)
def f(n):
    return 3 * n * n + 5 * n + 7


# c = 15, n0 = 1 (3+5+7 = 15): f(n) <= 15 * n^2 voi moi n >= 1
assert all(f(n) <= 15 * n * n for n in range(1, 20001))
# c = 4: tim n0 nho nhat sao cho f(n) <= 4 * n^2 tu do tro di
c = 4
ok = [f(n) <= c * n * n for n in range(1, 20001)]
n0 = next(i + 1 for i in range(len(ok)) if all(ok[i:]))
print("f(n)=3n^2+5n+7: voi c=4, n0 nho nhat =", n0)
assert n0 == 7
# ti so f(n)/n^2 tien dan ve 3 (hang so nhan)
print("f(n)/n^2 tai n=10^6:", f(10**6) / 10**12)
assert abs(f(10**6) / 10**12 - 3) < 1e-5

# 6) thu tu tang thuong gap tai n = 1000
n = 1000
row = {
    "1": 1,
    "log2 n": math.log2(n),
    "n": n,
    "n log2 n": n * math.log2(n),
    "n^2": n ** 2,
}
two_n = 2 ** n
for k, v in row.items():
    print(f"{k:>9} = {v:,.2f}")
print("      2^n = %.3fe%d (%d chu so)" % (two_n / 10 ** (len(str(two_n)) - 1), len(str(two_n)) - 1, len(str(two_n))))
vals = list(row.values()) + [two_n]
assert vals == sorted(vals)
assert round(math.log2(1000), 2) == 9.97
assert len(str(two_n)) == 302  # 2^1000 ~ 1.07 * 10^301

print("all asserts passed")
