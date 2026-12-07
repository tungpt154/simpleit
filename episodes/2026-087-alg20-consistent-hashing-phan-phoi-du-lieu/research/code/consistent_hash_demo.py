#!/usr/bin/env python3
"""ALG-20 verification demo. All data is hypothetical (fake keys key-0..key-N).
Deterministic: SHA-256 only, no random module. Standard library only.
Ring rule: key -> first node point clockwise (successor), wrap-around
(Chord 4.2, Dynamo 4.2). Compare hash mod N vs ring when N -> N+1.
"""
import bisect
import hashlib
import statistics

NUM_KEYS = 10_000


def h(s):
    return int(hashlib.sha256(s.encode()).hexdigest(), 16)


def build_ring(nodes, vnodes):
    return sorted((h(n + "#" + str(v)), n) for n in nodes for v in range(vnodes))


def lookup(ring, key):
    i = bisect.bisect(ring, (h(key), ""))
    return ring[i % len(ring)][1]  # wrap-around


def run(n_old, vnodes, keys):
    old = [chr(65 + i) for i in range(n_old)]
    new = old + [chr(65 + n_old)]
    mod_old = [old[h(k) % n_old] for k in keys]
    mod_new = [new[h(k) % (n_old + 1)] for k in keys]
    r_old, r_new = build_ring(old, vnodes), build_ring(new, vnodes)
    ring_old = [lookup(r_old, k) for k in keys]
    ring_new = [lookup(r_new, k) for k in keys]
    mod_moved = sum(a != b for a, b in zip(mod_old, mod_new))
    ring_moved = sum(a != b for a, b in zip(ring_old, ring_new))
    # monotonicity: every moved ring key goes to the NEW node
    ring_to_old = sum(1 for a, b in zip(ring_old, ring_new) if a != b and b != new[-1])
    mod_to_old = sum(1 for a, b in zip(mod_old, mod_new) if a != b and b != new[-1])
    counts = {n: ring_old.count(n) for n in old}
    mean = len(keys) / n_old
    return dict(mod_moved=mod_moved, ring_moved=ring_moved, ring_to_old=ring_to_old,
                mod_to_old=mod_to_old, max_mean=max(counts.values()) / mean,
                min_mean=min(counts.values()) / mean)


def main():
    keys = ["key-" + str(i) for i in range(NUM_KEYS)]
    print(f"keys={NUM_KEYS} (hypothetical)  N=4 -> 5")
    print(f"theory: mod N moves N/(N+1)={4/5:.3f}; ring expected 1/(N+1)={1/5:.3f} (Karger Thm 4.4)")
    res = {}
    for v in (1, 10, 100, 200):
        r = run(4, v, keys)
        res[v] = r
        print(f"vnodes={v:>3}: mod moved={r['mod_moved']:>5} ({r['mod_moved']/NUM_KEYS:.3f})"
              f" | ring moved={r['ring_moved']:>5} ({r['ring_moved']/NUM_KEYS:.3f})"
              f" | ring keys moved to OLD node={r['ring_to_old']}"
              f" | mod keys moved between OLD nodes={r['mod_to_old']}"
              f" | ring balance max/mean={r['max_mean']:.2f} min/mean={r['min_mean']:.2f}")

    # more N: mod vs ring(100 vnodes)
    print()
    for n in (4, 9, 19, 99):
        r = run(n, 100, keys)
        print(f"N={n:>2}->{n+1:>3}: mod {r['mod_moved']/NUM_KEYS:.3f} (theory {n/(n+1):.3f})"
              f" | ring(100 vn) {r['ring_moved']/NUM_KEYS:.3f} (theory {1/(n+1):.3f})")
        assert r["mod_moved"] / NUM_KEYS > 0.9 * n / (n + 1) - 0.02
        assert r["ring_to_old"] == 0

    # trials with different salt for spread of ring result (vnodes=100), N=4->5
    print()
    moved = []
    for t in range(20):
        ks = [f"t{t}-key-{i}" for i in range(NUM_KEYS)]
        moved.append(run(4, 100, ks)["ring_moved"] / NUM_KEYS)
    print(f"ring 100 vn, 20 different key sets: mean={statistics.mean(moved):.3f}"
          f" min={min(moved):.3f} max={max(moved):.3f}")

    r1, r100 = res[1], res[100]
    # asserts backing the script claims
    assert 0.75 < r100["mod_moved"] / NUM_KEYS < 0.85, "mod N ~ 80%"
    assert r100["ring_moved"] / NUM_KEYS < 0.30, "ring ~ 20%"
    assert r100["ring_moved"] < r100["mod_moved"] / 2
    for v in res:
        assert res[v]["ring_to_old"] == 0, "ring: moved keys only go to new node"
    assert res[100]["mod_to_old"] > 0, "mod N reshuffles between old nodes too"
    assert r100["max_mean"] < r1["max_mean"] or r100["min_mean"] > r1["min_mean"], "vnodes improve balance"
    print("\nALL ASSERTS PASSED")


if __name__ == "__main__":
    main()
