# Code — mini_reverse_proxy.py (MINH HOA, không phải production)

- Môi trường: Python 3.9.6 (macOS, Darwin), chỉ thư viện chuẩn (`http.server`, `urllib`), chạy `python3 -I mini_reverse_proxy.py`.
- Chạy ngày 2026-12-08, exit code 0, output lưu ở `output.txt` (do chính code in ra, kèm assert).
- Chỉ lắng nghe 127.0.0.1, cổng do hệ điều hành chọn; hai backend giả A và B; proxy chuyển `/app/...` tới A, `/api/...` tới B (cắt tiền tố).
- Đóng sạch: `shutdown()` + `server_close()` + `join()` trong `finally`; kiểm tra không còn tiến trình treo.
- Chưa chạy trên Python 3.12+; không dùng API nào mới, nhưng chưa kiểm.
- Giới hạn của bản minh hoạ: chỉ GET, không streaming, không chuyển header hop-by-hop đúng chuẩn, không TLS, không timeout/retry tinh vi, không bảo mật.
