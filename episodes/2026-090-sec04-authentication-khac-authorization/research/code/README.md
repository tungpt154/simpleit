# Code SEC-04 — demo toy authentication vs authorization (phòng thủ/giáo dục)
- Chạy: `python3 -I demo.py` (output lưu ở `output.txt`; có assert, cuối in `ALL ASSERTS PASSED`)
- Python: 3.9.6 (macOS, Darwin 27.2.0). Chỉ dùng thư viện chuẩn (không import gì).
- Ngày chạy: 2026-12-07
- Dữ liệu giả hoàn toàn (an/binh/chi, tài liệu giả); không mạng. Mật khẩu plaintext chỉ vì là đồ chơi (thực tế lưu hash, xem SEC-05).
- `login()` = authentication; `get_doc_no_authz()` = bản SAI (đăng nhập đúng là đọc được tài liệu của người khác); `get_doc()` = bản kiểm quyền (chủ sở hữu hoặc role admin, mặc định từ chối); `handle()` map sang 401/403/404 chỉ để minh hoạ.
- Lưu ý khi lên hình: dòng dài hơn ~27 ký tự phải chia dòng; trên hình dùng tên hàm/ký hiệu ngắn; kiểm lại bằng storyboard.
- Nhược điểm cố ý của toy: `get_doc` trả "not found" cho id không tồn tại TRƯỚC khi kiểm quyền, nên người lạ phân biệt được "không có" và "có nhưng cấm" (xem notes: 404 để che giấu).
