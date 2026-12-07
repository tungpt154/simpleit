# Code — SEC-07 JWT (HS256, stdlib)

- `snippet.py`: phần code lên hình (Python 3, chỉ stdlib `base64, hashlib, hmac, json`), mọi dòng ≤ 27 ký tự (thụt lề 2 khoảng trắng). Gồm `make` (tạo token HS256 với khoá GIẢ `fake-lab-key-`×3 = 39 byte ≥ 32 byte theo RFC 7518 §3.2) và `verify` (kiểm signature bằng `hmac.compare_digest`, sau đó kiểm `exp`).
- `demo.py`: import `snippet`, chạy và assert: 3 phần header.payload.signature; payload đọc được chỉ bằng base64url decode (không cần khoá); sửa payload / đổi 1 ký tự payload → verify False; token hết hạn (now >= exp) → False; khoá khác → False; vector HS256 của OWASP cheat sheet (token mẫu `eyJhbGciOiJIUzI1NiIs...`) tính lại ra đúng signature `KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30`.
- Chạy: `python3 demo.py` (không cần pip). Output thật: `output.txt` (exit 0, "ALL ASSERTS PASSED").
- Môi trường: Python 3.9.6, macOS (Darwin 27.2.0), chạy 2026-12-07. Không cần thư viện bên thứ ba. PyJWT KHÔNG cài/không kiểm API ⇒ không nêu trong video.
- Token trong demo là tất định (JSON không timestamp), nên chuỗi token trong `output.txt` có thể lên hình; `exp = 2000000000` (giả định, ví dụ), `now` truyền tay để demo ổn định.
- Phạm vi an toàn: chỉ tạo token HỢP LỆ bằng khoá giả của chính demo để minh hoạ verify. Không có `alg=none`, không giả mạo token của hệ thống nào. "Sửa payload" chỉ để cho thấy verify thất bại.
- Lưu ý khoá của vector OWASP: bản OWASP chỉ in token, không in khoá; khoá `a-string-secret-at-least-256-bits-long` (khoá mẫu công khai của jwt.io, nguồn hạng C) được xác định bằng cách tính lại, khớp signature. Không đưa lên hình như "bằng chứng nguồn A".
- Cách đọc kết quả `exp`: so `exp > now`; `exp == now` bị từ chối (RFC 7519 §4.1.4: thời điểm hiện tại phải TRƯỚC `exp`). Không có "leeway" trong demo (RFC cho phép vài phút, tuỳ chọn).
