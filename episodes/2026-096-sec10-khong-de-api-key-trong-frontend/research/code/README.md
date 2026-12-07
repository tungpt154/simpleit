# Code — SEC-10 API key trong frontend

- File: `demo.py` (Python 3, chỉ stdlib, có assert). Chạy: `python3 demo.py` (cũng chạy được với `python3 -I demo.py`).
- Môi trường chạy 2026-12-07: Python 3.9.6, macOS (Darwin 27.2.0). Không cần thư viện ngoài.
- Output thật: `output.txt` (exit 0, "ALL ASSERTS PASSED"). Output tất định (không có số ngẫu nhiên/thời gian).
- Mọi key (`demo-key-7f3a9c21`, `demo-key-5b8e0d44`) là **GIẢ, ví dụ giả định**, không thuộc dịch vụ nào. `api.example.com` là tên miền dành cho tài liệu. Regex `demo-key-[0-9a-f]{8}` chỉ khớp tiền tố giả của bài; KHÔNG phải công cụ quét key và không dùng trên site thật.
- Phần "bundle" chỉ là chuỗi JS giả viết tay để mô phỏng; không đo gì về bundle thật (minify, source map...).
- `os.environ["DEMO_API_KEY"] = ...` trong demo chỉ mô phỏng việc server được cấp biến môi trường; trên server thật biến do hệ thống deploy/secrets manager đặt, không viết vào code. OWASP nói biến môi trường "không được khuyến nghị trừ khi các cách khác không khả thi" (Secrets Mgmt §5.1, ngữ cảnh container) -> nói "ở server (vd. biến môi trường)", không nói đây là cách tốt nhất.
- Code trên hình: các mảng `ON_SCREEN_*` cuối file, mỗi dòng <= 27 ký tự (assert); dài nhất 26.
