# Code — SEC-05 (password plain vs salt+hash)

- `demo.py`: DB giả trong bộ nhớ (alice, bob cùng mật khẩu mẫu `Summer2026!`, giả định). In hai chế độ; có assert đúng/sai mật khẩu, hai user cùng mật khẩu -> salt khác và hash khác.
- Chạy: `python3 -I demo.py`. Output thật: `output.txt` (chạy 2026-12-07, hai môi trường). Salt/hash ngẫu nhiên nên giá trị hex đổi mỗi lần chạy; khi lên hình phải lấy đúng một lần chạy và chụp lại.
- Môi trường: macOS; (1) Python 3.9.6 + LibreSSL 2.8.3 (/usr/bin/python3): phần PBKDF2 chạy, **không có `hashlib.scrypt`**; (2) Python 3.12.12 + OpenSSL 3.5.5: chạy cả scrypt.
- Phiên bản tối thiểu (docs.python.org 3.15.2, đọc 2026-12-07): `hashlib.pbkdf2_hmac` Added 3.4 (từ 3.12 chỉ có khi build với OpenSSL); `hashlib.scrypt` Added 3.6, cần build có OpenSSL hỗ trợ scrypt (thực tế: bản 3.9.6 + LibreSSL 2.8.3 không có); `secrets` Added 3.6.
- Lưu ý scrypt: tham số OWASP N=2^17 cần ~128 MiB, `maxmem` mặc định (32 MiB theo docs) -> `ValueError: memory limit exceeded`; phải đặt `maxmem` (demo dùng 256 MiB).
- Demo chọn PBKDF2-HMAC-SHA256 600,000 lần lặp vì chạy được trên cả hai môi trường và là mức OWASP ghi. Argon2id (OWASP ưu tiên số 1) KHÔNG có trong stdlib Python; không demo (cần thư viện ngoài).
- Không có thời gian đo/benchmark nào được ghi trong output.
