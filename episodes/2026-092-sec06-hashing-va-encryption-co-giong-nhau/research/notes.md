# Notes — Hashing và Encryption có giống nhau? (SEC-06)

Môi trường: Python 3.9.6, `cryptography` 50.0.1, ngày 2026-12-07. Nguồn: xem `sources.md`.

## 1. Khẳng định ĐÃ CÓ NGUỒN (dùng được)
1. **Hash function = hàm nhận chuỗi bit độ dài bất kỳ, trả chuỗi độ dài cố định.** NIST glossary [S1]. SHA-256: đầu vào < 2^64 bit, đầu ra (digest) 256 bit [S6]. Demo: đầu vào 5 byte và 1.000.000 byte đều ra 64 ký tự hex [S10]. Python: `digest_size` = 32 byte, `hexdigest()` dài gấp đôi `digest()` [S3].
2. **Tất định**: cùng input -> cùng output (đúng bản chất của hàm; chứng minh bằng assert [S10]). FIPS 180-4 nói gián tiếp: "Any change to a message will, with a very high probability, result in a different message digest" [S6].
3. **Đổi 1 ký tự -> digest khác hẳn**: FIPS 180-4 nói "very high probability" [S6] (KHÔNG nói "chắc chắn"). Demo: "hello" vs "hellp" khác 63/64 ký tự hex [S10] (đây là kết quả của ví dụ cụ thể, không phải quy luật "luôn khác ~98%").
4. **"Một chiều" theo NIST** [S1, S6]: tính chất *one-way* = "computationally infeasible to find any input that maps to any pre-specified output" (nghĩa: không khả thi về mặt tính toán, không phải "bất khả thi tuyệt đối/chứng minh được là không thể"). FIPS 180-4 gọi SHA-2 là "iterative, one-way hash functions" và nói không khả thi để tìm thông điệp ứng với một digest cho trước [S6]. OWASP viết gọn "hashing is a one-way function" [S8].
5. **Collision-resistant** (hai input khác nhau cùng output là "computationally infeasible") là tính chất riêng, NIST tách khỏi one-way [S1]. Ngoài phạm vi video; chỉ nhắc nếu cần.
6. **Encryption = biến plaintext thành ciphertext bằng thuật toán và KHOÁ** [S2]; nếu biến đổi đảo ngược được thì chiều ngược là *decryption*, khôi phục dữ liệu về trạng thái ban đầu [S2, SP 800-82r3]. OWASP: "encryption is a two-way function" [S8]. Fernet: không đọc/sửa được nếu không có khoá [S9]; demo: đúng khoá lấy lại "hello", sai khoá -> `InvalidToken` [S10].
7. **Mật khẩu: không mã hoá đảo ngược, dùng password hashing.** OWASP: "Passwords should not be stored using reversible encryption - secure password hashing algorithms should be used instead." [S4]; Password Storage: encryption cho kẻ tấn công lấy lại plaintext nên không hợp cho mật khẩu [S8].
8. **Dữ liệu cần đọc lại (ví dụ địa chỉ) -> mã hoá** [S8]. Khoá lưu tách khỏi dữ liệu, không hard-code, không commit vào version control [S4].
9. **Base64 không phải mã hoá**: RFC 4648 §12: "does not provide any computational confidentiality" [S5]; mục đích là biểu diễn dữ liệu trong môi trường chỉ hỗ trợ ASCII hoặc để xử lý bằng text editor [S5 §1]. Demo: giải Base64 không cần khoá [S10]. (Dùng được vì có nguồn; brief cho phép.)
10. **Dùng đúng chỗ**: kiểm tra toàn vẹn là mục đích thiết kế của SHA: "digests are used to detect whether messages have been changed" [S6 abstract].

