# Fact-check — 2026-092-sec06-hashing-va-encryption-co-giong-nhau

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-12-07
- **Kết quả:** lượt 1 (v1) failed (1 major, 4 minor); delta v1.1 passed, xem mục "Delta v1.1" cuối file.

Phương pháp: tự tải lại trang sống S1, S2, S3, S4, S8, S9 và so từng chữ (S7 không dùng trong VO). S5 (RFC 4648, rfc-editor.org txt) kiểm lại trực tiếp. S6 (FIPS 180-4) tin bản researcher đã đọc PDF gốc, câu dùng trùng với cách nói trong script. Chạy lại code.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Hash và encryption đều biến nó thành chuỗi khó đọc, nhưng chỉ một trong hai cho bạn lấy lại hello" | VO 1 | FACT | S1, S2, S10 | verified | — | |
| 2 | "SHA-256 nhận đầu vào 5 byte hay 1 triệu byte đều ra 64 ký tự hex" | VO 2 | FACT | S10, S3, S6 | verified (chạy lại: 64 hex cho cả ba input; S3 "hexdigest ... string object of double length"; digest_size 32) | — | |
| 3 | "Cùng input thì cùng output" | VO 2 | FACT | S10 | verified (chỉ nói cho SHA-256 thuần; nhịp 5 cân bằng lại) | — | |
| 4 | "hello thành hellp, ở ví dụ này 63 trên 64 ký tự khác đi" | VO 2 | FACT (ví dụ) | S10 | verified (chạy lại: 63/64); có hedge "ở ví dụ này" | — | |
| 5 | "Hash không có phép giải ngược" | VO 3 | FACT | S6 ("one-way hash functions"), S8 ("one-way function") | verified | — | |
| 6 | "Theo NIST, tìm ngược ra đầu vào là không khả thi về mặt tính toán" | VO 3 | FACT | S1, S6 | verified. S1 trang sống: "(One-way) It is computationally infeasible to find any input that maps to any new pre-specified output" (FIPS 186-5); S6 cùng ý cho "given message digest". Không dùng "không thể" tuyệt đối | — | Nguồn trên hình "NIST, FIPS 180-4" đúng với S6; giữ. |
| 7 | "kẻ tấn công chỉ có thể đoán thử rồi hash so khớp" | VO 3 + on-screen "Đoán thử → hash → so khớp" | FACT | S3, S8 (gián tiếp) | partially / unsupported | **major** (M1) | Xem M1 |
| 8 | "Hash phát hiện dữ liệu bị đổi" | VO 3 | FACT | S6 ("any change ... very high probability ... different message digest") | verified (S6 có "very high probability"; VO không nói xác suất, chấp nhận được) | — | |
| 9 | "nhưng không chống giả mạo: ai sửa được cả file lẫn hash thì qua mặt được" | VO 3 | ASSUMPTION (suy luận từ định nghĩa) | không có nguồn riêng | partially: suy luận đúng về logic (hash không khoá, ai tính lại hash được) | minor (m1) | Giữ, sửa nhãn và thêm "thuần". Xem m1 |
| 10 | "SHA-256 ở đây chỉ để minh hoạ. Python docs nói nó không phù hợp để hash mật khẩu." | VO 4 | FACT | S3 | verified. Trang sống: "Salted hashing (or just hashing) with BLAKE2 or any other general-purpose cryptographic hash function, such as SHA-256, is not suitable for hashing passwords." (hơi nhấn: câu nằm trong cảnh báo mục BLAKE2 nhưng nêu đích danh SHA-256, và nói chung "general-purpose hash") | — | |
| 11 | "Mật khẩu cần hàm chậm có salt" | VO 4 | FACT | S3, S8 | verified. S3: "A good password hashing function must be tunable, slow, and include a salt."; S8: SHA-256 nhanh không phù hợp vì cho phép đoán nhiều lần | — | |
| 12 | "như tập trước" | VO 4 | tham chiếu chéo | SEC-05 (episode 091) | partially: nội dung SEC-05 khớp (hash chậm + salt), nhưng đúng chỉ khi 091 phát hành trước 092 | minor (m3) | Xem m3 |
| 13 | "Fernet nằm trong cryptography, thư viện bên thứ ba, cài bằng pip" | VO 5 | FACT | S9, S10 | verified (docs cryptography.io/fernet; chạy với cryptography 50.0.1) | — | |
| 14 | "Đúng key thì decrypt lấy lại hello. Sai key thì báo InvalidToken." | VO 5 | FACT | S9, S10 | verified: chạy lại cả demo.py và đoạn code đúng như trên hình, ra `b'hello'` và `InvalidToken`. S9 "cannot be manipulated or read without the key" | — | |
| 15 | "Cùng plaintext, encrypt hai lần ra hai token khác nhau" | VO 5 | FACT | S10 | verified (assert token != token2 pass; token khác nhau giữa hai lần chạy demo) | — | |
| 16 | "RFC 4648 nói Base64 không cho bí mật về mặt tính toán" | VO 6 | FACT | S5 §12 | verified từng chữ trên rfc4648.txt: "Base encoding visually hides otherwise easily recognized information, such as passwords, but does not provide any computational confidentiality." | — | |
| 17 | "Giải lại không cần key. Nó là encoding, không phải encryption." | VO 6 | FACT | S5, S10 | verified (abstract: "encoding schemes"; chạy lại b64decode không khoá) | — | |
| 18 | "Cần lấy lại dữ liệu, như địa chỉ cần hiển thị, thì encryption" | VO 7 | FACT | S8 | verified. Trang sống: "Since encryption is a two-way function, attackers can retrieve the original plaintext ... It can be used to store data such as a user's address since this data is displayed in plaintext on the user's profile." | — | |
| 19 | "và cất key tách khỏi dữ liệu" | VO 7 | FACT (khuyến nghị) | S4 | partially: S4 viết "Where possible, encryption keys should be stored in a separate location from encrypted data." VO bỏ "where possible" thành mệnh lệnh tuyệt đối | minor (m2) | Xem m2 |
| 20 | "Chỉ cần kiểm tra khớp thì hash" | VO 7 | FACT | S8, S6, S10 | verified | — | |
| 21 | "mật khẩu thì OWASP nói không lưu bằng encryption đảo ngược được" | VO 7 | FACT | S4 | verified. Trang sống: "Passwords should not be stored using reversible encryption - secure password hashing algorithms should be used instead." (S8 cũng nói tương đương) | — | |
| 22 | "Theo mình, hãy hỏi trước: có cần lấy lại bản gốc không?" | VO 7 + hình | OPINION | — | đã đánh dấu (VO "Theo mình" + hình "Theo mình:") | — | |
| 23 | On-screen: `pip install cryptography`, `import hashlib ...`, `from cryptography import fernet ...` | code | FACT | S10 | verified chạy được (đã chạy đúng đoạn trên hình, kể cả cách xuống dòng `(fernet.Fernet\n .generate_key())`). Digest rút gọn `2cf24dba5fb0...`/`fdd7585e08c4...` khớp output | — | |
| 24 | On-screen "Nguồn: RFC 4648 §12", "Nguồn: OWASP", "Nguồn: Python hashlib docs" | on-screen | FACT | S5, S4/S8, S3 | verified | — | |

