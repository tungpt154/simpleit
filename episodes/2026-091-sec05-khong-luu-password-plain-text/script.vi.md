# Script (vi) — Vì sao không được lưu password dạng plain text?

- **ID:** 2026-091-sec05-khong-luu-password-plain-text
- **Phiên bản:** v1.1 (2026-12-07; áp dụng M1–M5 của fact-check; nhịp 3, 6, 7 đổi chữ nên cần delta fact-check nhẹ)
- **Số từ (VO):** 259 từ viết (9 nhịp; chưa tính outro cố định). **Ước lượng:** nhiều thuật ngữ tiếng Anh (OWASP, NIST, SHA-256, Argon2id, PBKDF2, FIPS), ít số → khoảng 75–82 s lời đọc, chưa chắc; phải đo lại bằng `scripts/tts/render.py --voice "Hải Đăng" --outro --verify 3` ngay sau fact-check. Mục tiêu lời đọc ≤ 82 s, tổng cả outro ≤ 88 s. Nếu vượt: cắt nhịp 8 trước, rồi rút nhịp 3.
- **Ý chính:** Lưu password plain text thì ai đọc được database (hoặc bản sao) thấy password dùng được ngay; cách đúng là lưu hash bằng hàm hash password chậm, có salt riêng cho từng password.
- **Style Lemo:** `visual-investigation` (ứng viên của brief; chọn lại ở treatment, ghi lý do nếu đổi).

## Phương án hook
1. "Hai user giả định, alice và bob, dùng chung một password. Nếu database lưu plain text, ai đọc được database hay bản sao của nó là thấy password dùng được ngay." (hình đầu: bảng DB plain hiện `Summer2026!` ở cả hai dòng; được định nghĩa CWE-256 [S3] và demo [S9] chứng minh; nói rõ là ví dụ giả định)
2. "Cùng một password, nhưng trong database lại ra hai chuỗi hoàn toàn khác nhau. Đó là việc salt làm." (kết quả hiện ra từ demo [S9]: salt và hash khác nhau; hấp dẫn hơn nhưng bỏ qua nỗi đau chính là plain text)
3. "Database bị đọc trộm, và password nằm ngay đó, không cần giải mã gì cả." (ngắn, nhưng gần "tin tức" hơn; chỉ đúng nếu nói rõ là giả định, nên kém an toàn)

