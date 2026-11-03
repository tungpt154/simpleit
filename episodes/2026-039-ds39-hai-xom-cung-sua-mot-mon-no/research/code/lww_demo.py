#!/usr/bin/env python3
"""ds39 — mô phỏng xung đột ghi giữa hai nơi cùng được ghi (multi-leader).

Không phải code lên màn hình. Chỉ để kiểm chứng ba điều trong research/notes.md:
  1. "Ghi sau cùng thì thắng" (LWW) giữ một bản, bản kia mất (RFC 677; Riak docs).
  2. Khi đồng hồ lệch, bản "thắng" có thể là bản thật ra ghi TRƯỚC
     (RFC 677 Conclusion; SQL Server P2P docs).
  3. Giữ cả hai phiên bản (siblings) + biết bản gốc chung thì mới gộp đúng
     theo nghĩa nghiệp vụ (CouchDB docs §2.3.7; Bayou §4).

Số liệu là giả định của truyện (ASSUMPTION): nợ ban đầu 10 quan;
Đình Sinh ghi chị Lái trả 3 quan -> 7; làng Chài ghi chị Lái vay thêm 2 -> 12.
Chạy: python3 -I lww_demo.py
"""

from dataclasses import dataclass, field


@dataclass
class Version:
    value: int
    clock_ts: int          # giờ theo đồng hồ (trống) của nơi ghi
    origin: str            # nơi ghi
    true_time: int         # giờ thật (chỉ người mô phỏng biết)
    vv: dict = field(default_factory=dict)  # version vector: {nơi: số lần ghi}


def lww(a: Version, b: Version) -> Version:
    """Last-write-wins như RFC 677: so (timestamp, id nơi ghi), lấy cái lớn hơn."""
    return a if (a.clock_ts, a.origin) > (b.clock_ts, b.origin) else b


def concurrent(a: dict, b: dict) -> bool:
    """Hai version vector không cái nào <= cái nào -> hai lần ghi đồng thời."""
    keys = set(a) | set(b)
    a_le_b = all(a.get(k, 0) <= b.get(k, 0) for k in keys)
    b_le_a = all(b.get(k, 0) <= a.get(k, 0) for k in keys)
    return not a_le_b and not b_le_a


def main() -> None:
    base = Version(10, clock_ts=100, origin="dinh-sinh", true_time=100,
                   vv={"dinh-sinh": 1})
    print(f"Ban dau ca hai noi: so du = {base.value} quan, vv={base.vv}")
    print("Duong ngap. Hai noi ghi doc lap, khong noi nao thay ban cua noi kia.\n")

    # Trống làng Chài đánh chậm 30 đơn vị so với giờ thật (clock skew, giả định).
    CHAI_SKEW = -30

    ds = Version(base.value - 3, clock_ts=110, origin="dinh-sinh", true_time=110,
                 vv={"dinh-sinh": 2})
    chai = Version(base.value + 2, clock_ts=120 + CHAI_SKEW, origin="lang-chai",
                   true_time=120, vv={"dinh-sinh": 1, "lang-chai": 1})

    for v in (ds, chai):
        print(f"{v.origin:10s} ghi {v.value:2d} quan | gio that={v.true_time} "
              f"| gio theo trong cua minh={v.clock_ts} | vv={v.vv}")

    print("\nThong duong, dong bo:")
    print(f"  Hai lan ghi dong thoi (vv khong so sanh duoc)? {concurrent(ds.vv, chai.vv)}")

    w = lww(ds, chai)
    loser = chai if w is ds else ds
    really_last = max((ds, chai), key=lambda v: v.true_time)
    print(f"\n[LWW] giu: {w.value} quan (cua {w.origin}); "
          f"mat: {loser.value} quan (cua {loser.origin})")
    print(f"      lan ghi that su sau cung la cua {really_last.origin} "
          f"-> LWW chon {'DUNG' if w is really_last else 'NHAM'} vi trong lech")

    w0 = lww(Version(ds.value, 110, "dinh-sinh", 110),
             Version(chai.value, 120, "lang-chai", 120))
    print(f"      (neu trong khong lech: LWW giu {w0.value} quan — van mat mot lan sua)")

    print(f"\n[Giu ca hai] siblings = {[ds.value, chai.value]} -> can nguoi/ung dung gop")
    merged = base.value + (ds.value - base.value) + (chai.value - base.value)
    print(f"  Gop theo nghiep vu (biet ban goc {base.value}: tra 3, vay them 2) "
          f"= {merged} quan")
    print(f"  -> ca 7 lan 12 deu khong phai so dung; can biet ban goc va tung thay doi.")


if __name__ == "__main__":
    main()