## Các điểm được yêu cầu soi riêng

### M1 (major): "kẻ tấn công chỉ có thể đoán thử rồi hash so khớp"
- Không nguồn nào nói câu này. S3 chỉ nói "not resistant against brute-force attacks" (về mật khẩu); S8 mô tả kẻ tấn công thử danh sách ứng viên (wordlist, brute force) trên mật khẩu; S1/S6 chỉ nói tìm ngược là "computationally infeasible", không liệt kê "cách duy nhất". Researcher cũng đã tự ghi là chưa có nguồn nguyên văn.
- Vấn đề không phải kiểu hình dung mà là từ tuyệt đối "chỉ có thể": nó khẳng định rằng không còn cách tấn công nào khác (kể cả phân tích mật mã hay tra bảng dựng sẵn mà S8 nhắc đến), điều script không thể chứng minh. Nó cũng đứng cạnh "không khả thi", dễ nghe như hai khẳng định mâu thuẫn nhẹ. Vi phạm luật bất biến 2 (khẳng định không có nguồn) và tinh thần "không có 'không thể' tuyệt đối".
- Đề xuất nguyên văn (VO): "Hash không có phép giải ngược. Theo NIST, tìm ngược ra đầu vào là không khả thi về mặt tính toán. Cách thường gặp là đoán thử: hash từng ứng viên rồi so khớp." Nếu cần nguồn trên hình, thêm "OWASP" vào dòng nguồn (S8 mô tả thử danh sách ứng viên). On-screen "Đoán thử → hash → so khớp" giữ được. Khuyến nghị: thêm S8 vào nhãn nhịp 3 (`FACT [S1, S6, S3, S8]` đã có S8, giữ) và ghi rõ "cách thường gặp" trong ghi chú.

