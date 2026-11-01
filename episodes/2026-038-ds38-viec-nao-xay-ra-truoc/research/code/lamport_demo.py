#!/usr/bin/env python3
"""ds38 — kiểm chứng đồng hồ logic Lamport (không phải code để lên màn hình).

Phần 1: kịch bản làng (Gốm gửi hàng -> Chài nhận), giờ trống lệch nhau.
Phần 2: kiểm tra ngẫu nhiên trên nhiều lần chạy:
  (a) a -> b  =>  L(a) < L(b)                         (Clock Condition, Lamport 1978)
  (b) L(a) < L(b) KHÔNG kéo theo a -> b                (đếm số cặp phản ví dụ)
  (c) L(a) == L(b) (a != b)  =>  a || b                (Mattern 1989 §6)
  (d) vector clock: a -> b  <=>  V(a) < V(b)           (Mattern 1989 Thm 10)
  (e) thứ tự (L, id tiến trình) là thứ tự toàn phần mở rộng ->  (Lamport 1978)

Quy tắc Lamport dùng ở đây là dạng phổ biến d = 1 (Mattern 1989 §6;
Schwarz & Mattern 1994 Def. 3.5):
  - sự kiện nội bộ / gửi:  C := C + 1, sự kiện mang số C, thư mang số C
  - nhận thư số t:         C := max(C, t) + 1, sự kiện nhận mang số C
Lamport 1978 (IR1, IR2) chỉ yêu cầu "tăng giữa hai sự kiện" và khi nhận
"đặt C >= giá trị hiện tại và > Tm"; max+1 là một cách thoả mãn.
"""
import random
import sys

# ---------------------------------------------------------------- mô hình

class Ev:
    __slots__ = ("pid", "idx", "kind", "label", "L", "V", "t_real", "msg")

    def __init__(self, pid, idx, kind, label, L, V, t_real, msg=None):
        self.pid, self.idx, self.kind, self.label = pid, idx, kind, label
        self.L, self.V, self.t_real, self.msg = L, V, t_real, msg

    def name(self):
        return f"P{self.pid}.{self.idx}"


class Proc:
    def __init__(self, pid, n):
        self.pid, self.L, self.V, self.events = pid, 0, [0] * n, []

    def _new(self, kind, label, t_real, msg=None):
        e = Ev(self.pid, len(self.events) + 1, kind, label, self.L, list(self.V), t_real, msg)
        self.events.append(e)
        return e

    def local(self, label="", t_real=0.0):
        self.L += 1
        self.V[self.pid] += 1
        return self._new("local", label, t_real)

    def send(self, label="", t_real=0.0):
        self.L += 1
        self.V[self.pid] += 1
        e = self._new("send", label, t_real)
        return e, (e.L, list(e.V), e)          # thư mang số L và vector

    def recv(self, letter, label="", t_real=0.0):
        tL, tV, send_ev = letter
        self.L = max(self.L, tL) + 1
        self.V = [max(a, b) for a, b in zip(self.V, tV)]
        self.V[self.pid] += 1
        return self._new("recv", label, t_real, msg=send_ev)


def happened_before(events):
    """Bao đóng bắc cầu của (1) cùng tiến trình trước-sau, (2) gửi -> nhận."""
    idx = {id(e): i for i, e in enumerate(events)}
    n = len(events)
    succ = [set() for _ in range(n)]
    by_pid = {}
    for e in events:
        by_pid.setdefault(e.pid, []).append(e)
    for evs in by_pid.values():
        evs.sort(key=lambda e: e.idx)
        for a, b in zip(evs, evs[1:]):
            succ[idx[id(a)]].add(idx[id(b)])
    for e in events:
        if e.kind == "recv":
            succ[idx[id(e.msg)]].add(idx[id(e)])
    reach = []
    for s in range(n):
        seen, stack = set(), list(succ[s])
        while stack:
            x = stack.pop()
            if x not in seen:
                seen.add(x)
                stack.extend(succ[x])
        reach.append(seen)
    return reach


def vlt(u, v):
    return all(a <= b for a, b in zip(u, v)) and u != v

# ---------------------------------------------------------------- phần 1

