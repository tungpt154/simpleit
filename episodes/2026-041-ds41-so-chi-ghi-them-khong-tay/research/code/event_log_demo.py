"""Minh hoạ event sourcing tối giản cho ds41 (ví dụ giả định, không phải thư viện thật).

Kiểm 4 ý: (1) số dư = phát lại các sự kiện; (2) sửa sai bằng sự kiện bù, không sửa dòng cũ;
(3) snapshot + phát lại phần sau = phát lại từ đầu; (4) hỏi được số dư tại bất kỳ thời điểm nào.
Đơn vị "quan" là minh hoạ (ASSUMPTION).
"""
from dataclasses import dataclass


@dataclass(frozen=True)  # frozen: sự kiện không sửa được sau khi tạo
class Event:
    seq: int
    who: str
    kind: str      # "vay" | "tra" | "dinh_chinh"
    amount: int    # dương = nợ tăng, âm = nợ giảm (đã quy dấu khi ghi)
    note: str = ""


class Ledger:
    def __init__(self):
        self._events: list[Event] = []

    def append(self, who, kind, amount, note=""):
        e = Event(len(self._events) + 1, who, kind, amount, note)
        self._events.append(e)          # chỉ ghi thêm; không có hàm sửa/xoá
        return e

    def events(self, who=None, upto=None):
        return [e for e in self._events
                if (who is None or e.who == who) and (upto is None or e.seq <= upto)]

    def replay(self, who, start_balance=0, after=0, upto=None):
        bal = start_balance
        for e in self.events(who, upto):
            if e.seq > after:
                bal += e.amount
        return bal


if __name__ == "__main__":
    s = Ledger()
    s.append("Lai", "vay", +10, "vay 10 quan")
    s.append("Lai", "tra", -3, "tra 3 quan")
    s.append("Hai", "vay", +5, "vay 5 quan")
    wrong = s.append("Lai", "tra", -4, "ghi nham: thuc ra tra 2 quan")
    s.append("Lai", "dinh_chinh", +2, f"dinh chinh dong {wrong.seq}: tra 2 chu khong phai 4")
    snap_seq, snap_bal = 5, s.replay("Lai", upto=5)   # chốt số dư tại dòng 5
    s.append("Lai", "vay", +6, "vay 6 quan")
    s.append("Lai", "tra", -1, "tra 1 quan")

    print("Cac dong cua chi Lai:")
    for e in s.events("Lai"):
        print(f"  #{e.seq} {e.kind:10s} {e.amount:+d}  ({e.note})")
    full = s.replay("Lai")
    via_snap = s.replay("Lai", start_balance=snap_bal, after=snap_seq)
    print("So du phat lai tu dau      :", full)
    print(f"So du tu snapshot (#{snap_seq}={snap_bal}) :", via_snap)
    print("Khop nhau                  :", full == via_snap)
    print("So du tai dong #2          :", s.replay("Lai", upto=2))
    print("Dong ghi nham van con      :", wrong in s.events("Lai"))
    try:
        wrong.amount = -2
    except Exception as ex:
        print("Thu sua dong cu            :", type(ex).__name__)
    print("So dong ca so / cua chi Lai:", len(s.events()), "/", len(s.events("Lai")))