### m1 (minor): "ai sửa được cả file lẫn hash thì qua mặt được" (ASSUMPTION)
- Quyết định: GIỮ, không bỏ. Đây là hệ quả logic trực tiếp của định nghĩa hash không có khoá (S6 nói hash phát hiện thay đổi, không nói chống giả mạo); ai có file đều tính lại được hash. Không cần nguồn riêng nếu nói rõ phạm vi "hash thuần". Vấn đề duy nhất: nói "Hash ... không chống giả mạo" tuyệt đối thì sai với HMAC/chữ ký (cũng là hash nhưng có khoá), và dòng nguồn "NIST, FIPS 180-4" đứng cuối có thể làm khán giả tưởng NIST nói câu này.
- Đề xuất VO: "Hash thuần phát hiện được dữ liệu bị đổi, nhưng không chống giả mạo: ai sửa được cả file lẫn hash thì qua mặt được." On-screen: đổi "Phát hiện thay đổi ≠ chống giả mạo" thành "Hash thuần: phát hiện thay đổi, không chống giả mạo"; sơ đồ file+hash đã có chú "hash thuần không có khoá", giữ; dòng nguồn tách "Nguồn: NIST, FIPS 180-4" chỉ gắn cho phần "không khả thi/phát hiện thay đổi", phần giả mạo ghi "suy ra từ định nghĩa". Nhãn trong bảng giữ ASSUMPTION.

### m2 (minor): bỏ "where possible" của S4
- Đúng như nghi ngờ: thành mệnh lệnh tuyệt đối, và S4 giải thích lý do ("if an attacker only has access to one of these ... they cannot access both"). Không sai sự thật nghiêm trọng nhưng lệch nguồn.
- Đề xuất VO: "Cần lấy lại dữ liệu, như địa chỉ cần hiển thị, thì encryption, và nên cất key tách khỏi dữ liệu." (hoặc "cố cất key tách khỏi dữ liệu"). Nếu hình có chữ tương ứng, dùng "Nên cất key tách khỏi dữ liệu".

### m3 (minor): "như tập trước"
- Đã xác nhận episode 091 (SEC-05) tồn tại, gate fact-check = passed, và nội dung đúng là hash chậm có salt. Nhưng "tập trước" phụ thuộc thứ tự publish và việc người xem đã xem; Facebook/YouTube/TikTok sắp xếp không tuyến tính.
- Đề xuất VO (không phụ thuộc thứ tự): "Mật khẩu cần hàm chậm có salt, như trong tập về lưu mật khẩu." (hoặc chỉ "Mật khẩu cần hàm chậm có salt.") Nếu giữ "như tập trước", ghi vào publish.md ràng buộc phát hành 091 trước 092.

