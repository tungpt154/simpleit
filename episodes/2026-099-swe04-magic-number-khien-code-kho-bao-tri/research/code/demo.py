"""Ví dụ GIẢ ĐỊNH: chính sách đổi trả của một cửa hàng online (không phải hệ thống thật).

Bản A dùng số trần 14 ở 3 chỗ. Khi chính sách đổi thành 30 ngày, người sửa bỏ sót một chỗ.
Bản B dùng một hằng số RETURN_WINDOW_DAYS.
"""
from datetime import date, timedelta

ORDER_DATE = date(2026, 12, 1)
TODAY = date(2026, 12, 20)  # 19 ngày sau khi mua


# ---------- Bản A: số trần, đã "sửa" 14 -> 30 nhưng sót chỗ thứ 3 ----------
def can_return_a(order_date, today):
    return (today - order_date).days <= 30  # đã sửa


def notice_a():
    return "Bạn được đổi trả trong 30 ngày."  # đã sửa


def return_deadline_a(order_date):
    return order_date + timedelta(days=14)  # SÓT: vẫn là 14


# ---------- Bản B: hằng số, sửa một chỗ ----------
RETURN_WINDOW_DAYS = 30  # chính sách mới (trước đây là 14)


def can_return_b(order_date, today):
    return (today - order_date).days <= RETURN_WINDOW_DAYS


def notice_b():
    return f"Bạn được đổi trả trong {RETURN_WINDOW_DAYS} ngày."


def return_deadline_b(order_date):
    return order_date + timedelta(days=RETURN_WINDOW_DAYS)


def main():
    print("== Bản A (số trần, sót 1 chỗ) ==")
    print("can_return:", can_return_a(ORDER_DATE, TODAY))
    print("thông báo :", notice_a())
    print("hạn đổi trả:", return_deadline_a(ORDER_DATE).isoformat())
    dl = return_deadline_a(ORDER_DATE)
    print("mâu thuẫn : cho phép đổi hôm nay nhưng hạn đã qua =", can_return_a(ORDER_DATE, TODAY) and TODAY > dl)
    print()
    print("== Bản B (hằng số) ==")
    print("can_return:", can_return_b(ORDER_DATE, TODAY))
    print("thông báo :", notice_b())
    print("hạn đổi trả:", return_deadline_b(ORDER_DATE).isoformat())
    dl = return_deadline_b(ORDER_DATE)
    print("mâu thuẫn : ", can_return_b(ORDER_DATE, TODAY) and TODAY > dl)
    print()
    print("Lưu ý: hằng số đúng nghĩa chỉ khi giá trị đúng; đặt RETURN_WINDOW_DAYS = 3 sai vẫn chạy.")


if __name__ == "__main__":
    main()
