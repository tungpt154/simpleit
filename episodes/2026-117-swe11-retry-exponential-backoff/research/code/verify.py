"""Kiem tra hanh vi; chay: python3 -B verify.py"""
import random
from backoff import backoff_ceiling, next_wait, call_with_retry

# 1) tran theo cap
ceil = [backoff_ceiling(n) for n in range(8)]
assert ceil == [1, 2, 4, 8, 16, 30, 30, 30], ceil

# 2) khong jitter: moi client cung thoi diem; co jitter: tan ra
def times(n_clients, jitter, seed=7):
    rng = random.Random(seed)
    out = []
    for _ in range(n_clients):
        t, ts = 0.0, []
        for a in range(4):
            t += next_wait(a, rng, jitter=jitter)
            ts.append(round(t, 1))
        out.append(ts)
    return out
plain, jit = times(5, False), times(5, True)
assert all(ts == plain[0] for ts in plain)                 # dong bo hoan toan
assert len({ts[0] for ts in jit}) == 5                      # lan thu lai dau da khac nhau
assert all(next_wait(a, random.Random(1)) <= backoff_ceiling(a) for a in range(10))

# 3) loi vinh vien khong retry; loi tam thoi retry co gioi han; Retry-After
def run(statuses):
    it = iter(statuses); slept = []
    res = call_with_retry(lambda: next(it), slept.append, random.Random(3))
    return res, slept
(res, n), slept = run([(404, None)]); assert (res, n, slept) == (404, 1, [])
(res, n), slept = run([(503, None)] * 9); assert (res, n, len(slept)) == (503, 5, 4)
assert all(w <= c for w, c in zip(slept, [1, 2, 4, 8]))
(res, n), slept = run([(429, 20), (200, None)]); assert (res, n) == (200, 2) and slept[0] >= 20
print("verify ok")
