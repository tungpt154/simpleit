# Script (vi) — Hashing và Encryption có giống nhau?

- **ID:** 2026-092-sec06-hashing-va-encryption-co-giong-nhau
- **Phiên bản:** v1.1 (áp dụng sửa M1, m1–m4 từ fact-check.md; chờ delta check nhịp 3, 4, 5, 7; đã cắt "Giờ đến encryption." vì tổng từ vượt)
- **Số từ (VO):** ≈ 280 từ viết sau v1.1 (v1: 273–276; +M1/m1/m2/m3 khoảng +9, −3 do cắt "Giờ đến encryption."; 7 nhịp, chưa tính outro cố định) → **Ước lượng:** ≈ 82–90 s VO (nhiều thuật ngữ/số/từ viết tắt: SHA-256, NIST, RFC 4648, Base64, OWASP) + ≈ 3 s outro. Có thể vượt mục tiêu 82 s; **phải đo lại bằng TTS** (`scripts/tts/render.py --voice "Hải Đăng" --outro --verify 3`). Danh sách cụm cắt ưu tiên nếu vượt: xem cuối file.
- **Ý chính:** Hash không có phép giải ngược (chỉ để kiểm tra khớp/phát hiện thay đổi); encryption cần key và giải mã lại được. Chọn theo mục đích: cần lấy lại dữ liệu → encryption, chỉ cần kiểm tra khớp → hash.
- **Style Lemo:** đề xuất `glass-product` theo brief (quyết sau script, được đổi nếu STYLE.md không hợp; phải khác các tập SEC-01..05).

## Phương án hook
1. "Cùng một chữ hello. Hash và encryption đều biến nó thành chuỗi khó đọc, nhưng chỉ một trong hai cho bạn lấy lại hello." (hình: hai kết quả cạnh nhau từ frame đầu; nội dung chứng minh bằng demo: sha256 không có hàm ngược, Fernet decrypt ra lại `hello` [S10])
2. "Hai chuỗi trông đều như ký tự lộn xộn. Một chuỗi giải ngược được bằng key, chuỗi kia thì không có phép giải ngược." (hơi trừu tượng, chưa có chữ cụ thể trong 3 s)
3. "Base64 trông cũng khó đọc. Vậy nó là hash hay encryption? Không phải cả hai." (chứng minh ở nhịp 6 [S5, S10]; mở bằng câu hỏi nên chậm vào ý chính hash vs encryption hơn)

