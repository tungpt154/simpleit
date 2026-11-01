#!/usr/bin/env python3
"""Demo kiểm chứng cho ds40 (không bắt buộc lên màn hình).

Theo đặc tả trong Shapiro et al., INRIA RR-7506 (2011), §3.1.2–3.1.4
(Specification 6: G-Counter, Specification 7: PN-Counter) [S2].

Phần 1  Cách sai: mọi làng sửa chung MỘT con số.
        (a) gộp = lấy số lớn hơn  -> mất lượt bán (RR-7506 §3.1.2: "converge to 1
            instead of the expected 2").
        (b) gộp = cộng hai số     -> gộp lại lần nữa thì đếm trùng (không luỹ đẳng).
Phần 2  G-Counter: mỗi làng một ô, chỉ tăng ô mình; gộp = max từng ô; giá trị = tổng.
        Kiểm: gộp theo MỌI thứ tự, gộp trùng, gộp nhóm khác nhau -> cùng một kết quả.
Phần 3  Vì sao không trừ thẳng vào ô của mình: gộp bằng max làm mất lần trừ.
        PN-Counter: thêm một bộ ô "giảm" (hai G-Counter).
Phần 4  Bất biến toàn cục "không bán quá kho": mỗi làng tự kiểm bằng bản của mình
        vẫn vượt kho sau khi gộp (Bailis et al. PVLDB 2015, Claim 12 [S4]).
Phần 5  Kích thước trạng thái tăng theo số bản sao (mỗi bản sao một ô).

Chạy: python3 -I gcounter_demo.py   (chỉ dùng thư viện chuẩn)
"""
import itertools
import random
import sys

VILLAGES = ["DinhSinh", "Gom", "Che", "Chai", "Lua"]  # 5 bản sao (hư cấu)


# ---------- G-Counter (RR-7506 Specification 6) ----------
def g_new(ids):
    return {i: 0 for i in ids}


def g_inc(state, me, n=1):
    s = dict(state)
    s[me] += n  # chỉ tăng ô của chính mình
    return s


def g_merge(a, b):
    return {i: max(a.get(i, 0), b.get(i, 0)) for i in set(a) | set(b)}


def g_value(state):
    return sum(state.values())


# ---------- PN-Counter (RR-7506 Specification 7) ----------
def pn_new(ids):
    return (g_new(ids), g_new(ids))


def pn_inc(s, me, n=1):
    return (g_inc(s[0], me, n), s[1])


def pn_dec(s, me, n=1):
    return (s[0], g_inc(s[1], me, n))


def pn_merge(a, b):
    return (g_merge(a[0], b[0]), g_merge(a[1], b[1]))


def pn_value(s):
    return g_value(s[0]) - g_value(s[1])


def fold(merge, states):
    out = states[0]
    for s in states[1:]:
        out = merge(out, s)
    return out


