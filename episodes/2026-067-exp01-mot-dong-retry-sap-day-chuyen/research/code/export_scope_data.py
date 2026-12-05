#!/usr/bin/env python3
"""Xuất mảng tải theo giây của retry_sim.py (KHÔNG sửa file mô phỏng) sang ../../video/data.json cho phim oscilloscope-math.
Chạy: python3 export_scope_data.py   (Python 3.9+, chỉ thư viện chuẩn)
Đối chiếu: từng mảng "tải vào" / "OK" được so với output.txt (assert) trước khi ghi.
"""
import importlib.util, json, math, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("retry_sim", os.path.join(HERE, "retry_sim.py"))
sim = importlib.util.module_from_spec(spec); spec.loader.exec_module(sim)

names = ["A", "B", "C", "D", "E"]
res = [sim.run(n, k, d, b) for n, k, d, b in sim.POLICIES]
data = {"N": sim.N, "OUT_START": sim.OUT_START, "OUT_END": sim.OUT_END, "CAPACITY": sim.CAPACITY,
        "OVERLOAD_GOODPUT": sim.OVERLOAD_GOODPUT, "TICKS": sim.TICKS, "seed": sim.SEED,
        "offered": {}, "ok": {}, "retries_in": {}}
for nm, (name, rows, dropped, backlog) in zip(names, res):
    data["offered"][nm] = [r[2] for r in rows]
    data["ok"][nm] = [r[3] for r in rows]
    data["retries_in"][nm] = [r[1] for r in rows]
    assert all(r[2] == sim.N + r[1] for r in rows), "L = N + R phải đúng ở mọi giây"

# đối chiếu với output.txt
txt = open(os.path.join(HERE, "output.txt"), encoding="utf-8").read().split("=" * 78)[1:]
assert len(txt) == 5
for nm, block in zip(names, txt):
    lines = block.splitlines()
    def grab(prefix, cont):
        i = next(k for k, l in enumerate(lines) if l.startswith(prefix))
        nums = [int(x) for x in lines[i].split(":", 1)[1].split()] + [int(x) for x in lines[i + 1].split(")", 1)[1].split()]
        return nums
    off = grab("tải vào:", True); ok = grab("OK:", True)
    assert off == data["offered"][nm], (nm, "offered khác output.txt")
    assert ok == data["ok"][nm], (nm, "ok khác output.txt")
    m = re.search(r"đỉnh tải = (\d+) req/s", block); assert int(m.group(1)) == max(off)
assert data["offered"]["A"][44] == 2340 and data["offered"]["A"][15] == 600
assert max(data["offered"]["B"]) == 400 and data["offered"]["B"][44] == 335
assert max(data["offered"]["E"]) == 112 and data["offered"]["E"][44] == 100
assert data["OVERLOAD_GOODPUT"] == 40 and data["CAPACITY"] == 150
out = os.path.join(HERE, "..", "..", "video", "data.json")
json.dump(data, open(out, "w"), indent=1)
print("data.json ghi", os.path.abspath(out), "· khớp output.txt cho A..E (offered, ok)")
