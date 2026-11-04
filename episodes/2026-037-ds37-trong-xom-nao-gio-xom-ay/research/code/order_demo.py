#!/usr/bin/env python3
"""Mo phong (gia dinh, khong phai so lieu that): xep thu tu bang gio ghi tren thu
khi dong ho hai noi lech nhau, so voi danh so tai mot tram khi nhan.

Tinh huong theo brief ds37 (don vi: phut tinh tu nua dem, gio "that" la gio
chung tuong tuong; gio Mao = 5-7h, gio Thin = 7-9h theo cach chia 12 gio):
  - Lang Che gui thu luc 6:00 (gio that). Trong lang Che nhanh hon 90 phut
    -> thu ghi 7:30 = gio Thin.
  - Dinh Sinh gui thu luc 6:30 (gio that). Trong Dinh Sinh dung -> thu ghi
    6:30 = gio Mao.
  - Thu lang Che di lau (duong xa), thu Dinh Sinh toi tram nhanh.
Ket qua mong doi:
  1) Xep theo gio ghi tren thu -> Dinh Sinh truoc (SAI so voi thu tu gui that).
  2) Tram danh so khi nhan -> Dinh Sinh so 1, lang Che so 2: mot thu tu ma ai
     cung dung chung, nhung cung KHONG phai thu tu gui that.
  3) Dieu kien de gio ghi xep dung: do lech < khoang cach that giua hai viec
     (y cua Lamport 1978: epsilon/(1-kappa) <= mu, o day bo qua kappa).
Chay: python3 -I order_demo.py
"""
from dataclasses import dataclass

CHI = ["Ty", "Suu", "Dan", "Mao", "Thin", "Ty.", "Ngo", "Mui", "Than", "Dau",
       "Tuat", "Hoi"]  # "Ty." = gio Ti (9-11h), viet khong dau de khoi trung "Ty"


def gio(m: int) -> str:
    """Ten gio (12 gio, gio Ty bat dau 23h) cho phut m tinh tu nua dem."""
    h = (m // 60) % 24
    return f"{h:02d}:{m % 60:02d} gio {CHI[((h + 1) // 2) % 12]}"


@dataclass
class Letter:
    village: str
    sent_true: int      # gio gui that (khong ai trong lang biet)
    clock_offset: int   # trong lang do lech bao nhieu so voi gio that
    travel: int         # thoi gian thu di toi tram

    @property
    def stamped(self) -> int:
        return self.sent_true + self.clock_offset

    @property
    def arrives(self) -> int:
        return self.sent_true + self.travel


def order(letters, key):
    return [l.village for l in sorted(letters, key=key)]


def run(gap: int, skew: int):
    che = Letter("lang Che", sent_true=360, clock_offset=skew, travel=3 * 24 * 60)
    ds = Letter("Dinh Sinh", sent_true=360 + gap, clock_offset=0, travel=10)
    letters = [che, ds]
    truth = order(letters, key=lambda l: l.sent_true)
    by_stamp = order(letters, key=lambda l: l.stamped)
    by_arrival = order(letters, key=lambda l: l.arrives)
    print(f"gap={gap:3d} phut, lech trong lang Che={skew:+4d} phut")
    print(f"  gui that       : {truth}")
    print(f"  theo gio tren thu: {by_stamp}  (che ghi {gio(che.stamped)}, ds ghi {gio(ds.stamped)})"
          f"  -> {'DUNG' if by_stamp == truth else 'SAI'}")
    print(f"  so tai tram    : " + ", ".join(
        f"{n+1}={v}" for n, v in enumerate(by_arrival)) +
        f"  -> {'trung' if by_arrival == truth else 'KHAC'} thu tu gui that")


if __name__ == "__main__":
    print("== Tinh huong brief: lech 90 phut, hai viec cach nhau 30 phut")
    run(gap=30, skew=90)
    print("\n== Lech nho hon khoang cach: lech 20 phut, cach nhau 30 phut")
    run(gap=30, skew=20)
    print("\n== Lech bang 0 nhung thu lang Che van di 3 ngay")
    run(gap=30, skew=0)