**Chọn:** #1 — lý do: có chữ cụ thể (`hello`) ngay 0–3 s, đúng ý chính một câu, mọi vế đều được demo [S10] và nguồn [S1, S2, S6] chứng minh; không số liệu, vụ việc hay tên công ty. Không nói "an toàn hơn/kém hơn", chỉ nói khác mục đích.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–7s | Cùng một chữ hello. Hash và encryption đều biến nó thành chuỗi khó đọc, nhưng chỉ một trong hai cho bạn lấy lại hello. | "hello" → `2cf24dba5fb0...` (hash) · "hello" → `gAAAA...` (encryption) · nhãn "Demo · Python 3" · "đã rút gọn" | Từ frame đầu thấy trọn hai thẻ trái/phải, cả hai mép, đối xứng quanh x=540: thẻ "hash" và thẻ "encryption", mỗi thẻ có `hello` đi vào và chuỗi rút gọn đi ra. Chuỗi cắt "..." ghi rõ là rút gọn. Không chip mã tập. | FACT [S1, S2, S10] |
| 2 | 7–19s | Bắt đầu với hash. SHA-256 nhận đầu vào 5 byte hay 1 triệu byte đều ra 64 ký tự hex. Cùng input thì cùng output. Đổi hello thành hellp, ở ví dụ này 63 trên 64 ký tự khác đi. | Code (xem mục Code) · "5 byte → 64 hex" · "1.000.000 byte → 64 hex" · `hello` vs `hellp` · "63/64 ký tự khác" · "ví dụ này" | Hai digest rút gọn cạnh nhau; highlight vài ký tự khác nhau. Cụm "63/64" gắn nhãn "kết quả của ví dụ này, không phải quy luật". | FACT [S6, S3, S10] |
| 3 | 19–36s | Hash không có phép giải ngược. Theo NIST, tìm ngược ra đầu vào là không khả thi về mặt tính toán. Cách thường gặp là đoán thử: hash từng ứng viên rồi so khớp. Hash thuần phát hiện được dữ liệu bị đổi, nhưng không chống giả mạo: ai sửa được cả file lẫn hash thì qua mặt được. | "Không có phép giải ngược" · "Không khả thi về mặt tính toán (NIST)" · "Đoán thử → hash → so khớp" · "Hash thuần: phát hiện thay đổi, không chống giả mạo" · "Nguồn: NIST, FIPS 180-4 (không khả thi, phát hiện thay đổi); OWASP (đoán thử)" · "Phần giả mạo: suy ra từ định nghĩa" | Mũi tên một chiều từ `hello` sang digest, mũi tên ngược bị gạch (✗, không dựa vào màu). Sau đó sơ đồ: file + hash gốc; nếu sửa cả hai thì khớp vẫn "OK" (ý: hash thuần không có khoá). Không công cụ bẻ hash. | FACT [S1, S6, S3, S8]; vế "ai sửa được cả file lẫn hash thì qua mặt được" = suy luận từ định nghĩa, ASSUMPTION (xem ghi chú) |
| 4 | 36–45s | Lưu ý: SHA-256 ở đây chỉ để minh hoạ. Python docs nói nó không phù hợp để hash mật khẩu. Mật khẩu cần hàm chậm có salt, như trong tập về lưu mật khẩu. | "SHA-256 ở đây: chỉ minh hoạ hash" · "Mật khẩu: hàm băm chậm + salt" · "Nguồn: Python hashlib docs" | Thẻ cảnh báo với dấu ⚠ đặt trên thẻ hash; dòng "mật khẩu ≠ sha256 thuần". Nhắc nhẹ SEC-05, không nhồi. | FACT [S3, S8] |
| 5 | 45–59s | Fernet nằm trong cryptography, thư viện bên thứ ba, cài bằng pip. Tạo key, encrypt hello ra ciphertext. Đúng key thì decrypt lấy lại hello. Sai key thì báo InvalidToken. Cùng plaintext, encrypt hai lần ra hai token khác nhau. | `pip install cryptography` · "thư viện bên thứ ba" · code Fernet (xem mục Code) · `b'hello'` · `InvalidToken` · "token rút gọn: gAAAA..." | Thẻ code Fernet; dòng `decrypt` highlight, kết quả `b'hello'`; dòng sai key hiện `InvalidToken` (lấy từ `research/code/output.txt`). Hai token khác nhau rút gọn cạnh nhau, cả hai chỉ đến `gAAAA...`. Không hiện token đầy đủ, không XOR. | FACT [S2, S9, S10] |
| 6 | 59–68s | Còn Base64? Nhìn cũng khó đọc. Nhưng RFC 4648 nói Base64 không cho bí mật về mặt tính toán. Giải lại không cần key. Nó là encoding, không phải encryption. | `aGVsbG8=` → `hello` · "Không cần key" · "Base64 = encoding" · "Nguồn: RFC 4648 §12" | `hello` → `aGVsbG8=`, mũi tên quay lại `hello` không có biểu tượng khoá. Nhãn "encoding ≠ encryption". | FACT [S5, S10] |
| 7 | 68–83s | Cần lấy lại dữ liệu, như địa chỉ cần hiển thị, thì encryption, và nên cất key tách khỏi dữ liệu. Chỉ cần kiểm tra khớp thì hash. Còn mật khẩu thì OWASP nói không lưu bằng encryption đảo ngược được. Theo mình, hãy hỏi trước: có cần lấy lại bản gốc không? | "Cần lấy lại → encryption" · "Chỉ cần kiểm tra khớp → hash" · "Mật khẩu: không dùng encryption đảo ngược; dùng hash chậm + salt" · "Nên cất key tách khỏi dữ liệu" · "Theo mình: có cần lấy lại bản gốc không?" · "Nguồn: OWASP" | Hai cột đối xứng quanh x=540 (✓ cạnh việc hợp, nhãn chữ). Dòng quan điểm hiện riêng bên dưới, tách khỏi phần sự thật. Sau đó outro cố định tự nối (không viết). | FACT [S4, S8] · OPINION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (phải xử lý trước fact-check)

