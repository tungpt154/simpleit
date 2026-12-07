# Code — SEC-06 hash vs encryption

- File: `demo.py` (Python 3, có assert). Chạy: `python3 demo.py` (không dùng `-I`, vì `cryptography` nằm ở user site-packages).
- Môi trường chạy 2026-12-07: Python 3.9.6, macOS (Darwin 27.2.0), `cryptography` 50.0.1 (cài sẵn, import được), `hashlib` stdlib.
- Output thật: `output.txt` (exit 0, "ALL ASSERTS PASSED").
- Lưu ý: token Fernet khác nhau mỗi lần chạy (có timestamp + IV ngẫu nhiên); chỉ hash SHA-256 là cố định. Không lên hình token cụ thể như thể là "đáp án".
- `cryptography` là thư viện BÊN THỨ BA (pip install cryptography), không nằm trong stdlib.
