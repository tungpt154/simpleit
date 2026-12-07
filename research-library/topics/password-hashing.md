# password-hashing — Lưu mật khẩu: hash chậm + salt, không plain text

- **Tập dùng:** SEC-05 (`2026-091`), SEC-06 (dùng chung, phần riêng) · **Cập nhật:** 2026-12-07 · **Trạng thái:** research xong; **CHỜ FACT-CHECK GATE** (chưa passed). Dùng lại vẫn phải mở lại OWASP/NIST/Python docs (tài liệu sống, quy tắc 3 tháng).
- **Một câu:** Lưu hash của mật khẩu bằng hàm băm mật khẩu chậm có tham số chi phí và salt ngẫu nhiên riêng cho từng mật khẩu, không lưu plain text, không dùng hash nhanh thuần.

## Khẳng định (chờ fact-check)

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | "Passwords should never be stored in plain text"; dùng hàm chậm như Argon2id, bcrypt, PBKDF2; salt duy nhất cho mỗi mật khẩu; SHA-256 nhanh không phù hợp | https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html | A | 2026-12-07 | sec05 S1 |
| K2 | OWASP hiện hành: Argon2id tối thiểu 19 MiB/2 lần lặp/p=1; không có thì scrypt N=2^17,r=8,p=1; bcrypt legacy (work factor >= 10, 72 byte); cần FIPS-140: PBKDF2-HMAC-SHA256 >= 600,000 | cùng URL K1 (mục tóm tắt, scrypt, bcrypt, PBKDF2) | A | 2026-12-07 | sec05 S1 |
| K3 | NIST SP 800-63B-4 §3.1.1.2: mật khẩu "salted and hashed" bằng password hashing scheme có cost factor; salt >= 32 bit; lưu cả salt và hash; cost tăng theo thời gian | https://pages.nist.gov/800-63-4/sp800-63b.html | A | 2026-12-07 | sec05 S2 |
| K4 | NIST (Usability, Passwords): dùng mật khẩu khác nhau cho từng dịch vụ để tránh "password stuffing" (mật khẩu lộ từ site này thử ở site khác) | cùng URL K3 | A | 2026-12-07 | sec05 S2 |
| K5 | CWE-256 Plaintext Storage of a Password; giảm thiểu: lưu hash. CWE-257: lưu dạng khôi phục được (kể cả mã hoá) không hơn plaintext đáng kể | https://cwe.mitre.org/data/definitions/256.html ; .../257.html | A | 2026-12-07 | sec05 S3, S4 |
| K6 | Python docs: password hashing tốt phải "tunable, slow, and include a salt"; `pbkdf2_hmac` (3.4), `scrypt` (3.6; `maxmem` mặc định 32 MiB), `secrets` (3.6); salt nên >= ~16 byte từ `os.urandom()` | https://docs.python.org/3/library/hashlib.html ; .../secrets.html (bản 3.15.2) | A | 2026-12-07 | sec05 S5, S6 |
| K7 | Tự chạy: demo plain vs salt+PBKDF2-HMAC-SHA256 600,000; 2 user cùng mật khẩu → salt/hash khác; Python 3.9.6/LibreSSL 2.8.3 KHÔNG có `hashlib.scrypt`; Python 3.12.12/OpenSSL 3.5.5 có (N=2^17 cần `maxmem`) | `episodes/2026-091-sec05-khong-luu-password-plain-text/research/code/demo.py` + `output.txt` | A (tự chạy) | 2026-12-07 | sec05 S9 |

## Sắc thái và hiểu lầm phổ biến
- Hash một chiều nhưng vẫn bị ĐOÁN được (băm ứng viên rồi so); hàm chậm + mật khẩu mạnh làm việc này đắt (OWASP "When Password Hashes Can Be Cracked").
- Salt không bí mật (lưu cùng hash); pepper mới là bí mật, lưu tách DB.
- Thứ tự OWASP: Argon2id > scrypt > bcrypt (legacy) ; PBKDF2 khi cần FIPS. Không ngang hàng.
- Argon2id không có trong stdlib Python; ví dụ stdlib dùng PBKDF2 hoặc scrypt (scrypt phụ thuộc build OpenSSL).
- OWASP không nêu độ dài salt; NIST >= 32 bit; docs Python ~16 byte+.
- NIST SP 800-63B-4 không nêu tên Argon2/bcrypt/scrypt (ở các đoạn đã đọc).

## Không được nói (đã bị bác hoặc không có nguồn)
- Con số tốc độ crack/benchmark; % người dùng tái sử dụng mật khẩu; vụ rò rỉ có thật (chưa research).
- "NIST yêu cầu Argon2/bcrypt/scrypt"; "SHA-256 + salt là đủ"; "mã hoá mật khẩu cũng ổn"; "salt là bí mật"; "hash không thể bị bẻ".

## Ví dụ và demo dùng lại được
- Code chạy được: `episodes/2026-091-sec05-khong-luu-password-plain-text/research/code/demo.py` (2026-12-07; Python 3.9.6 và 3.12.12).