Không có `[UNVERIFIED]` trong script. Đếm từ theo nhịp (VO): 24 + 40 + 56 + 30 + 45 + 30 + 51 = **276** theo đếm tay (bao gồm các từ ghép như "SHA-256" tính 1 từ); coi là ≈ 273–276, hơi trên khoảng 250–270 nên cần đo TTS.

## Code trên màn hình
Mọi dòng ≤ 27 ký tự (đã chia dòng); bản chạy được: `research/code/demo.py`, output thật: `research/code/output.txt` (Python 3.9.6, cryptography 50.0.1). Digest hiện rút gọn "..." (ghi rõ là rút gọn); giá trị đầy đủ: `2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824` (hello), `fdd7585e08c4e2afd71dcabdb4636c89d557a3f42db9e2040c8bbd1708aa4ce7` (hellp).

```text
import hashlib
h = hashlib.sha256
h(b"hello").hexdigest()
# 2cf24dba5fb0...
h(b"hellp").hexdigest()
# fdd7585e08c4...
```
```text
from cryptography import fernet
k = (fernet.Fernet
     .generate_key())
f = fernet.Fernet(k)
t = f.encrypt(b"hello")
f.decrypt(t)  # b'hello'
```
```text
pip install cryptography
```
Dòng dài nhất: `from cryptography import fernet` = 31 ký tự, **vượt 27** (notes.md không chia); storyboard chia dòng, ví dụ:
```text
from cryptography import (
    fernet)
```
Dòng `# 2cf24dba5fb0...` 17 ký tự; `h(b"hello").hexdigest()` 23; `f.decrypt(t)  # b'hello'` 24; `pip install cryptography` 25. Dòng sai key: chỉ hiện kết quả `InvalidToken` (từ `output.txt`); nếu hiện code sai key, lấy đúng từ `demo.py` và chia ≤ 27 ký tự. Token hiện "gAAAA..." rút gọn (khác nhau mỗi lần chạy, không phải kết quả cố định).

## Takeaway (1 câu)
Cần lấy lại dữ liệu thì encryption (key giữ riêng); chỉ cần kiểm tra khớp thì hash; Base64 không phải cả hai.

## Ghi chú cho fact-checker
- **Nhắc: S1–S4 và S7–S9 là trích dẫn từ bản tóm tắt fetch, cần MỞ LẠI và so từng chữ** (S5, S6 đã đối chiếu văn bản gốc; S10 là output chạy thật, chạy lại `python3 research/code/demo.py` nếu cần). S7 (FIPS 202) không dùng trong VO.
- Chỗ đã đơn giản hoá:
  - "Hash không có phép giải ngược" + "không khả thi về mặt tính toán" theo S1 (one-way: "computationally infeasible to find any input that maps to any pre-specified output") và S6; VO không nói "không thể" tuyệt đối. OWASP S8 viết gọn "one-way function".
  - v1.1: "Cách thường gặp là đoán thử: hash từng ứng viên rồi so khớp" thay cho "chỉ có thể đoán thử" (M1); "thường gặp" không khẳng định là cách duy nhất; nguồn S8 (OWASP mô tả thử danh sách ứng viên), S3.
  - "5 byte hay 1 triệu byte đều ra 64 ký tự hex": S10 (demo), S3 (`hexdigest` gấp đôi `digest`), S6 (digest 256 bit). VO không nói "bất kỳ độ dài" (FIPS 180-4 giới hạn < 2^64 bit).
  - "Cùng input thì cùng output" nói ở nhịp 2 chỉ cho SHA-256 thuần; nhịp 4 nói mật khẩu cần salt, nhịp 5 nói encrypt hai lần ra hai token khác nhau [S10], để không hiểu là quy luật chung cho mọi thứ.
  - "63 trên 64 ký tự khác đi": kết quả của ví dụ hello/hellp [S10], VO có "ở ví dụ này"; không nói quy luật (S6 chỉ nói "very high probability" cho khác digest, không nêu tỷ lệ ký tự).
  - "Hash phát hiện dữ liệu bị đổi" theo S6 abstract. Vế "không chống giả mạo: ai sửa được cả file lẫn hash thì qua mặt được" là **suy luận từ định nghĩa hash không có khoá** (notes mục 2E; chống giả mạo cần HMAC/chữ ký, ngoài phạm vi, chưa có nguồn riêng). Gắn ASSUMPTION/suy luận; nếu fact-checker thấy chưa đủ nguồn, đề xuất bỏ nửa sau câu hoặc ghi "nói gọn thì".
  - Nhịp 4: "SHA-256 không phù hợp để hash mật khẩu" theo S3 (cảnh báo mục BLAKE2 + "Naive algorithms such as sha1(password)…"); "hàm chậm có salt" theo S3 ("tunable, slow, and include a salt") và S8 (Argon2id, scrypt…). Không nêu tham số/số liệu. "Như tập trước" nhắc SEC-05 (cần giữ đúng thứ tự phát hành khi publish; nếu thứ tự đổi, sửa cụm này).
  - Nhịp 5: "Fernet nằm trong cryptography, thư viện bên thứ ba, cài bằng pip": S9 + kiểm máy (notes mục 4); VO KHÔNG nói "stdlib không có AES". "Đúng key thì decrypt lấy lại hello; sai key báo InvalidToken; encrypt hai lần ra hai token khác nhau": S10 và S9. VO không nói thuật toán AES/HMAC (không đưa AES-128 lên). Token chỉ hiện "gAAAA..." rút gọn.
  - Nhịp 6: "Base64 không cho bí mật về mặt tính toán" dịch từ "does not provide any computational confidentiality" S5 §12; "Giải lại không cần key" theo S10; "Base64 là encoding" theo S5 abstract ("encoding schemes"). Câu "Nhìn cũng khó đọc" cho Base64: S5 §12 "visually hides otherwise easily recognized information" (cùng ý).
  - Nhịp 7: "địa chỉ cần hiển thị → encryption" theo S8; "cất key tách khỏi dữ liệu" theo S4 ("Where possible, encryption keys should be stored in a separate location from encrypted data" — VO bỏ "where possible", cần xem có thành tuyệt đối không; có thể sửa thành "nên cất key tách khỏi dữ liệu"); "OWASP nói không lưu mật khẩu bằng encryption đảo ngược được" theo S4 ("Passwords should not be stored using reversible encryption…"). Câu "Theo mình, hãy hỏi trước: có cần lấy lại bản gốc không?" là OPINION, trên hình có "Theo mình".
  - Cả video không nói "hash an toàn hơn", "SHA-256 chưa bị phá", số tốc độ, vụ việc thật, hay "stdlib không có AES".