### m4 (minor): "SHA-256 thuần không bị gợi ý cho mật khẩu" và "không có 'không thể' tuyệt đối"
- Đã quét cả script: không có "không thể", "không bao giờ", "luôn luôn", "an toàn hơn". Chỉ còn hai chỗ tuyệt đối đã nêu (M1, m2). "Cùng input thì cùng output" giới hạn ở SHA-256 thuần và được cân bằng ở nhịp 5. Không gợi ý dùng SHA-256 cho mật khẩu: nhịp 4 cảnh báo rõ, nhịp 7 nói mật khẩu không dùng encryption đảo ngược và (qua nhịp 4) cần hàm chậm có salt. Đạt.
- Minor còn lại: nhịp 7 nói "Chỉ cần kiểm tra khớp thì hash" rồi "Còn mật khẩu thì ... không lưu bằng encryption": người xem có thể nghĩ "kiểm tra mật khẩu khớp → hash là đủ (SHA-256)". Giảm rủi ro bằng cách thêm cuối nhịp 7 hoặc trên hình dòng "Mật khẩu: hash chậm + salt". Đề xuất on-screen nhịp 7: đổi "Mật khẩu: không dùng encryption đảo ngược" thành "Mật khẩu: không dùng encryption đảo ngược; dùng hash chậm + salt". Không đổi VO (hạn chế độ dài).

## Code
- File: `research/code/demo.py`, `output.txt` · Môi trường: Python 3.9.6, cryptography 50.0.1, macOS, chạy `python3 demo.py` (không `-I`) ngày 2026-12-07 · Kết quả: exit 0, "ALL ASSERTS PASSED"; digest hello/hellp/1 triệu x giống `output.txt`; 63/64; token Fernet khác mỗi lần (đúng như README ghi) · Khớp lời nói: có.
- Đã chạy riêng đoạn code đúng như trên hình (`from cryptography import fernet`, `h = hashlib.sha256`, ...): chạy được, `b'hello'`, `InvalidToken`.
- Lưu ý còn lại: dòng `from cryptography import fernet` 31 ký tự > 27; script đã ghi cách chia dòng (storyboarder xử lý).

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook #1 (hello → hash / encryption, chỉ một cho lấy lại hello) được demo S10 chứng minh. Không clickbait, không số liệu. Tiêu đề "Hashing và Encryption có giống nhau?" được nội dung trả lời.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII (chuỗi "hello", "hellp" là giả; không tên công ty, không vụ việc, không CVE)
- [x] Checklist ẩn danh: không áp dụng (không có EXPERIENCE)
- [x] Checklist bảo mật: có phần phòng thủ (không lưu mật khẩu bằng encryption đảo ngược, hash chậm + salt, key tách dữ liệu); không exploit, không công cụ bẻ hash; key/token chỉ hiện rút gọn, không hiện token đầy đủ. Lưu ý với storyboard: không hiện key thật (dùng `generate_key()` trong code, không hardcode, phù hợp S4 "Do not hard-code keys").

## Việc để lại cho các bước sau (không phải lỗi)
- Đo TTS (273–276 từ, có thể vượt 82 s); nếu cần cắt, thứ tự cắt trong script đã nêu và không đụng hedge. Nếu sửa M1/m1/m2 làm dài thêm, ưu tiên cắt "Giờ đến encryption." trước.
- Chữ mới do storyboard thêm ("Demo · Python 3", "kết quả của ví dụ này, không phải quy luật", nhãn mới của m1) phải qua delta fact-check.
- Phát âm "4648", "hellp", "salt", "Fernet", "InvalidToken" kiểm bằng ASR.

## Tổng kết
- Blocker: 0 · Major: 1 (M1) · Minor: 4 (m1, m2, m3, m4)
- Gate: **failed** cho tới khi M1 sửa (kèm áp dụng m1–m3 nên làm cùng lượt). Sau khi scriptwriter sửa, kiểm lại delta nhịp 3, 4, 7.

## Đã áp dụng (script v1.1, scriptwriter, 2026-12-07; gate vẫn failed, chờ fact-checker kiểm delta)

