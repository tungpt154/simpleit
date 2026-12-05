# Demo tuỳ chọn: gọi hàm vs HTTP loopback

- File: `call_vs_network.py` (chỉ thư viện chuẩn, Python 3). Chạy: `python3 call_vs_network.py`. Output: `output.txt`.
- Môi trường đo: Python 3.9.6, macOS 27.2.1 (arm64, Apple M4 Pro), ngày 2026-11-28.
- Đo: trung vị của 2000 lần gọi `add(1, 2)` trực tiếp, so với cùng phép tính qua HTTP/1.1 keep-alive tới server `http.server` trên 127.0.0.1 (cùng máy, không mạng vật lý, không TLS, không serialize phức tạp).
- Kết quả (trung vị qua 5 lần): hàm ~0,1 µs (độ phân giải đồng hồ ~0,04 µs nên con số hàm thô), HTTP loopback ~115 µs; tỉ lệ dao động ~900–1400 lần giữa các lần chạy.
- Giới hạn: đây KHÔNG phải độ trễ mạng thật (mạng thật chậm hơn nữa và có lỗi một phần). Con số chỉ minh hoạ bậc độ lớn trên máy này; **khuyến nghị không đưa số lên video** (xem notes.md). Nếu muốn nói, chỉ nói định tính.
