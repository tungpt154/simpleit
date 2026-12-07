"""ALG-05 -- Hash map: moi so tren hinh do file nay tinh va assert.
Khong do giay. "So sanh" = moi lan so khoa trong bucket voi khoa can tim (k == key).
Chi dung thu vien chuan. Chay: python3 onscreen_alg05.py > output.txt
"""
import os
import platform
import subprocess
import sys
import tempfile

# ---------------------------------------------------------------- A. code tren man hinh
SNIPPET = '''\
M = 8
T = [[] for _ in range(M)]

def h(k):
  s = sum(map(ord, k))
  return s % M

def put(k, v):
  T[h(k)].append((k, v))

def get(k):
  for a, v in T[h(k)]:
    if a == k:
      return v
'''
assert all(ord(c) < 128 for c in SNIPPET)
assert max(len(l) for l in SNIPPET.splitlines()) <= 27, "dong qua dai"
print("[A] SNIPPET: %d dong, dong dai nhat %d ky tu" % (
    len(SNIPPET.splitlines()), max(len(l) for l in SNIPPET.splitlines())))

ns = {}
exec(SNIPPET, ns)  # chay that
KEYS = ["cat", "dog", "ant", "bee", "fox", "owl"]
for i, k in enumerate(KEYS):
    ns["put"](k, i)
for i, k in enumerate(KEYS):
    assert ns["get"](k) == i
assert ns["get"]("emu") is None  # khong co -> None

# ---------------------------------------------------------------- B. khoa -> hash -> bucket
M = 8
def h(key):
    return sum(map(ord, key)) % M

print("\n[B] khoa -> tong ma ky tu -> bucket (M = 8)")
buckets = {}
for k in KEYS:
    s = sum(map(ord, k))
    print("  %-4s sum=%d  bucket=%d" % (k, s, h(k)))
    buckets.setdefault(h(k), []).append(k)
    assert s % M == h(k)
print("  bucket -> khoa:", dict(sorted(buckets.items())))
collisions = {b: ks for b, ks in buckets.items() if len(ks) > 1}
print("  bucket co collision:", collisions)
assert collisions, "can it nhat 1 collision cho vi du"
# chuoi trong table khop voi buckets
for b in range(M):
    assert [k for k, _ in ns["T"][b]] == buckets.get(b, [])

def count_get(table, hf, key):
    """tra ve (gia tri, so lan so sanh k == key)"""
    cmp_ = 0
    for k, v in table[hf(key)]:
        cmp_ += 1
        if k == key:
            return v, cmp_
    return None, cmp_

print("  so so sanh khi tra tung khoa:")
tot = 0
for k in KEYS:
    v, c = count_get(ns["T"], h, k)
    assert v == KEYS.index(k)
    tot += c
    print("    get(%r): %d so sanh" % (k, c))
print("  tong %d, trung binh %.2f / khoa" % (tot, tot / len(KEYS)))
v, c = count_get(ns["T"], h, "emu")
print("  get('emu') (khong co): bucket %d, %d so sanh" % (h("emu"), c))
# chi can so sanh voi khoa CUNG bucket, khong phai toan bo 6 khoa
assert all(count_get(ns["T"], h, k)[1] <= len(buckets[h(k)]) for k in KEYS)
assert max(count_get(ns["T"], h, k)[1] for k in KEYS) < len(KEYS)

# ---------------------------------------------------------------- C. quy mo lon: 1.000 khoa
def poly(key, m):
    x = 0
    for ch in key:
        x = (x * 31 + ord(ch)) & 0xFFFFFFFF
    return x % m

def build(keys, m, hf):
    t = [[] for _ in range(m)]
    for i, k in enumerate(keys):
        t[hf(k, m)].append((k, i))
    return t

def stats(keys, m, hf):
    t = build(keys, m, hf)
    cmps = []
    for k in keys:
        v, c = count_get(t, lambda key: hf(key, m), k)
        assert v is not None
        cmps.append(c)
    longest = max(len(b) for b in t)
    return sum(cmps) / len(cmps), max(cmps), longest