Nhịp 3 (VO):
- M1: bỏ "kẻ tấn công chỉ có thể đoán thử rồi hash so khớp". Nay: "Hash không có phép giải ngược. Theo NIST, tìm ngược ra đầu vào là không khả thi về mặt tính toán. Cách thường gặp là đoán thử: hash từng ứng viên rồi so khớp."
- m1 VO: "Hash thuần phát hiện được dữ liệu bị đổi, nhưng không chống giả mạo: ai sửa được cả file lẫn hash thì qua mặt được." (thêm "thuần"; thêm "được" sau "phát hiện" cho tự nhiên, ngoài đề xuất nguyên văn, fact-checker xem lại nếu cần). Nhãn ASSUMPTION giữ.
- m1 on-screen: "Phát hiện thay đổi ≠ chống giả mạo" → "Hash thuần: phát hiện thay đổi, không chống giả mạo". Dòng nguồn tách: "Nguồn: NIST, FIPS 180-4 (không khả thi, phát hiện thay đổi); OWASP (đoán thử)" và thêm "Phần giả mạo: suy ra từ định nghĩa". Ghi chú sơ đồ "hash thuần không có khoá" giữ nguyên.
- Ghi chú fact-checker trong script: dòng M1 thay bằng mô tả diễn đạt mới ("cách thường gặp", S8, S3).

Nhịp 4 (m3): "như tập trước" → "như trong tập về lưu mật khẩu".

Nhịp 5 (cắt độ dài): bỏ "Giờ đến encryption." (đầu nhịp 5 nay bắt đầu "Fernet nằm trong cryptography…"). Chỉ xoá, không thêm khẳng định. Lý do: tổng VO vượt mục tiêu sau khi thêm chữ.

Nhịp 7:
- m2 VO: "…thì encryption, và nên cất key tách khỏi dữ liệu." (thêm "nên"). On-screen thêm "Nên cất key tách khỏi dữ liệu".
- m4 on-screen: "Mật khẩu: không dùng encryption đảo ngược" → "Mật khẩu: không dùng encryption đảo ngược; dùng hash chậm + salt". VO nhịp 7 không đổi ngoài "nên".

Header script: phiên bản v1.1; số từ ước ≈ 280 (+9 chữ thêm, −3 do cắt), đo lại bằng TTS. Cụm cắt ưu tiên (1) đã dùng.

Cần fact-checker kiểm delta: nhịp 3 (VO + on-screen + dòng nguồn), nhịp 4, nhịp 5 (chỉ cắt), nhịp 7 (VO + on-screen).

## Delta v1.1 (fact-checker độc lập, 2026-12-07)

Phương pháp: đọc lại script v1.1, mở lại trang sống OWASP Password Storage (S8) và chạy lại `research/code/demo.py` (exit 0, "ALL ASSERTS PASSED", giải Base64 không khoá ra `hello`). Các nguồn S3, S4, S5, S6 đã đối chiếu ở lượt đầu, câu trích không đổi nên không mở lại.