def village():
    print("=== Phần 1: kịch bản làng ===")
    # P0 = làng Gốm, P1 = làng Chài. Thời gian thật tính bằng giờ (giả định).
    # Trống làng Gốm nhanh hơn 3 giờ, trống làng Chài chậm 1 giờ (ASSUMPTION).
    skew = {0: +3.0, 1: -1.0}
    gom, chai = Proc(0, 2), Proc(1, 2)
    log = []
    log.append(gom.local("Gốm: nung xong mẻ", t_real=6.0))
    log.append(chai.local("Chài: kéo lưới", t_real=6.5))
    s, letter = gom.send("Gốm: gửi hàng (thư)", t_real=7.0)
    log.append(s)
    log.append(chai.local("Chài: bán cá", t_real=8.0))
    log.append(gom.local("Gốm: đóng lò", t_real=9.0))
    log.append(chai.recv(letter, "Chài: nhận hàng", t_real=10.0))

    print(f"{'sự kiện':<24}{'giờ thật':>9}{'giờ trống ghi':>15}{'số Lamport':>12}{'  vector'}")
    for e in log:
        drum = e.t_real + skew[e.pid]
        print(f"{e.label:<24}{e.t_real:>9.1f}{drum:>15.1f}{e.L:>12}  {e.V}")

    send_ev = log[2]
    recv_ev = log[5]
    print()
    print(f"Theo giờ trống: gửi={send_ev.t_real + skew[0]:.1f}, nhận={recv_ev.t_real + skew[1]:.1f}"
          f" -> 'nhận' ghi SỚM hơn 'gửi': {recv_ev.t_real + skew[1] < send_ev.t_real + skew[0]}")
    print(f"Theo số Lamport: gửi={send_ev.L}, nhận={recv_ev.L} -> gửi < nhận: {send_ev.L < recv_ev.L}")

    reach = happened_before(log)
    i_keo, i_dong = 1, 4   # "Chài: kéo lưới" và "Gốm: đóng lò"
    a, b = log[i_keo], log[i_dong]
    related = (i_dong in reach[i_keo]) or (i_keo in reach[i_dong])
    print(f"'{a.label}' số {a.L} < '{b.label}' số {b.L}: {a.L < b.L}; "
          f"có quan hệ happened-before? {related}  (số nhỏ hơn nhưng KHÔNG liên quan)")
    print(f"  vector: {a.V} vs {b.V} -> so được? {vlt(a.V, b.V) or vlt(b.V, a.V)} (vector clock thấy là đồng thời)")
    tot = sorted(log, key=lambda e: (e.L, e.pid))
    print("Thứ tự toàn phần (số Lamport, rồi mã làng Gốm=0 < Chài=1):")
    print("  " + " | ".join(f"{e.L}:{e.label}" for e in tot))
    print()

# ---------------------------------------------------------------- phần 2

def random_run(rng, nproc=4, steps=40):
    procs = [Proc(i, nproc) for i in range(nproc)]
    inflight, events = [], []
    for _ in range(steps):
        p = rng.randrange(nproc)
        r = rng.random()
        if r < 0.35:
            events.append(procs[p].local())
        elif r < 0.7:
            e, letter = procs[p].send()
            dest = rng.choice([q for q in range(nproc) if q != p])
            inflight.append((dest, letter))
            events.append(e)
        else:
            mine = [k for k, (d, _) in enumerate(inflight) if d == p]
            if mine:
                k = rng.choice(mine)          # thư có thể tới không theo thứ tự
                _, letter = inflight.pop(k)
                events.append(procs[p].recv(letter))
            else:
                events.append(procs[p].local())
    return events


def check(runs=2000, seed=38):
    print(f"=== Phần 2: kiểm tra ngẫu nhiên ({runs} lần chạy, seed={seed}) ===")
    rng = random.Random(seed)
    pairs = hb_pairs = clock_cond_viol = conv_counter = eq_not_conc = 0
    vec_mismatch = total_order_viol = 0
    for _ in range(runs):
        ev = random_run(rng)
        reach = happened_before(ev)
        n = len(ev)
        rank = {id(e): r for r, e in enumerate(sorted(ev, key=lambda e: (e.L, e.pid)))}
        keys = [(e.L, e.pid) for e in ev]
        assert len(set(keys)) == n, "(L, pid) phải duy nhất"
        for i in range(n):
            for j in range(n):
                if i == j:
                    continue
                pairs += 1
                a, b = ev[i], ev[j]
                hb = j in reach[i]
                conc = (not hb) and (i not in reach[j])
                if hb:
                    hb_pairs += 1
                    if not a.L < b.L:
                        clock_cond_viol += 1
                    if not rank[id(a)] < rank[id(b)]:
                        total_order_viol += 1
                if a.L < b.L and not hb:
                    conv_counter += 1
                if a.L == b.L and not conc:
                    eq_not_conc += 1
                if hb != vlt(a.V, b.V):
                    vec_mismatch += 1
    print(f"cặp có thứ tự đã xét: {pairs}, trong đó a->b: {hb_pairs}")
    print(f"(a) vi phạm 'a->b => L(a)<L(b)': {clock_cond_viol}")
    print(f"(b) cặp L(a)<L(b) nhưng KHÔNG a->b (phản ví dụ chiều ngược): {conv_counter}")
    print(f"(c) cặp L(a)==L(b) mà không đồng thời: {eq_not_conc}")
    print(f"(d) cặp mà [a->b] khác [V(a)<V(b)]: {vec_mismatch}")
    print(f"(e) cặp a->b bị thứ tự toàn phần (L, pid) xếp ngược: {total_order_viol}")
    ok = clock_cond_viol == 0 and eq_not_conc == 0 and vec_mismatch == 0 and total_order_viol == 0 and conv_counter > 0
    print("KẾT QUẢ:", "OK" if ok else "SAI")
    return ok


if __name__ == "__main__":
    village()
    sys.exit(0 if check() else 1)
