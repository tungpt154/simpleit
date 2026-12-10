"""Mẫu 5 dòng của nhịp 8 (chỉ để chạy ruff, không phải code chạy được: d, order_date là tham số giả).
Chạy:  ruff check --isolated --select PLR2004 ruff_sample.py   (xem ruff_output.txt)
"""
from datetime import timedelta
r1 = d <= 1
r2 = d <= 14
r3 = order_date + timedelta(days=14)
r4 = d == 2