**Chọn:** #1 — lý do: ví dụ cụ thể ngay 0–3 s; mọi vế đều có nguồn (S3, S9); không dùng vụ rò rỉ thật hay con số nào; "bản sao" thay cho "backup/log" để không vượt nguồn (notes A2).

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–9s | Hai user giả định, alice và bob, dùng chung một password. Nếu database lưu plain text, ai đọc được database hay bản sao của nó là thấy password dùng được ngay. | "Ví dụ giả định" · bảng `DB plain text`: `alice | Summer2026!` / `bob | Summer2026!` | Khung đầu thấy trọn bảng 2 dòng, cả hai mép; không cận cảnh cắt chữ. Hai dòng password cùng sáng lên; biểu tượng "người đọc" chạm vào bảng, đọc được ngay. Căn x=540. | FACT [S3, S9] · ASSUMPTION (user/password giả) |
| 2 | 9–17s | OWASP viết rõ: password không bao giờ nên lưu dạng plain text. NIST thì yêu cầu lưu dạng salted và hashed. | "OWASP: không lưu plain text" · "NIST: salted + hashed" · "Nguồn: OWASP, NIST SP 800-63B-4" | Hai thẻ nguồn cạnh nhau (không dùng màu để phân biệt đúng/sai). Chữ "plain text" gạch ngang bằng dấu ✗. | FACT [S1, S2] |
| 3 | 17–25s | NIST còn nhắc: password lộ ở một site có thể bị thử ở site khác, nên dùng password khác nhau cho từng dịch vụ rất quan trọng. | "Dùng password khác nhau cho mỗi dịch vụ" · "Nguồn: NIST SP 800-63B-4" | Hai ô "site A" và "site B"; mũi tên đi từ password lộ ở A sang ô đăng nhập B. Không có số liệu. | FACT [S2] |
| 4 | 25–34s | Cách đúng là lưu hash. Hash đi một chiều, không giải ngược ra password. Lúc đăng nhập, hệ thống hash password vừa nhập rồi so với hash đã lưu. | `password → hash` (mũi tên một chiều, không có mũi tên ngược) · "so với hash đã lưu" · chú thích nhỏ "(đơn giản hoá, chi tiết salt ở bước sau)" | Sơ đồ ≤ 4 khối: password nhập → hash → so khớp ← hash trong DB. | FACT [S1, S3] |
| 5 | 34–43s | Nhưng hash nhanh như SHA-256 thuần không hợp, vì cho phép kẻ tấn công đoán thật nhiều lần trong thời gian ngắn. Cần hàm hash password chậm có chủ đích. | "SHA-256 thuần: quá nhanh" · "Cần: chậm + có salt" · "Nguồn: OWASP, Python hashlib docs" | Hai thẻ so sánh: "nhanh" gạch ✗, "chậm có chủ đích" dấu ✓. Không đồng hồ, không con số tốc độ. | FACT [S1, S5] |
| 6 | 43–55s | Thứ hai là salt: giá trị ngẫu nhiên, riêng cho từng password. Trong demo, alice và bob cùng password nhưng salt khác nên hash khác. Salt không phải bí mật, nó được lưu cùng hash, và lúc đăng nhập hệ thống lấy salt đã lưu để hash lại. | Bảng `DB salt + hash`: `alice | salt=98fa271c... | hash=0a41e789cb3fc389...` / `bob | salt=33fedfdf... | hash=7907787ca0561653...` · "Rút gọn từ một lần chạy thật" | Bảng hiện trọn; hai dòng salt và hai dòng hash được tô khác nhau; nhãn "cùng password" nối hai dòng. Hex lấy đúng từ một lần chạy (`output.txt`, Python 3.9.6), không gõ tay. | FACT [S1, S2, S9] |
| 7 | 55–68s | Theo trang OWASP hiện hành, ưu tiên Argon2id. Không có thì scrypt. bcrypt cho hệ thống cũ, PBKDF2 khi cần FIPS. Demo dùng PBKDF2 vì nó có sẵn trong thư viện chuẩn của Python, còn Argon2id thì không. Không phải vì PBKDF2 tốt nhất. | Danh sách xếp thứ tự: `1 Argon2id` · `2 scrypt` · `3 bcrypt (legacy)` · `4 PBKDF2 (cần FIPS)` · "Theo OWASP, đọc 2026-12-07" · "Demo: PBKDF2 vì có sẵn trong Python" · code `hashlib.pbkdf2_hmac` | Danh sách 4 dòng thấy trọn từ đầu, đánh số rõ thứ tự (không ngang hàng). Dòng 4 có chip nhỏ "demo dùng". Tham số (600,000 lần lặp) chỉ hiện ở góc code kèm "OWASP, đọc 2026-12-07", không đọc trong VO. | FACT [S1, S5, S9] |
| 8 | 68–77s | Theo mình, đừng tự chế: dùng thư viện hay framework có sẵn. | "Theo mình: đừng tự chế" | Thẻ ghi chú; dòng "Theo mình" tách riêng, nhãn quan điểm rõ. | FACT [S1] · OPINION |
| 9 | 77–82s | Tóm lại: không lưu plain text. Lưu hash chậm, có salt riêng cho từng password. | "Không plain text" · "Hash chậm + salt riêng" | Hai dòng chốt căn x=540 và nguồn nhỏ "OWASP, NIST". Sau đó outro cố định tự nối (không viết). | FACT [S1, S2] |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (phải xử lý trước fact-check). Script này không có `[UNVERIFIED]`.

