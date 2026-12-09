"""Sinh chuoi so tren hinh (gia dinh: base=1 giay, cap=30 giay, seed=7) va assert. Chay: python3 -B onscreen_backoff.py [--json]"""
import json, random, sys
from backoff import backoff_ceiling, next_wait

CEIL = [backoff_ceiling(n) for n in range(7)]
assert CEIL == [1, 2, 4, 8, 16, 30, 30]

def retry_times(n_clients, jitter, seed=7, tries=4, nd=1):
    rng = random.Random(seed); rows = []
    for _ in range(n_clients):
        t, ts = 0.0, []
        for a in range(tries):
            t += next_wait(a, rng, jitter=jitter); ts.append(round(t, nd))
        rows.append(ts)
    return rows

def show(x):
    """Dinh dang tren hinh: gia tri < 0.1 hien '<0.1' (khong lam tron thanh 0.0)."""
    return "<0.1" if x < 0.1 else f"{x:.1f}"

PLAIN, JIT = retry_times(3, False), retry_times(3, True)
RAW = retry_times(3, True, nd=2)
assert [r[0] for r in RAW] == [0.32, 0.54, 0.04]    # lan thu lai dau, 2 chu so; 0.04 hien thi '<0.1', khong phai 0.0
ONSCREEN = [[show(x) for x in r] for r in RAW]
assert ONSCREEN == [["0.3", "0.6", "3.2", "3.8"], ["0.5", "1.3", "1.5", "5.6"], ["<0.1", "0.9", "1.2", "1.9"]]
assert PLAIN == [[1, 3, 7, 15]] * 3                  # 3 client cung luc: 1, 3, 7, 15 giay
assert len({tuple(r) for r in JIT}) == 3 and all(a[0] != b[0] for a in JIT for b in JIT if a is not b)
assert all(r == sorted(r) for r in JIT)
out = {"ceilings": CEIL, "no_jitter": PLAIN, "jitter": JIT, "onscreen": ONSCREEN}
if "--json" in sys.argv: print(json.dumps(out))
else: print(out); print("onscreen ok")