N = 1000
keys = ["user%d" % i for i in range(N)]
print("\n[C] n = %d khoa 'user0'..'user999', hash tu viet (poly 31), dem so sanh khi tra moi khoa" % N)
rows = {}
for m in (8, 64, 512, 1024, 4096):
    avg, mx, longest = stats(keys, m, poly)
    rows[m] = (avg, mx, longest)
    print("  M=%-5d load factor n/M=%-8.3f TB so sanh=%-7.2f toi da=%-4d chuoi dai nhat=%d" % (
        m, N / m, avg, mx, longest))
# load factor nho -> trung binh gan 1..2, chuoi ngan
assert rows[1024][0] < 3.0 and rows[4096][0] < 1.2
assert rows[8][0] > 50          # qua day -> chuoi dai -> cham
assert rows[8][0] > rows[64][0] > rows[512][0] > rows[1024][0] > rows[4096][0]

def const_h(key, m):
    return 0
avg, mx, longest = stats(keys, 1024, const_h)
print("  hash tu te h(k)=0 (M=1024): TB so sanh=%.1f toi da=%d chuoi dai nhat=%d" % (avg, mx, longest))
assert mx == N and longest == N and abs(avg - (N + 1) / 2) < 1e-9
# so sanh voi tim tuan tu tren list
print("  tim tuan tu tren list %d phan tu: trung binh %.1f, toi da %d" % (N, (N + 1) / 2, N))

# sum-of-ords la hash yeu: anagram trung nhau
assert sum(map(ord, "listen")) == sum(map(ord, "silent"))
print("  hash 'tong ma' yeu: 'listen' va 'silent' cung tong = %d (khac khoa, cung hash)" % sum(map(ord, "listen")))
avg_s, mx_s, long_s = stats(keys, 1024, lambda k, m: sum(map(ord, k)) % m)
print("  hash 'tong ma' voi 1000 khoa 'userN', M=1024: TB so sanh=%.2f toi da=%d chuoi dai nhat=%d" % (avg_s, mx_s, long_s))
assert avg_s > rows[1024][0]
# pigeonhole: nhieu khoa hon bucket -> bat buoc co collision
assert N > 64 and max(len(b) for b in build(keys, 64, poly)) >= -(-N // 64)

# ---------------------------------------------------------------- D. Python dict that
print("\n[D] Python dict")
d = {"cat": 1, "dog": 2}
assert d["cat"] == 1 and "emu" not in d and d.get("emu") is None
for bad in ([1, 2], {1: 2}, {1, 2}):
    try:
        d[bad] = 0
    except TypeError as e:
        print("  khoa %-8s -> TypeError: %s" % (type(bad).__name__, e))
    else:
        raise AssertionError
d[(1, 2)] = "tuple ok"
assert d[(1, 2)] == "tuple ok"
assert [hash(i) for i in range(4)] == [0, 1, 2, 3]
assert hash(1) == hash(1.0) == hash(True) and {1: "a"}[1.0] == "a"
print("  hash(0..3) =", [hash(i) for i in range(4)], "; hash(1) == hash(1.0) == hash(True)")

code = "print(hash('cat'))"
vals = {}
for seed in ("1", "2", "1"):
    env = dict(os.environ, PYTHONHASHSEED=seed)
    out = subprocess.run([sys.executable, "-c", code], env=env, cwd=tempfile.gettempdir(),
                         capture_output=True, text=True, check=True).stdout.strip()
    vals.setdefault(seed, []).append(out)
assert vals["1"][0] == vals["1"][1]       # cung seed -> cung gia tri
assert vals["1"][0] != vals["2"][0]       # khac seed -> khac gia tri
print("  hash('cat') o 2 tien trinh khac nhau (PYTHONHASHSEED=1 / 2):", vals["1"][0], "/", vals["2"][0])
print("  (nen hinh dung ham tu viet h(), khong dung hash() cua str)")
print("  sys.hash_info.width =", sys.hash_info.width, "; algorithm =", sys.hash_info.algorithm)

print("\nMoi truong: Python %s, %s %s" % (platform.python_version(), platform.system(), platform.machine()))
print("OK: tat ca assert deu qua")