- Chỗ chưa chắc / ngoài nguồn:
  - Phát âm: "NIST", "SHA-256", "OWASP", "RFC", "Base64", "Fernet", "cryptography", "InvalidToken", "hex", "byte", "salt", "pip", "hellp" cần dòng trong `pronunciation.tsv` và kiểm ASR `language="en"` (style.md ghi `SHA-256`, `OWASP`, `salt` không ổn định, thử biến thể). Số 4648 đọc theo "bốn nghìn sáu trăm bốn mươi tám"? (nên đọc từng chữ số "4 6 4 8"; chọn khi làm `pronunciation.tsv`).
  - "hellp" là chuỗi giả (cố ý sai chính tả 1 ký tự), nên TTS có thể đọc tuỳ ý; cân nhắc đọc "hell-p" hoặc để ASR/ear check.
  - Python 3.9.6 và cryptography 50.0.1 là bản đã chạy; VO/hình không nêu số phiên bản (nếu hình ghi thì phải đúng).
  - Chữ mới trên hình do storyboard thêm (nhãn "Demo · Python 3", "kết quả của ví dụ này, không phải quy luật", "phát hiện thay đổi ≠ chống giả mạo") phải qua delta fact-check.
  - Cụm cắt ưu tiên nếu TTS vượt 82 s (chỉ xoá/rút, không thêm khẳng định; ghi lại vào `fact-check.md`): (1) [đã cắt ở v1.1: "Giờ đến encryption."] (2) "Cùng plaintext, encrypt hai lần ra hai token khác nhau." (giữ nếu muốn chống hiểu nhầm "cùng input cùng output" ở mọi nơi) (3) vế "ai sửa được cả file lẫn hash thì qua mặt được" (4) "như địa chỉ cần hiển thị". Không cắt các hedge ("không khả thi về mặt tính toán", "ở ví dụ này", "chỉ để minh hoạ").
  - Nội dung bảo mật: chỉ phòng thủ, không công cụ/danh sách bẻ hash; "hello" là chuỗi giả; không có PII, không tên công ty/CVE.
