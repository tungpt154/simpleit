# hashing-vs-encryption — Hash, encryption và Base64 khác nhau thế nào

- **Tập dùng:** SEC-06 · **Cập nhật:** 2026-12-07 · **Fact-check bởi:** CHƯA (research xong ở 2026-092-sec06; chờ FACT-CHECK GATE)
- **Một câu:** Hash cho ra digest độ dài cố định và (về mặt tính toán) không đảo ngược được; encryption dùng khoá và giải mã lại được bản gốc; Base64 chỉ là encoding, không bảo mật.

## Khẳng định (đã research, chờ fact-check)

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | Hash function: chuỗi bit độ dài bất kỳ -> độ dài cố định; tính chất one-way = "computationally infeasible to find any input that maps to any pre-specified output" | https://csrc.nist.gov/glossary/term/hash_function (SP 800-57 Pt1 Rev5, SP 800-175B Rev1) | A | 2026-12-07 | sec06 |
| K2 | SHA-2 là "iterative, one-way hash functions"; SHA-256 digest 256 bit, message < 2^64 bit; đổi message -> digest khác với xác suất rất cao | https://csrc.nist.gov/pubs/fips/180-4/upd1/final (PDF §1, Fig.1) | A | 2026-12-07 | sec06 |
| K3 | Encryption = plaintext -> ciphertext bằng thuật toán và khoá; đảo lại gọi là decryption | https://csrc.nist.gov/glossary/term/encryption | A | 2026-12-07 | sec06 |
| K4 | "Passwords should not be stored using reversible encryption - secure password hashing algorithms should be used instead." | https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html | A | 2026-12-07 | sec06 |
| K5 | Hashing one-way, encryption two-way; encryption hợp dữ liệu cần hiển thị lại (vd. địa chỉ) | https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html (Background) | A | 2026-12-07 | sec06 |
| K6 | Hàm băm mật khẩu tốt phải tunable, slow, có salt; `sha1(password)`/SHA-256 thuần không phù hợp | https://docs.python.org/3/library/hashlib.html | A | 2026-12-07 | sec06 |
| K7 | Base encoding không cung cấp "computational confidentiality" | https://datatracker.ietf.org/doc/html/rfc4648 §12 | A | 2026-12-07 | sec06 |
| K8 | Fernet: không đọc/sửa được nếu thiếu khoá; AES-128-CBC + HMAC-SHA256; khoá phải giữ bí mật | https://cryptography.io/en/latest/fernet/ | A | 2026-12-07 | sec06 |

## Sắc thái và hiểu lầm phổ biến
- NIST: "computationally infeasible", không phải "impossible". Nói "không có cách thực tế để đảo ngược".
- Không "giải hash" được, nhưng input dễ đoán vẫn bị đoán thử rồi băm so khớp (brute force) -> mật khẩu cần hash chậm + salt.
- Hash thuần tất định; hash có salt và Fernet thì cùng input ra output khác nhau.
- Hash thuần phát hiện thay đổi, không chống giả mạo (cần HMAC/chữ ký, chưa research).
- Độ an toàn của encryption phụ thuộc giữ bí mật khoá; khoá lưu tách khỏi dữ liệu, không hard-code, không commit.
- Base64 là encoding, ai cũng giải được.

## Không được nói (đã bị bác hoặc không có nguồn)
- "Hash không thể bị đảo ngược" kiểu tuyệt đối; "SHA-256 chưa từng/không bao giờ bị phá" (không có nguồn).
- "SHA-256 là cách lưu mật khẩu".
- Vụ lộ dữ liệu thật làm ví dụ (chưa mở được nguồn A/B).
- Lập luận "độ dài cố định nên mất thông tin nên không đảo ngược" như khẳng định có nguồn.

## Ví dụ và demo dùng lại được
- Code chạy được: `episodes/2026-092-sec06-hashing-va-encryption-co-giong-nhau/research/code/demo.py` (Python 3.9.6, cryptography 50.0.1, 2026-12-07; output.txt).