| Nhịp | Thay đổi | Nguồn / lập luận | Verdict |
|---|---|---|---|
| 3 | M1: "Cách thường gặp là đoán thử: hash từng ứng viên rồi so khớp" | S8 trang sống: kẻ tấn công "repeat this process with a list of large number of potential candidate passwords", gồm "Brute force", "Dictionaries or wordlists". "Cách thường gặp" không nói là cách duy nhất, không mâu thuẫn với "không khả thi" của NIST (nói về tìm ngược trực tiếp) | resolved, không còn "chỉ có thể" |
| 3 | m1 VO: "Hash thuần phát hiện được dữ liệu bị đổi, nhưng không chống giả mạo: ai sửa được cả file lẫn hash thì qua mặt được" (thêm "thuần", "được") | "được" chỉ là văn phong, không đổi nghĩa. Vế giả mạo vẫn là ASSUMPTION suy từ định nghĩa hash không khoá, phạm vi giới hạn bởi "thuần" nên không sai với HMAC/chữ ký | resolved |
| 3 | Chữ trên hình + dòng nguồn tách đôi + "Phần giả mạo: suy ra từ định nghĩa" | Dòng NIST/FIPS 180-4 chỉ gắn "không khả thi, phát hiện thay đổi"; OWASP gắn "đoán thử"; phần giả mạo ghi rõ là suy luận, không mượn uy tín NIST | resolved |
| 4 | "như trong tập về lưu mật khẩu" | Không còn phụ thuộc thứ tự phát hành; SEC-05 (091) tồn tại, nội dung hash chậm + salt khớp | resolved. Lưu ý nhỏ: chỉ đúng khi 091 được phát hành; nếu 091 không ra, đổi/bỏ cụm |
| 5 | Chỉ cắt "Giờ đến encryption." | Xoá, không thêm khẳng định. Nhịp 5 mở bằng "Fernet nằm trong cryptography…" vẫn tự đứng được; mọi khẳng định nhịp 5 (verified #13-15) giữ nguyên | OK |
| 7 | VO m2: "và nên cất key tách khỏi dữ liệu" | Khớp S4 ("Where possible… should be stored in a separate location"): "nên" giữ đúng mức khuyến nghị, không còn mệnh lệnh tuyệt đối | resolved |
| 7 | Hình m2 "Nên cất key tách khỏi dữ liệu" | Cùng nghĩa với VO | resolved |
| 7 | Hình m4 "Mật khẩu: không dùng encryption đảo ngược; dùng hash chậm + salt" | S4 (không lưu bằng reversible encryption), S3 ("tunable, slow, and include a salt"), S8 trang sống ("strong, slow hashing algorithms… unique salt"; "Fast hashing algorithms such as SHA-256 are not suitable"). Không đưa SHA-256 thuần cho mật khẩu | verified |

Kiểm chung:
- Khẳng định mới chưa có nguồn: không. Từ tuyệt đối ("không thể", "chỉ có thể", "luôn", "không bao giờ", "an toàn hơn"): không còn. Hedge giữ đủ: "không khả thi về mặt tính toán", "ở ví dụ này", "chỉ để minh hoạ", "cách thường gặp", "hash thuần", "nên".
- Opinion nhịp 7 vẫn đánh dấu ("Theo mình" ở VO và hình). Bảo mật/PII/ẩn danh: không đổi, đạt.
- Việc để lại (không phải lỗi): đo TTS (≈280 từ, có thể vượt 82 s; cụm cắt tiếp theo là (2)-(4) trong script, vẫn không đụng hedge, và cắt nào cũng cần ghi lại ở đây); ASR cho "4648", "hellp", "salt", "Fernet", "InvalidToken"; dòng code >27 ký tự do storyboarder chia.

Kết luận delta: Blocker 0, Major 0, Minor 0 còn mở. **Gate: passed** (script v1.1).

## Ghi chú TTS (2026-12-07)
- Đo TTS (Hải Đăng, --verify 3): lời đọc kết thúc ≈ 81.2 s, tổng 84.7 s kèm outro. Trong mục tiêu (≤ 82 s / ≤ 88 s) nên KHÔNG cắt cụm nào; script giữ nguyên v1.1.
- Phát âm tiếng Anh: xem `pronunciation.tsv` (ASR tiếng Anh; ưu tiên nghe: OWASP, salt, Fernet, hellp, SHA-256, hashing, byte).

## Delta chữ trên hình (storyboard, fact-checker độc lập, 2026-12-07)

Phạm vi: các chữ "MỚI" trong bảng "Chữ trên màn hình" của `storyboard.md` + hình ẩn dụ vật liệu. Đối chiếu với S1, S2, S5, S6, S8, S9, S10 đã mở ở các lượt trước (trích dẫn không đổi) và chạy lại code.

Chạy lại code (python3, không `-I`, cryptography 50.0.1): đoạn Fernet ĐÃ CHIA DÒNG đúng như trên hình (`from cryptography import (` / `    fernet)` / `k = (fernet.Fernet` / `     .generate_key())` / `f = fernet.Fernet(k)` / `t = f.encrypt(b"hello")` / `f.decrypt(t)  # b'hello'`) chạy được, ra `b'hello'`; giải bằng key khác ra `InvalidToken`; hai lần encrypt cho hai token khác nhau (`t != t2` True). Tính lại: hello/hellp khác 63/64, ô khớp duy nhất ở chỉ số 45 (hàng 6, cột 6), `2cf24dba5fb0` và `fdd7585e08c4` khớp output.txt.

| Chữ MỚI | Verdict | Mức | Ghi chú / sửa đề xuất |
|---|---|---|---|
| `title`: "Hashing và Encryption có giống nhau?" | verified | - | Câu hỏi, nội dung trả lời (khác mục đích: lấy lại được hay không). Không clickbait. |
| `card_hash` "hash", `card_enc` "encryption" | verified | - | Tên, S1, S2. |
| `hash_no_back` "✗ không giải ngược" | verified, có hedge thiếu ở hook | minor (m5) | Khớp VO "không có phép giải ngược" (S6 "one-way hash functions", S8 "one-way function"). Ở hook (≈4,3 s) chưa có hedge NIST (hedge "không khả thi về mặt tính toán" mới hiện ở B3b); "không giải ngược" chỉ là mô tả chức năng (không có hàm ngược), không nói "không bao giờ/không thể", nên chấp nhận được. Đề xuất (nếu muốn khớp VO từng chữ): `✗ không có phép giải ngược`. Không nên đổi thành "không thể giải ngược". |
| `enc_back` "✓ giải mã bằng key" | verified | - | S2, S9, S10: đúng key thì decrypt ra `hello`. Điều kiện "bằng key" đã nằm trong nhãn; không ngụ ý ai cũng giải được. |
| `lbl_sha` "SHA-256" | verified | - | S6, S3. |
| `hello` (nhãn S2b), `lbl_pair` "hello"/"hellp" | verified | - | Chuỗi giả, S10. Hai lần cùng input cùng lưới đúng (S10 `h1 == h2`). |
| `common_way` "Cách thường gặp" | verified | - | Đúng hedge M1 đã duyệt ở v1.1; S8 mô tả thử danh sách ứng viên. Không nói "duy nhất". Nên đặt sát chuỗi `đoán thử → hash → so khớp` như storyboard. |
| `lbl_file`, `lbl_hash` "file", "hash" | verified | - | Tên thẻ. |
| `res_bad` "✗" (kết quả so khớp) | verified | minor (m6) | Sự kiện: đổi file mà giữ hash cũ thì hash tính lại khác (S6 "very high probability ... different message digest"). Rủi ro nhỏ: cùng ký hiệu `✗` đã dùng cho "không giải ngược" (B1, B3a) và `InvalidToken` (B5d) nên dễ lẫn nghĩa. Đề xuất: `✗ không khớp` (chữ đi kèm ký hiệu, không dựa vào màu). |
| `cap_detect` "phát hiện thay đổi" | verified | - | S6. Caption ngắn của một kịch bản cụ thể, không khẳng định 100%; VO cũng không nói xác suất. |
| `cap_bypass` "qua mặt được" + `res_ok` "OK" | ASSUMPTION (đã đánh dấu) | - | Suy từ định nghĩa hash không khoá; `forge_note` "Phần giả mạo: suy ra từ định nghĩa" bắt buộc hiện cùng nhịp (storyboard đã ghi), không gắn nguồn NIST. Giữ. |
| `lbl_right_key` "đúng key", `lbl_wrong_key` "sai key" | verified | - | S9, S10. |
| `two_tokens` `gAAAA...` ≠ `gAAAA...` + `cap_two` "encrypt 2 lần → 2 token khác nhau" | sự thật đúng, hình dễ gây hiểu nhầm | minor (m7) | Sự thật đúng (S10, chạy lại: `t != t2`). Nhưng hai chuỗi chữ hiển thị giống hệt nhau với `≠` ở giữa dễ đọc là mâu thuẫn hoặc lỗi; phụ thuộc hoàn toàn vào `token rút gọn`. Tôi chạy thử: hai token thật khác nhau từ ký tự thứ 13 (chỉ số 12), nên chuỗi `gAAAA...` (5 ký tự) luôn trông giống nhau. Đề xuất sửa nguyên văn: hiển thị mỗi token đủ dài để thấy chỗ khác, tính bằng code (không gõ tay), ví dụ 20 ký tự đầu của hai token thật của một lần chạy rồi `...` (hai chuỗi khác nhau ngay trước dấu `...`), giữ `≠` và `token rút gọn`. Hoặc theo phương án dự phòng của storyboard (mục 4): thay bằng hai mẫu ô khác nhau, bỏ `≠`. Không cần đổi caption. Token thật chỉ là token demo (key sinh tạm, không phải bí mật), nhưng vẫn không hiện đầy đủ, không hiện key. |
| `out_plain` `b'hello'`, `out_invalid` `InvalidToken` | verified | - | Đã chạy. |

### Hình ẩn dụ vật liệu

- **Hash = khối đặc kín không cửa, không lỗ khoá:** truyền đạt đúng "không có phép giải ngược" (S6, S8). Không ngụ ý "không bao giờ giải được" miễn là chữ B3b "Không khả thi về mặt tính toán (NIST)" vẫn hiện và B3c cho thấy cách thường gặp (đoán thử, hash, so khớp). Ghi chú cho producer: không vẽ khối như "két sắt bất khả xâm phạm" hoặc đóng dấu "an toàn"; đây là vật không có đường lui, không phải vật chống tấn công. Đạt.
- **Encryption = hộp mờ có khe key, đúng key thì trong lại, sai key vẫn mờ:** đúng S2/S9 (có key thì khôi phục, không key thì không). Đây là ẩn dụ "che" chứ không phải "bảo đảm an toàn tuyệt đối"; video cũng không nói "an toàn" nên không vi phạm. Lưu ý nhỏ: S9 cho biết token chứa thời điểm tạo ở dạng plaintext, nên "mờ hoàn toàn" là đơn giản hoá; không cần nêu trong video 84 s, chấp nhận. Đạt.
- **Base64 = tấm kính trong suốt, nhìn xuyên được:** khớp S5 §12 ("does not provide any computational confidentiality") và "Giải lại không cần key". Không mâu thuẫn "visually hides" vì VO đã nói "Nhìn cũng khó đọc". Đạt.
- Ba vật phân biệt bằng chất liệu, không bằng màu; không có biểu tượng khoá ở làn Base64 và hash. Đạt.

### Việc cần báo khác

- m8 (minor, quy trình): storyboard viết "chuỗi code, digest, token rút gọn, `aGVsbG8=` và chỉ số ô khớp 63/64 tính bằng code ở `research/code/onscreen_sec06.py` (có assert, chạy lại demo)" nhưng thư mục `research/code/` hiện chỉ có `demo.py`, `output.txt`, `README.md`; file `onscreen_sec06.py` KHÔNG tồn tại. Tôi đã tự tính lại các giá trị (63/64, chỉ số 45, digest rút gọn đúng), nên nội dung không sai, nhưng claim "tính bằng code, có assert" chưa kiểm chứng được. Đề nghị storyboarder/producer tạo file (kèm assert) trước production, nếu không thì sửa câu trong storyboard.
- Bảo mật/PII: không đổi (không hiện key, token đầy đủ, PII, tên công ty; chuỗi giả `hello`/`hellp`). Đạt.
- Phụ đề (mục "Phụ đề" của storyboard) dùng đúng văn bản VO đã duyệt; không kiểm lại.

### Kết luận delta chữ trên hình
Blocker 0 · Major 0 · Minor 4 (m5 hedge hook `không giải ngược`, m6 ký hiệu `✗` đa nghĩa, m7 `two_tokens` giống nhau, m8 thiếu `onscreen_sec06.py`). Không có minor nào chặn; nên sửa m7 và m8 trước production. **Gate: passed** (không đổi).