## 2. Điểm của BRIEF KHÔNG đứng vững hoặc phải sửa lời
| # | Brief nói | Vấn đề | Cách nói đúng |
|---|---|---|---|
| A | "Hash là một chiều (không thể suy ngược)"; "một chiều theo nghĩa không thể" | NIST dùng "computationally infeasible" [S1,S6], không phải "impossible" | "Về mặt tính toán gần như không thể đảo ngược" / "không có cách thực tế để suy ngược" — không nói "không bao giờ", "không thể" tuyệt đối |
| B | "Không 'giải hash' ra bản gốc" | Đúng với "decrypt", nhưng đầu vào ngắn/dễ đoán (vd. mật khẩu phổ biến) có thể bị **đoán rồi băm thử** để so khớp — không phải đảo ngược hàm. Nguồn: S3 ("not resistant against brute-force") | Nói "không có phép giải ngược; kẻ tấn công chỉ có thể đoán thử rồi băm so khớp" (hedge, cite S3/S8). Đây là lý do mật khẩu cần hash chậm + salt |
| C | "Hash ... dùng ... lưu mật khẩu" (ý chính) | `sha256` thường **không phù hợp** để băm mật khẩu: Python docs "Naive algorithms such as sha1(password) are not resistant against brute-force attacks. A good password hashing function must be tunable, slow, and include a salt" và "SHA-256 ... is not suitable for hashing passwords" [S3]. OWASP: Argon2id/scrypt/bcrypt/PBKDF2 [S8] | Nếu demo dùng sha256, phải nói rõ "đây chỉ để minh hoạ hash; mật khẩu dùng hàm băm mật khẩu chậm có salt (xem tập trước)". KHÔNG để hình/lời hiểu là "SHA-256 là cách lưu mật khẩu" |
| D | "cùng đầu vào → cùng đầu ra" | Đúng với hàm hash thuần. Với password hash CÓ SALT, cùng mật khẩu ra các hash khác nhau (salt riêng mỗi mật khẩu [S8]). Với Fernet, cùng plaintext ra token khác nhau mỗi lần [S10] | Gắn "tất định" cho hash thuần (sha256); với mã hoá/ có salt nói riêng |
| E | "hash dùng kiểm tra toàn vẹn" | Hash thuần chỉ phát hiện thay đổi nếu digest gốc được lấy từ nguồn tin cậy; ai sửa được cả file lẫn hash thì qua mặt được. Chống giả mạo cần khoá (HMAC/chữ ký) — NGOÀI phạm vi, chưa mở nguồn riêng | Nói "phát hiện dữ liệu có bị đổi không" [S6]; không nói "chứng minh dữ liệu không bị giả mạo" |
| F | "mã hoá = hai chiều, hash = một chiều; chọn theo mục đích" | Đúng ở mức nhập môn, nhưng hash còn dùng ở nhiều chỗ (HMAC, chữ ký) — chỉ cần tránh nói "chỉ có hai việc" | OK với mốc "cần lấy lại dữ liệu -> mã hoá; chỉ cần kiểm tra khớp -> hash" [S4,S8]; thêm "ví dụ phổ biến" |
| G | Ví dụ mở đầu "có thật" | Chưa kiểm được vụ việc thật (xem sources.md) | Mở bằng demo toy "hello" / "hellp", không tên công ty |

## 3. Hiểu lầm phổ biến / sắc thái (scriptwriter đừng đơn giản hoá sai)
- "Hash là mã hoá không khoá" -> sai: encryption có decryption, hash không có phép ngược [S2,S6]. Nhưng đừng nói "hash an toàn hơn" — chúng giải bài toán khác nhau.
- "Base64 là mã hoá/làm mờ an toàn" -> sai [S5]. Base64 là *encoding*; cho ra chuỗi trông khó đọc nhưng ai cũng giải lại được — rất hợp với hook "cả ba đều trông như chuỗi khó đọc".
- "Mã hoá an toàn vì thuật toán phức tạp" -> độ an toàn phụ thuộc việc giữ bí mật KHOÁ [S9: "Anyone with this key is able to create and read messages"; S4 về lưu khoá]. Không nói "không ai giải được" nếu không nêu khoá.
- "Hash và encrypt mật khẩu đều được" -> sai: OWASP nói không dùng reversible encryption cho mật khẩu [S4].
- Hash độ dài cố định nên "mất thông tin" — đúng trực giác, nhưng chưa có nguồn A dùng làm khẳng định; bỏ hoặc nói là "ví von".
- MD5/SHA-1: Python docs ghi "known hash collision weaknesses" [S3]. Demo dùng SHA-256, không cần nhắc, nhưng không được nói "mọi hash đều an toàn".
- Hash KHÔNG tự bảo vệ bí mật: input ngắn/đoán được thì đoán thử so khớp được [B ở trên].
- Fernet chi tiết (AES-128-CBC + HMAC-SHA256 [S9]) không cần đưa lên hình; nếu nói "AES" phải nói là Fernet dùng AES-128 [S9]; nếu nói khuyến nghị chung OWASP là AES >= 128, ưu tiên GCM/CCM [S4]. Đừng nhầm hai điều này.
- Token Fernet chứa timestamp ở dạng plaintext [S9]; không nói "token không lộ thông tin nào".

