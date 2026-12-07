# Code SEC-03 — mô phỏng CSRF (phòng thủ/giáo dục)
- Chạy: `python3 -I demo.py` (output lưu ở `output.txt`)
- Python 3.9.6 (macOS, Darwin), chỉ thư viện chuẩn (`hmac`, `secrets`). Ngày chạy: 2026-12-07.
- "Server" là hàm nhận dict request; không mạng, không HTML, không trang tấn công. Tên miền `*.example`, dữ liệu giả.
- Giới hạn: mô phỏng KHÔNG chứng minh việc trình duyệt gửi cookie; việc đó là giả định được mô hình hoá (dict `forged` có sẵn cookie), nguồn là [S3][S4].

## Code trên hình là bản rút gọn của `demo.py` (cập nhật 2026-12-07, theo delta fact-check m5)
- Các khối code S3/S4/S5 hiện trên video là **bản rút gọn** của `demo.py`, không phải trích nguyên văn: đổi tên biến cho ngắn (`cookie`, `amount`, `OK` thay `TRUSTED_ORIGIN`, `balance` thay `BALANCES[...]`), S4 chia điều kiện `if not token or not hmac.compare_digest(...)` thành hai `if` (cùng trả 403), S5 chỉ hiện phần Origin.
- `onscreen_csrf.py` chạy thật từng khối (trong hàm bọc), so với `transfer_cookie_only/with_token/with_origin` của `demo.py` trên 7 bộ đầu vào (kể cả `token=None`, `token=""`, token sai, thiếu Origin, thiếu cookie), assert: kết quả khớp, `token=None` -> 403 (không ném `TypeError`), mỗi dòng ≤ 27 ký tự, ASCII. Ra `video/onscreen.json` (chuỗi trên hình do máy sinh).
- Chạy: `python3 research/code/onscreen_csrf.py` (Python 3.9+).
