# url_to_response.py
Môi trường: macOS (Darwin), Python 3.9.6, chỉ thư viện chuẩn. Chạy 2026-11-28.
Lệnh: `python3 url_to_response.py`. Server cục bộ 127.0.0.1, cổng tự chọn (cổng không in ra). Output ổn định lưu ở `output.txt`.
Chỉ minh hoạ: tách URL, getaddrinfo, connect, gửi GET, đọc status line. KHÔNG có DNS thật qua mạng, KHÔNG có TLS, bắt tay TCP do hệ điều hành thực hiện (code không thấy SYN/ACK). Là http, không https. Nếu getaddrinfo("localhost") trả ::1 trước thì ép AF_INET như trong code.