**Ghi chú storyboard (M5):** MỌI frame có `Summer2026!` (nhịp 1, nhịp 6 nếu tái hiện bảng plain text, khối "Output trên hình") phải hiện nhãn "Ví dụ giả định". Hex trên hình dùng đúng cặp đã lưu trong `research/code/output.txt` mục 3.9.6 (alice 98fa271c.../0a41e789cb3fc389...; bob 33fedfdf.../7907787ca0561653...), không lấy từ lần chạy mới.

Đếm từ viết theo nhịp (VO): 31 + 21 + 23 + 29 + 30 + 41 + 40 + 29 + 15 = **259**.

## Code trên màn hình
Nguồn: `research/code/demo.py`, output: `research/code/output.txt` (lần chạy Python 3.9.6, LibreSSL 2.8.3, 2026-12-07). Dòng ≤ 27 ký tự khi lên hình; bản dưới là trích đoạn đã chia dòng, phải khớp ngữ nghĩa với `demo.py` (storyboard kiểm lại, đánh dấu "trích đoạn").
```text
salt = secrets.token_bytes(
    16)
dk = hashlib.pbkdf2_hmac(
    "sha256", pw_bytes,
    salt, 600_000)
```
Output trên hình (rút gọn, một lần chạy thật):
```text
DB plain text:
  alice  | Summer2026!
  bob    | Summer2026!
DB salt + hash:
  alice | salt=98fa271c...
        | hash=0a41e789cb3fc389...
  bob   | salt=33fedfdf...
        | hash=7907787ca0561653...
```

## Takeaway (1 câu)
Không lưu password plain text: lưu hash bằng hàm hash chậm, có salt riêng cho từng password.

## Phát âm tiếng Anh (cho `pronunciation.tsv`)
Thuật ngữ trong VO: plain text, password, database, user, hash, hashed, salted, salt, site, OWASP, NIST, SHA-256, Argon2id, scrypt, bcrypt, PBKDF2, FIPS, Python, framework, alice, bob, demo. Theo style.md: `OWASP`, `SHA-256`, `PBKDF2`, `Argon2id`, `salt` không ổn định, phải thử biến thể bằng `scripts/tts/tts.sh scripts/tts/en_check.py` (ghi chú gợi ý của notes G: "oh-wasp", "S H A two fifty six", "bee crypt", "ess crypt", "P B K D F two", "F I P S"). Không phiên âm kiểu Việt. Không có số trong VO ngoài SHA-256, Argon2id, PBKDF2 (nằm trong tên); ngày "2026-12-07" và "600,000" chỉ ở trên hình.

