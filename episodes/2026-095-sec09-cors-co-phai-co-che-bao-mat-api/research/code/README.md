# Code — SEC-09 CORS

- `demo.py`: server `http.server` local, cổng ngẫu nhiên (cổng 0), chỉ stdlib, dữ liệu giả. Chạy: `python3 demo.py`. Output thật: `output.txt` (exit 0, "ALL ASSERTS PASSED").
- Môi trường chạy 2026-12-07: Python 3.9.6, macOS (Darwin 27.2.0). Không cần cài thư viện.
- Chứng minh: (1) `urllib` gửi `Origin` lạ vẫn nhận 200 và đọc được body dù server chỉ cho phép `http://app.example`; (2) request tới server (server ghi lại); (3) POST `text/plain` (simple request) được xử lý; (4) endpoint riêng vẫn trả 401 nếu thiếu token, bất kể CORS; (5) quy tắc `*` + credentials.
- LƯU Ý: `browser_exposes()` và `needs_preflight()` là MÔ PHỎNG viết tay theo Fetch Standard §4.10 / MDN, KHÔNG phải trình duyệt thật. Trên video phải nói là mô phỏng. Demo không chạy trình duyệt, nên "trình duyệt chặn JS đọc response" dựa trên nguồn (MDN/Fetch), không do demo chứng minh.
- `needs_preflight` đơn giản hoá: bỏ qua `Range` (chỉ safelisted với một dải), giới hạn 128 byte của giá trị header, ReadableStream, XHR upload listener.
- `onscreen_sec09.py`: bản rút gọn lên hình, toàn bộ file mọi dòng ≤ 27 ký tự (kiểm bằng awk), chạy được, in `b'{}'`. Tên biến ngắn để vừa dòng; trên hình nên chỉ chiếu từng đoạn (header ACAO ở server, `Request(... Origin ...)` ở client).
