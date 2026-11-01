#!/usr/bin/env python3
"""ds44 — verification demo (not for screen unless labelled).

Measures, when going from N to N+1 nodes ("sổ"):
  1. hash(key) mod N           -> fraction of keys that change node
  2. consistent hashing ring   -> fraction moved, without virtual nodes (1 point / node)
  3. consistent hashing ring   -> fraction moved, with V virtual nodes per node
Also: load balance (max/min keys per node relative to the mean), and a check that
on the ring every moved key goes to the NEW node only (monotonicity, Karger 1997 §4).

Ring rule: a key belongs to the first node point clockwise (successor), as in
Chord §4.2 and Dynamo §4.2. Hash: first 8 bytes of SHA-256 (standard library only).

Usage: python3 -I rehash_demo.py [num_keys] [N] [trials]
"""
import bisect
import hashlib
import statistics
import sys

RING = 2 ** 64


def h(s: str) -> int:
    return int.from_bytes(hashlib.sha256(s.encode()).digest()[:8], "big")


def mod_assign(keys_h, n):
    return [k % n for k in keys_h]


def build_ring(node_ids, vnodes, salt):
    points = []
    for nid in node_ids:
        for v in range(vnodes):
            points.append((h(f"{salt}|node-{nid}|v{v}"), nid))
    points.sort()
    return [p for p, _ in points], [n for _, n in points]


def ring_assign(keys_h, ring):
    pos, owner = ring
    out = []
    for k in keys_h:
        i = bisect.bisect_left(pos, k)  # first point >= key, i.e. clockwise successor
        out.append(owner[i % len(pos)])  # wrap around past the largest point
    return out


def moved_fraction(a, b):
    return sum(1 for x, y in zip(a, b) if x != y) / len(a)


def balance(assign, n):
    counts = [0] * n
    for x in assign:
        counts[x] += 1
    mean = len(assign) / n
    return max(counts) / mean, min(counts) / mean


def main():
    num_keys = int(sys.argv[1]) if len(sys.argv) > 1 else 100_000
    n = int(sys.argv[2]) if len(sys.argv) > 2 else 5
    trials = int(sys.argv[3]) if len(sys.argv) > 3 else 20

    keys_h = [h(f"ho-{i}") for i in range(num_keys)]
    print(f"keys={num_keys}  N={n} -> N+1={n + 1}  trials(ring)={trials}")
    print(f"theory: mod N moves N/(N+1) = {n / (n + 1):.4f} (uniform hash, derived);"
          f" ring expected 1/(N+1) = {1 / (n + 1):.4f} (Karger Thm 4.4)")
    print()

    # 1. mod N (deterministic, no trials needed)
    a, b = mod_assign(keys_h, n), mod_assign(keys_h, n + 1)
    mx, mn = balance(a, n)
    print(f"[mod N]      moved={moved_fraction(a, b):.4f}   balance at N: max/mean={mx:.3f} min/mean={mn:.3f}")
    # mod N: where do moved keys go? (old->old moves are possible)
    old_to_old = sum(1 for x, y in zip(a, b) if x != y and y != n) / num_keys
    print(f"             of all keys, moved between two OLD nodes: {old_to_old:.4f}")
    print()

    # 2/3. ring, several salts = several random placements of node points
    for vnodes in (1, 10, 100, 200):
        moved, maxes, mins, new_shares, non_monotone = [], [], [], [], 0
        for t in range(trials):
            salt = f"trial{t}"
            r_old = build_ring(range(n), vnodes, salt)
            r_new = build_ring(range(n + 1), vnodes, salt)  # same old points + new node's points
            a, b = ring_assign(keys_h, r_old), ring_assign(keys_h, r_new)
            moved.append(moved_fraction(a, b))
            non_monotone += sum(1 for x, y in zip(a, b) if x != y and y != n)
            mx, mn = balance(a, n)
            maxes.append(mx)
            mins.append(mn)
            new_shares.append(sum(1 for y in b if y == n) / num_keys)
        print(f"[ring v={vnodes:>3}] moved mean={statistics.mean(moved):.4f}"
              f" min={min(moved):.4f} max={max(moved):.4f}"
              f" | balance at N: worst max/mean={max(maxes):.3f} worst min/mean={min(mins):.3f}"
              f" | keys moved to an OLD node: {non_monotone}")

    # Which old nodes give keys to the new node? (1 point vs many points)
    print()
    for vnodes in (1, 100):
        salt = "trial0"
        a = ring_assign(keys_h, build_ring(range(n), vnodes, salt))
        b = ring_assign(keys_h, build_ring(range(n + 1), vnodes, salt))
        donors = {}
        for x, y in zip(a, b):
            if x != y:
                donors[x] = donors.get(x, 0) + 1
        share = {k: round(v / num_keys, 4) for k, v in sorted(donors.items())}
        print(f"[ring v={vnodes:>3}] trial0: old nodes that hand keys to new node -> {share}")


if __name__ == "__main__":
    main()