## Ghi chú cho fact-checker
- Chỗ đã đơn giản hoá:
  - Nhịp 1: "ai đọc được database hay bản sao của nó" thay cho "lộ DB, backup, log". Không dùng "log" vì không có nguồn (notes A2). "dùng được ngay" suy ra từ định nghĩa CWE-256 [S3] và demo [S9]; kiểm có chấp nhận là FACT không.
  - Nhịp 2: "không bao giờ nên lưu dạng plain text" dịch "Passwords should never be stored in plain text" [S1]. NIST: chỉ nói "salted and hashed" [S2]; VO không gán cho NIST câu "no plain text" (nhịp 2 tách hai vế theo hai nguồn). Kiểm "yêu cầu" khớp "SHALL" của S2.
  - Nhịp 3: "password lộ ở một site có thể bị thử ở site khác, nên mỗi dịch vụ cần password riêng" theo mục Usability của S2 ("password stuffing"); không nêu % người dùng tái sử dụng.
  - Nhịp 4: "Hash đi một chiều, không giải ngược ra password" theo S1 ("impossible to decrypt"); nhịp 8 hedge rằng vẫn bị đoán. Mô tả luồng đăng nhập (hash lại rồi so) là đơn giản hoá, khớp `verify()` trong demo [S9]; chưa nêu `compare_digest`.
  - Nhịp 5: "SHA-256 thuần không hợp" và "đoán thật nhiều lần trong thời gian ngắn" theo S1; "chậm có chủ đích" theo S5 ("tunable, slow, and include a salt"). Không có con số tốc độ, đúng yêu cầu BỎ. Chỉ nói SHA-256 thuần, không nói "SHA-256 + salt là đủ".
  - Nhịp 6: "chặn bảng tra dựng sẵn" theo S1 (rainbow tables, nhịp không nói thuật ngữ rainbow table); "Salt không phải bí mật, lưu cùng hash" theo S2 ("Both the salt value and the resulting hash SHALL be stored") và S1 (phân biệt với pepper). Hex trên hình: alice salt=98fa271c, hash=0a41e789cb3fc389; bob salt=33fedfdf, hash=7907787ca0561653, đối chiếu `output.txt` dòng 6–7 (Python 3.9.6). Không có số 32 bit hay 16 byte trong VO; trên hình `token_bytes(16)` là code của demo, nếu muốn chú thích "16 byte" phải ghi nguồn Python docs [S5], không gán cho NIST hay OWASP.
  - Nhịp 7: thứ tự Argon2id, scrypt, bcrypt (legacy), PBKDF2 (khi cần FIPS) theo S1 đọc 2026-12-07; VO nói "theo trang OWASP hiện hành", ngày ghi trên hình. "bcrypt cho hệ thống cũ" = "legacy systems" của S1. "thư viện chuẩn của Python không có Argon2id" theo notes B (và S5 chỉ liệt kê pbkdf2_hmac/scrypt); kiểm nhanh `hashlib.algorithms_available` không có argon2 nếu cần. Lý do demo không dùng scrypt (không có trên Python 3.9.6/LibreSSL của máy, S9) chỉ ghi ở đây, VO nêu lý do Argon2id. VO không ngụ ý PBKDF2 tốt nhất, không nêu NIST tên Argon2/bcrypt/scrypt, không nói bốn lựa chọn ngang nhau. Tham số (600,000) chỉ trên hình, ghi "Theo OWASP, đọc 2026-12-07"; demo `ITER = 600_000` khớp mức PBKDF2-HMAC-SHA256 của OWASP [S1].
  - Nhịp 8 [2026-12-07: câu "Hash tốt cũng không cứu được password quá yếu" đã BỊ CẮT khỏi VO và khỏi hình để vừa thời lượng, ghi trong fact-check.md; dòng dưới đây chỉ là lịch sử fact-check, không còn nằm trong video]: "Hash tốt cũng không cứu được password quá yếu" theo S1 ("effectively impossible" khi mật khẩu mạnh + hash đúng; kẻ tấn công vẫn đoán được trong một số tình huống); "đừng tự chế" là OPINION, có hậu thuẫn gián tiếp từ S1 ("built-in functionality"), trên hình ghi "Theo mình".
- Chỗ chưa chắc / ngoài nguồn:
  - Không có vụ rò rỉ thật, benchmark/tốc độ crack, % tái sử dụng, thời gian hash, "log", đúng danh sách BỎ. Không có chuỗi crack/dò password nào, chỉ giáo dục & phòng thủ.
  - Mô tả "biểu tượng người đọc" ở nhịp 1 chỉ là phong cách, không nêu tên sản phẩm hay công ty.
  - Mọi frame hiện `Summer2026!` phải mang nhãn "Ví dụ giả định".
  - Style Lemo `visual-investigation` chưa chốt; nếu đổi, không ảnh hưởng nội dung.
  - Thời lượng chưa đo bằng TTS; cụm tên tiếng Anh nhiều có thể làm dài hơn ước lượng.
  - Cần theo dõi: nhịp 6 là nhịp dày nhất (41 từ + bảng hex); nếu vượt giờ, bỏ vế "và chặn bảng tra dựng sẵn" (-6 từ) mà không mất khẳng định khác.
