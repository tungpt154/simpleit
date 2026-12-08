# Code — deadlock_demo.py
- Môi trường: Python 3.9.6, macOS (Darwin arm64), chạy 2026-12-08. Chỉ dùng stdlib (`threading`, `time`).
- Chạy: `timeout 30 python3 research/code/deadlock_demo.py buggy` / `... fixed`
- `buggy`: A lấy lock_1 rồi lock_2; B lấy lock_2 rồi lock_1. Có `sleep(0.1)` giữa hai lần lấy để ép xen kẽ (trong thực tế xen kẽ chỉ xảy ra NGẪU NHIÊN, xem OSTEP [S1]). Lần lấy khoá thứ hai dùng `acquire(timeout=1.0)` nên chương trình kết thúc ~1.6 s, không treo.
- `fixed`: cả hai lấy lock_1 rồi lock_2; kết thúc ~0.2 s, cả hai lấy được.
- Kết quả: 10 lần mỗi bản (`run_output.txt`): buggy 10/10 cả hai luồng hết giờ; fixed 10/10 cả hai lấy được cả hai khoá.
- Lưu ý: "hết giờ" = đã bỏ chờ nhờ timeout, KHÔNG phải Python tự phát hiện deadlock. Không có timeout thì hai luồng chờ mãi.
- Một bản nháp đầu dùng Barrier có race với timeout nên cho kết quả không ổn định (đã bỏ).