def main():
    rng = random.Random(40)  # cố định seed để output lặp lại được
    print(f"Python {sys.version.split()[0]}")
    print()

    # ---- Phần 1 ----
    print("== Phần 1: mọi làng sửa chung một con số ==")
    start = 0
    dinh_sinh = start + 3  # Đình Sinh bán 3 bao trên bản của mình
    gom = start + 5        # cùng lúc, làng Gốm bán 5 bao trên bản của mình
    print(f"Thật sự đã bán: 3 + 5 = 8")
    print(f"(a) gộp = max(3, 5)         -> {max(dinh_sinh, gom)}   (mất 3 bao của Đình Sinh)")
    once = dinh_sinh + gom
    twice = once + gom  # bản của làng Gốm tới lần nữa (thư đi trùng)
    print(f"(b) gộp = cộng: lần 1       -> {once}")
    print(f"    nhận lại bản làng Gốm   -> {twice}  (đếm trùng; phép cộng không luỹ đẳng)")
    print()

    # ---- Phần 2 ----
    print("== Phần 2: G-Counter — mỗi làng một ô ==")
    sold = {v: rng.randint(1, 9) for v in VILLAGES}
    replicas = [g_inc(g_new(VILLAGES), v, sold[v]) for v in VILLAGES]
    truth = sum(sold.values())
    print("Mỗi làng chỉ ghi ô của mình:", sold, f"-> tổng thật {truth}")

    results = set()
    n_orders = 0
    for order in itertools.permutations(replicas):
        results.add(tuple(sorted(fold(g_merge, list(order)).items())))
        n_orders += 1
    print(f"Gộp theo {n_orders} thứ tự khác nhau -> số kết quả khác nhau: {len(results)}")

    merged = fold(g_merge, replicas)
    print("Kết quả gộp:", dict(sorted(merged.items())), "giá trị =", g_value(merged))

    a, b, c = replicas[0], replicas[1], replicas[2]
    print("Giao hoán  merge(a,b) == merge(b,a):", g_merge(a, b) == g_merge(b, a))
    print("Kết hợp    merge(merge(a,b),c) == merge(a,merge(b,c)):",
          g_merge(g_merge(a, b), c) == g_merge(a, g_merge(b, c)))
    print("Luỹ đẳng   merge(a,a) == a:", g_merge(a, a) == a)
    dup = fold(g_merge, replicas + replicas[:3] + [merged, merged])
    print("Gộp cả bản trùng, bản đã gộp -> giá trị:", g_value(dup), "(vẫn", truth, ")")

    # Gossip ngẫu nhiên: từng cặp trao bản cho nhau, thứ tự lộn xộn
    states = {v: g_inc(g_new(VILLAGES), v, sold[v]) for v in VILLAGES}
    for step in range(1, 200):
        x, y = rng.sample(VILLAGES, 2)
        states[y] = g_merge(states[y], states[x])  # y nhận bản của x
        values = {v: g_value(s) for v, s in states.items()}
        if step in (3, 10) or len(set(values.values())) == 1:
            print(f"  sau {step:3d} lần trao ngẫu nhiên, mỗi làng đọc được:", values)
        if len(set(values.values())) == 1:
            break
    print("  -> trước khi nhận đủ, các làng đọc ra số khác nhau (tạm lệch); "
          "nhận đủ rồi thì như nhau.")
    print()

    # ---- Phần 3 ----
    print("== Phần 3: muốn trừ (vd. trả lại hàng) ==")
    s0 = g_inc(g_new(VILLAGES), "Gom", 5)          # Gốm: ô Gốm = 5
    bad_gom = dict(s0)
    bad_gom["Gom"] -= 2                             # trừ thẳng vào ô (sai cách)
    other = dict(s0)                                # một làng khác còn giữ bản cũ ô Gốm = 5
    print("Trừ thẳng vào ô rồi gộp bằng max -> ô Gốm =",
          g_merge(bad_gom, other)["Gom"], "(lần trừ 2 bị mất; RR-7506 §3.1.3)")
    p = pn_inc(pn_new(VILLAGES), "Gom", 5)
    p_gom = pn_dec(p, "Gom", 2)
    print("PN-Counter: thêm ô 'giảm' -> gộp ra", pn_value(pn_merge(p_gom, p)), "(= 5 - 2)")
    print()

    # ---- Phần 4 ----
    print("== Phần 4: luật 'không bán quá kho' (kho có 10 bao) ==")
    STOCK = 10
    base = g_inc(g_new(VILLAGES), "DinhSinh", 8)  # đã bán 8, mọi làng đều đã thấy
    view_ds, view_che = dict(base), dict(base)     # đường đứt: không ai thấy ai
    ok = []
    for name in ("DinhSinh", "Che"):
        view = view_ds if name == "DinhSinh" else view_che
        if g_value(view) + 2 <= STOCK:              # tự kiểm trên bản của mình: còn đủ 2
            view[name] += 2
            ok.append(name)
    final = g_merge(view_ds, view_che)
    print(f"Mỗi làng tự kiểm 'đã bán 8 + 2 <= {STOCK}' -> cả hai đều bán:", ok)
    print(f"Gộp lại: đã bán {g_value(final)} > kho {STOCK}  "
          "-> gộp vẫn hội tụ, nhưng luật toàn cục bị phá")
    print()

    # ---- Phần 5 ----
    print("== Phần 5: kích thước theo số bản sao ==")
    for n in (5, 50, 500):
        print(f"  {n:4d} bản sao -> G-Counter giữ {n} ô; PN-Counter giữ {2*n} ô "
              "(dù chỉ cần một con số)")


if __name__ == "__main__":
    main()