## 4. QUYẾT ĐỊNH demo mã hoá
- Kiểm tra máy: `python3 -c 'import cryptography'` -> OK, `cryptography` 50.0.1 trên Python 3.9.6.
- **Quyết định: ĐƯA demo mã hoá Fernet lên hình** (đã chạy thật, có assert, output ở `code/output.txt` [S10]; API đã đối chiếu docs [S9]). Lý do: chạy thật được, API ngắn (`generate_key`/`encrypt`/`decrypt`), đối chiếu trực tiếp với `sha256` ngay trên một chuỗi "hello".
- Điều kiện kèm theo: (1) ghi rõ trên hình/lời `cryptography` là thư viện bên thứ ba, cài bằng pip, không nằm trong stdlib (stdlib không có AES; brief nêu, chưa mở nguồn riêng cho câu "stdlib không có AES" -> không phát biểu lên video, chỉ nói "cần cài thư viện"); (2) không đưa token cụ thể lên như kết quả cố định (khác mỗi lần chạy) — dùng "gAAAA..." rút gọn; (3) không tự viết thuật toán XOR; (4) fact-checker chạy lại `python3 demo.py` trên máy của họ nếu cần.
- Giới hạn: Python 3.9.6 là bản đã chạy; không cam kết bản khác.

## 5. Snippet gợi ý trên màn hình (Python 3, từ `demo.py`, đã rút gọn; đã đếm độ dài dòng)
Lưu ý độ rộng (giới hạn 27 ký tự/dòng nếu storyboard dùng như SEC-01): import đầy đủ `from cryptography.fernet import Fernet` dài 38 nên dùng bản rút gọn:
```
import hashlib
h = hashlib.sha256
h(b"hello").hexdigest()
# 2cf24dba5fb0...
h(b"hellp").hexdigest()
# fdd7585e08c4...
```
```
from cryptography import fernet
k = fernet.Fernet.generate_key()
f = fernet.Fernet(k)
t = f.encrypt(b"hello")
f.decrypt(t)  # b'hello'
```
Đầu ra thật: sha256("hello") = `2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824`; sha256("hellp") = `fdd7585e08c4e2afd71dcabdb4636c89d557a3f42db9e2040c8bbd1708aa4ce7`; base64("hello") = `aGVsbG8=` [S10]. Snippet rút gọn trên (`from cryptography import fernet` + `fernet.Fernet`) đã kiểm chạy riêng 2026-12-07 (decrypt trả đúng b"hello"); dòng `k = fernet.Fernet.generate_key()` dài 33 ký tự, storyboard cần chia dòng nếu giới hạn 27.
Chuỗi dài nên cắt "..." trên hình, ghi rõ là cắt.

## 6. An toàn (luật 9)
Chỉ khái niệm phòng thủ; không có công cụ bẻ hash, rainbow table, hay payload. Không đưa danh sách mật khẩu yếu thật. "hello" là chuỗi giả.

## 7. Thuật ngữ tiếng Anh sẽ xuất hiện trong lời đọc (cần dòng trong `pronunciation.tsv`, ASR `language="en"`)
Hash / hashing, hash function, encryption, decryption, encrypt / decrypt, plaintext, ciphertext, key (khoá), SHA-256 (đọc "S-H-A two fifty-six"), digest, salt, Base64 (đọc "base sixty-four"), encoding, Python, hashlib (hash-lib), Fernet, cryptography, token, password, pip, AES (A-E-S, chỉ nếu nhắc), stdlib (nếu nhắc: "standard library"), `hexdigest`/`generate_key` (chỉ trên hình; nếu đọc thì từng từ tiếng Anh), InvalidToken (chỉ hình), OWASP (O-W-A-S-P, chữ cái; nếu nhắc), NIST (N-I-S-T hoặc "nist"; theo style.md), RFC (R-F-C), HMAC (chỉ nếu nhắc, H-M-A-C), Argon2id / bcrypt (chỉ nếu nhắc; "Argon two id", "bee-crypt").
Cột VO giữ chữ Latin, không phiên âm Việt.

## 8. Việc sau FACT-CHECK GATE
Chưa làm: ghi vào topic-map trạng thái ● (giữ ◐ cho đến khi gate `passed`). Đã tạo `research-library/topics/hashing-vs-encryption.md` với đánh dấu "chưa fact-check bởi tập".

## 9. Không tìm được nguồn
Xem mục cùng tên trong `sources.md` (vụ việc thật làm ví dụ mở đầu; số liệu tốc độ/bẻ hash; "SHA-256 chưa bị phá"; "stdlib không có AES"; lập luận pigeonhole).
