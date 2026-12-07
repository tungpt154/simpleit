"""ALG-02 - MOI chuoi chu/so tren man hinh cua phim Lemo (video/film.js) do code tinh, co assert.
Ghi video/onscreen.json (film.js doc file nay, khong go tay). Chay: python3 research/code/onscreen_alg02.py
Nguon: onscreen.py (code + output that), output.txt (bang thu tu tang truong, 3n^2+5n+7), cong thuc a(n)=100*n, b(n)=n*n (ham gia dinh)."""
import contextlib, io, json, math, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
EP = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
with contextlib.redirect_stdout(io.StringIO()):
    import onscreen                      # chay that: assert output == 3 dong cua video

a = lambda n: 100 * n
b = lambda n: n * n
code = onscreen.SNIPPET.split("\n")
out = onscreen.out.rstrip("\n").split("\n")
assert len(code) == 6 and len(out) == 3
assert all(len(l) <= 27 for l in code + out) and all(ord(c) < 128 for l in code + out for c in l)
rows = [(n, a(n), b(n)) for n in (10, 100, 1000)]
assert out == [f"{n} {x} {y}" for n, x, y in rows]

# ---- doi chieu voi output.txt (ket qua that cua step_count.py) ----
txt = open(os.path.join(HERE, "output.txt"), encoding="utf-8").read()
for n, x, y in rows:
    assert re.search(rf"^{n}\s+{x}\s+{y}\s*$", txt, re.M), (n, x, y)
assert "b bang a khi n = [100]" in txt and "n=1000   b/a = 10" in txt

# ---- cac thang truc (tuyen tinh): moi thang = (nmax, ymax, tick x, tick y) ----
SC = [dict(n=12, y=1400, xt=[0, 5, 10], yt=[0, 500, 1000]),
      dict(n=120, y=14400, xt=[0, 50, 100], yt=[0, 5000, 10000]),
      dict(n=1100, y=1100000, xt=[0, 500, 1000], yt=[0, 500000, 1000000])]
for s in SC:
    assert max(s["xt"]) <= s["n"] and max(s["yt"]) <= s["y"]
assert a(12) <= SC[0]["y"] and b(12) <= SC[0]["y"]             # thang 1 chua du n = 10 va dau duong
assert b(120) == SC[1]["y"] and a(100) == b(100) == 10000      # thang 2: giao diem (100, 10000)
assert a(1000) < SC[2]["y"] and b(1000) < SC[2]["y"] and b(1100) > SC[2]["y"]   # thang 3: b vuot mep tren o n ~ 1049
assert b(1048) < SC[2]["y"] < b(1049)        # duong b vuot mep tren o n ~ 1048,8
assert {n: (a(n), b(n)) for n in (10, 100, 1000)} == {10: (1000, 100), 100: (10000, 10000), 1000: (100000, 1000000)}
assert b(1000) // a(1000) == 10
NS = {str(n): dict(a=str(a(n)), b=str(b(n)), lab=f"n = {n}") for n in (10, 100, 1000)}

# ---- bang n = 1000 (thang log) ----
def nice(v):                           # 9,97 -> 10 ; 9965,78 -> 10000
    return int(round(v, -int(math.floor(math.log10(v)))))
n = 1000
G = [("O(1)", 1.0), ("O(log n)", math.log2(n)), ("O(n)", float(n)), ("O(n log n)", n * math.log2(n)), ("O(n²)", float(n * n))]
assert "log2 n = 9.97" in txt and "n log2 n = 9,965.78" in txt and "n^2 = 1,000,000.00" in txt
TAB = []
for lab, v in G:
    exact = abs(v - round(v)) < 1e-9
    TAB.append(dict(row=lab, val=(str(int(round(v))) if exact else "≈ " + str(nice(v))), len=round(math.log10(v) + 1, 4)))
assert [r["val"] for r in TAB] == ["1", "≈ 10", "1000", "≈ 10000", "1000000"]
assert [round(r["len"]) for r in TAB] == [1, 2, 4, 5, 7]
LOG = dict(ticks=[dict(v=str(v), len=round(math.log10(v) + 1, 4)) for v in (1, 1000, 1000000)])
assert [t["len"] for t in LOG["ticks"]] == [1, 4, 7]

# ---- 3n^2 + 5n + 7 (nhip 5) ----
f = lambda m: 3 * m * m + 5 * m + 7
assert "c=4, n0 nho nhat = 7" in txt and "3.000005000007" in txt
r6 = f(10 ** 6) / 10 ** 12
assert abs(r6 - 3.000005000007) < 1e-12
RATIO = f"n = 10⁶: 3n² + 5n + 7 ≈ {r6:.6f} · n²".replace(".", ",")
assert RATIO == "n = 10⁶: 3n² + 5n + 7 ≈ 3,000005 · n²"

# ---- timeit (nhan, khong chay that) ----
PSEUDO = ["import timeit", "timeit.timeit(stmt)"]
assert all(len(l) <= 27 for l in PSEUDO)

D = dict(code=code, out=out, scales=SC, ns=NS, table=TAB, log=LOG, ratio=RATIO, pseudo=PSEUDO,
         fns=dict(a="100 * n", b="n * n"), title="Big O thực sự đo cái gì?", flag="Ví dụ giả định · đếm bước, không đo giây")
json.dump(D, open(os.path.join(EP, "video", "onscreen.json"), "w"), ensure_ascii=False, indent=1)
print("onscreen.json OK:", len(code), "dong code,", len(out), "dong output,", len(TAB), "hang bang;", RATIO)
