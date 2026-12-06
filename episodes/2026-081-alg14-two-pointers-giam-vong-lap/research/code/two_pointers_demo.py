"""ALG-14 research demo: two-sum tren mang da sap xep. Du lieu la vi du gia dinh."""
import random


def brute(a, t):
    """Vong lap long nhau; tra ve (i, j, so_cap_da_xet)."""
    cnt = 0
    for i in range(len(a)):
        for j in range(i + 1, len(a)):
            cnt += 1
            if a[i] + a[j] == t:
                return i, j, cnt
    return None, None, cnt


def two_ptr(a, t):
    """a da sap xep tang dan; tra ve (i, j, so_buoc)."""
    i, j, steps = 0, len(a) - 1, 0
    while i < j:
        steps += 1
        s = a[i] + a[j]
        if s == t:
            return i, j, steps
        if s < t:
            i += 1
        else:
            j -= 1
    return None, None, steps


def exists_brute(a, t):
    return brute(a, t)[0] is not None


def exists_tp(a, t):
    return two_ptr(a, t)[0] is not None


# 1) vi du nho
a = [1, 3, 4, 6, 8, 11, 15]
print("a =", a, "target = 10")
print("brute   :", brute(a, 10))
print("twoptr  :", two_ptr(a, 10))
assert two_ptr(a, 10)[:2] == (2, 3) and a[2] + a[3] == 10
assert two_ptr(a, 100)[:2] == (None, None)

# 2) truong hop khong co cap: dem so buoc
n = 1000
b = list(range(0, 2 * n, 2))      # toan so chan
t = 1                              # tong 2 so chan khong the le
_, _, c_b = brute(b, t)
_, _, c_t = two_ptr(b, t)
print("n=%d khong co cap: brute %d cap, twoptr %d buoc" % (n, c_b, c_t))
assert c_b == n * (n - 1) // 2 == 499500
assert c_t <= n - 1

# 3) kiem tra ngau nhien: ket qua ton tai/khong ton tai giong nhau
random.seed(14)
for _ in range(20000):
    m = random.randint(0, 12)
    arr = sorted(random.randint(-10, 10) for _ in range(m))
    tg = random.randint(-20, 20)
    e1, e2 = exists_brute(arr, tg), exists_tp(arr, tg)
    assert e1 == e2, (arr, tg)
    i, j, _ = two_ptr(arr, tg)
    if i is not None:
        assert i < j and arr[i] + arr[j] == tg
    assert two_ptr(arr, tg)[2] <= max(m - 1, 0)
print("random 20000 case: brute == twoptr, steps <= n-1")

# 4) dieu kien sap xep: tren mang CHUA sap xep, two pointers co the bo sot
u = [1, 3, 4, 8, 6]
print("unsorted", u, "target 12: brute", exists_brute(u, 12), "twoptr", exists_tp(u, 12))
assert exists_brute(u, 12) is True and exists_tp(u, 12) is False
assert exists_tp(sorted(u), 12) is True

# 5) co trung lap va gia tri am
d = [-3, -3, 0, 5, 5]
assert two_ptr(d, 10)[:2] == (3, 4)
assert two_ptr(d, -6)[:2] == (0, 1)
assert two_ptr([5], 10)[:2] == (None, None) and two_ptr([], 0)[:2] == (None, None)

# 6) dem phep so sanh/cap theo n (trung binh khong cap)
for n in (10, 100, 1000, 10000):
    b = list(range(0, 2 * n, 2))
    print("n=%6d  brute pairs=%10d  twoptr steps=%6d" % (n, n * (n - 1) // 2, two_ptr(b, 1)[2]))
print("ALL OK")
