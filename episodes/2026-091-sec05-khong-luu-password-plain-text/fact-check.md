# Fact-check — 2026-091-sec05-khong-luu-password-plain-text

- **Script đã kiểm:** script.vi.md (v1.0, 2026-12-07)
- **Người/agent kiểm:** fact-checker (độc lập; tự mở lại nguồn sống ngày 2026-12-07, không dựa notes)
- **Ngày:** 2026-12-07
- **Kết quả:** passed (0 blocker, 0 major, 5 minor)

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Hai user giả định, alice và bob, dùng chung một password" | N1 VO + bảng | ASSUMPTION | S9 | verified (nhãn giả định có mặt) | — | — |
| 2 | "Nếu database lưu plain text, ai đọc được database hay bản sao của nó là thấy password dùng được ngay" | N1 VO | FACT (suy luận từ định nghĩa) | S3, S9 | verified | minor | CWE-256 chỉ định nghĩa "stores a password in plaintext"; "dùng được ngay" là hệ quả logic, không phải câu trích. Chấp nhận là FACT vì là định nghĩa của plaintext (đọc được = dùng được) và demo in đúng như vậy; có điều kiện "Nếu ... ai đọc được". Không cần sửa VO; ghi nhãn "FACT (suy ra từ định nghĩa) [S3, S9]". |
| 3 | "OWASP viết rõ: password không bao giờ nên lưu dạng plain text" | N2 VO | FACT | S1 | verified | — | OWASP: "Passwords should never be stored in plain text." Khớp (should never = không bao giờ nên). |
| 4 | "NIST thì yêu cầu lưu dạng salted và hashed" | N2 VO + hình | FACT | S2 | verified | — | NIST SP 800-63B-4 Password Verifiers: "Passwords SHALL be salted and hashed using a suitable password hashing scheme." SHALL = yêu cầu bắt buộc, "yêu cầu" đúng. VO không gán cho NIST câu "no plain text". |
| 5 | "NIST còn nhắc: password lộ ở một site có thể bị thử ở site khác, nên mỗi dịch vụ cần một password riêng" | N3 VO | FACT | S2 | partially | minor | NIST (mục Usability): "The use of distinct passwords is important to avoid 'password stuffing' attacks" (dùng password lộ từ site này vào tài khoản ở site khác). "mỗi dịch vụ cần một password riêng" hơi mạnh hơn "distinct passwords is important". Sửa nguyên văn: "NIST còn nhắc: password lộ ở một site có thể bị thử ở site khác, nên dùng password khác nhau cho từng dịch vụ rất quan trọng." Hình: "Dùng password khác nhau cho mỗi dịch vụ". |
| 6 | "Cách đúng là lưu hash. Hash đi một chiều, không giải ngược ra password." | N4 VO | FACT | S1 | verified | — | OWASP: "it is impossible to 'decrypt' a hash and obtain the original plaintext value". N8 hedge việc đoán. |
| 7 | "Lúc đăng nhập, hệ thống hash password vừa nhập rồi so với hash đã lưu." | N4 VO + sơ đồ | FACT (đơn giản hoá) | S9 (`verify()`) | partially | minor | Với salt, hệ thống phải hash bằng ĐÚNG salt đã lưu của tài khoản đó; N4 chưa nói vì salt chưa được giới thiệu. Không thành sai (đây là đơn giản hoá hợp lệ, N6 bổ sung "salt lưu cùng hash"), nhưng người xem có thể hiểu "hash lại ra y hệt" mà không cần salt. Đề xuất: giữ VO N4; trong N6 thêm vế "lúc đăng nhập, hệ thống lấy salt đã lưu để hash lại", hoặc chú thích hình N4 "(đơn giản hoá, chi tiết salt ở bước sau)". |
| 8 | "hash nhanh như SHA-256 thuần không hợp, vì cho phép kẻ tấn công đoán thật nhiều lần trong thời gian ngắn" | N5 VO | FACT | S1 | verified | — | OWASP: "Fast hashing algorithms such as SHA-256 are not suitable for password storage because they allow attackers to perform large numbers of guesses quickly." Không số liệu. |
| 9 | "Cần hàm hash password chậm có chủ đích" / "Cần: chậm + có salt" | N5 | FACT | S1, S5 | verified | — | Python docs: "must be tunable, slow, and include a salt"; OWASP "strong, slow hashing". |
| 10 | "Salt: giá trị ngẫu nhiên, riêng cho từng password" | N6 VO | FACT | S1 | verified | — | OWASP: "unique, randomly generated string ... added to each password". |
| 11 | "alice và bob cùng password nhưng salt khác nên hash khác" | N6 VO | FACT | S1, S9 | verified | — | OWASP: "the different salts will result in different hashes even if the passwords are the same." Demo assert pass. |
| 12 | "và chặn bảng tra dựng sẵn" | N6 VO | FACT | S1 | verified | — | OWASP: salt "prevent attackers from using precomputed lookup tables like rainbow tables". |
| 13 | "Salt không phải bí mật, nó được lưu cùng hash." | N6 VO | FACT | S2, S1 | verified | minor | Lưu cùng hash: NIST "Both the salt value and the resulting hash SHALL be stored". "Không bí mật": OWASP chỉ nói gián tiếp ("Unlike a password salt, the pepper should not be public"). Chấp nhận; nguồn ghi S2 cho vế lưu, S1 cho vế không bí mật (đã có trong nhãn). |
| 14 | Hex trên hình: alice salt=98fa271c... hash=0a41e789cb3fc389...; bob salt=33fedfdf... hash=7907787ca0561653... | N6 on-screen + khối code | FACT (output) | S9 | verified | — | Khớp từng ký tự `output.txt` mục "3.9.6 LibreSSL 2.8.3" (một lần chạy duy nhất, không lẫn với lần 3.12.12 hay lần chạy lại hôm nay). Bản chạy lại hôm nay ra giá trị khác (14130134.../b9981eb6b46aa144...; be5565d4.../8103c81cbedd5961...) đúng như dự kiến vì salt ngẫu nhiên: hình PHẢI dùng cặp đã lưu, không lấy từ lần chạy mới. |
| 15 | "Theo trang OWASP hiện hành, ưu tiên Argon2id. Không có thì scrypt. bcrypt cho hệ thống cũ, PBKDF2 khi cần FIPS." | N7 VO + danh sách | FACT | S1 | verified | — | Mở lại 2026-12-07: thứ tự OWASP = 1 Argon2id (19 MiB, 2 lần lặp, p=1), 2 scrypt ("when the former is not available"), 3 bcrypt ("only ... in legacy systems where Argon2 and scrypt are not available"), 4 PBKDF2 (FIPS-140 "preferred algorithm when these are required"). Khớp danh sách 4 dòng; có ngày đọc nên hedge được thay đổi theo thời gian. |
| 16 | "Demo dùng PBKDF2 chỉ vì thư viện chuẩn của Python không có Argon2id, không phải vì nó tốt nhất." | N7 VO | FACT | S5, S9 | partially | minor | Vế "Python chuẩn không có Argon2id" đúng (xem Code bên dưới). Vế "chỉ vì" là quan hệ nhân quả chưa đủ: stdlib CÓ `hashlib.scrypt` (hạng 2 của OWASP) trên nhiều bản build; lý do thực sự chọn PBKDF2 là chạy được trên bản build của máy (3.9.6/LibreSSL không có scrypt) và là mức OWASP cho FIPS. Người xem rành Python có thể hỏi "sao không scrypt?". Sửa nguyên văn: "Demo dùng PBKDF2 vì nó có sẵn trong thư viện chuẩn của Python, còn Argon2id thì không. Không phải vì PBKDF2 tốt nhất." Hình "Demo: PBKDF2 vì có sẵn trong Python" giữ nguyên (đúng). |
| 17 | Hình/code: `600,000` lần lặp, "OWASP, đọc 2026-12-07"; `hashlib.pbkdf2_hmac("sha256", pw_bytes, salt, 600_000)` | N7 on-screen, khối code | FACT | S1, S5, S9 | verified | — | OWASP: "PBKDF2-HMAC-SHA256: 600,000 iterations (recommended)". Chữ ký `pbkdf2_hmac(hash_name, password, salt, iterations, dklen=None)` đúng. `secrets.token_bytes(16)` khớp demo; Python docs: salt "about 16 or more bytes". Đây là trích đoạn đã đổi tên biến (`pw_bytes`, `dk`): storyboard phải ghi "trích đoạn". |
| 18 | "Hash tốt cũng không cứu được password quá yếu, vì kẻ tấn công vẫn có thể đoán." | N8 VO | FACT | S1 | verified | — | OWASP: "Strong passwords stored with modern hashing ... should be effectively impossible [to crack]" + cơ chế đoán rồi so. Mệnh đề "password yếu thì vẫn bị đoán" là suy luận chính đáng, không nói quá. |
| 19 | "Theo mình, đừng tự chế: dùng thư viện hay framework có sẵn." | N8 VO | OPINION | S1 (gián tiếp) | verified (có nhãn) | — | Đã đánh dấu OPINION + "Theo mình" trên hình. OWASP: "majority of modern languages and frameworks provide built-in functionality". |
| 20 | Hình "Hash tốt ≠ password yếu an toàn" | N8 on-screen | FACT | S1 | partially | minor | Ký hiệu "≠" mơ hồ (đọc ra "hash tốt khác password yếu an toàn"?). Sửa nguyên văn: "Hash tốt không cứu được password yếu". |
| 21 | "Không lưu plain text. Lưu hash chậm, có salt riêng cho từng password." | N9 | FACT | S1, S2 | verified | — | Tổng hợp đúng các nguồn trên. |

## Code
- File: `research/code/demo.py`, `output.txt`, `README.md` · Môi trường chạy lại: Python 3.9.6 (/usr/bin/python3, LibreSSL 2.8.3, macOS), 2026-12-07 · Kết quả: chạy thành công, mọi assert pass (đúng/sai password, 2 user cùng password -> salt khác + hash khác, hash không chứa password gốc); `hashlib.scrypt` không có trên build này đúng như README. Hex mới khác `output.txt` (đúng bản chất ngẫu nhiên) · Không chạy lại được bản 3.12.12 (không cài trên máy), chấp nhận `output.txt` làm bằng chứng cho phần scrypt vì VO/hình không dùng.
- (4) "Python chuẩn không có Argon2id": `hashlib.algorithms_available` trên 3.9.6 không có argon2 (danh sách: blake2b/s, md5, sha1/224/256/384/512, sha3_*, shake_*, ripemd160, whirlpool, ... ), `hasattr(hashlib, "argon2") == False`. Lưu ý `algorithms_available` chỉ liệt kê hàm băm chứ không phải KDF, nên bằng chứng chính là docs hashlib hiện hành (bản Python 3 mới nhất): mục key derivation chỉ có `pbkdf2_hmac` và `scrypt`, không nhắc Argon2. Kết luận: verified.
- Khớp lời nói: có. Hex trên hình (mục 14) khớp đúng một lần chạy đã lưu. Code trong script là trích đoạn: ngữ nghĩa khớp `demo.py` (ITER=600_000, `token_bytes(16)`, `pbkdf2_hmac("sha256", ...)`).

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook #1 là điều kiện "Nếu..." trên dữ liệu giả định, có nhãn "Ví dụ giả định"; không dùng vụ rò rỉ thật, không con số. Tiêu đề "Vì sao không được lưu password dạng plain text?" được trả lời bởi N1 (đọc được ngay), N3 (tái sử dụng), N2 (OWASP/NIST).

## Kiểm tra các điểm được yêu cầu
1. "dùng được ngay": chấp nhận là FACT suy từ định nghĩa (mục 2), có điều kiện "Nếu ... ai đọc được". Không còn ngầm khẳng định "log" hay vụ thật.
2. "yêu cầu" N2: khớp "SHALL" của S2 (mục 4). Không gán "no plain text" cho NIST. OK.
3. Luồng đăng nhập N4: không sai, chỉ thiếu salt (mục 7, minor).
4. Stdlib không có Argon2id: verified (mục Code), nhưng lý do "chỉ vì" cần chỉnh (mục 16, minor).
5. Nhãn "Ví dụ giả định" cho mọi frame có `Summer2026!`: N1 có nhãn đầy đủ. Tuy nhiên khối "Output trên hình" (có dòng `DB plain text: alice | Summer2026!`) không ghi nhãn, và N6 có thể tái hiện bảng. Minor (M5): storyboard phải đặt nhãn "Ví dụ giả định" trên MỌI frame hiện `Summer2026!`. Đề xuất thêm vào mô tả hình N6 và khối output: "mọi frame có Summer2026! hiện nhãn 'Ví dụ giả định'". Tôi không thấy frame nào trong script hiện `Summer2026!` không nhãn một cách chắc chắn nên không nâng lên major.
6. Không gán tên Argon2/bcrypt/scrypt cho NIST: đạt. Đã mở lại S2: tên các thuật toán này không xuất hiện trong phần văn bản đọc được; N2/N3/N7 chỉ gán OWASP cho danh sách thuật toán. N7 ghi rõ "Theo OWASP".

## Bảo mật, PII, ẩn danh
- [x] Không có PII/credentials thật; `alice`, `bob`, `Summer2026!` giả định có nhãn.
- [x] Không có EXPERIENCE; không cần checklist ẩn danh.
- [x] Checklist bảo mật: có phòng thủ rõ ràng (hash chậm + salt); không exploit, không hướng dẫn crack/dò password, không CVE; demo chỉ in bộ nhớ trên DB giả.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 5 (M1 mục 5 "mỗi dịch vụ"; M2 mục 7 luồng đăng nhập thiếu salt; M3 mục 16 lý do "chỉ vì"; M4 mục 20 ký hiệu "≠"; M5 nhãn "Ví dụ giả định" ở mọi frame có `Summer2026!`). Mục 2 và 13 ghi chú nhãn, không bắt buộc sửa.
- Gate: **passed**. Scriptwriter nên xử lý 5 minor trước storyboard; đo thời lượng TTS vẫn còn là việc mở (không thuộc fact-check). Nếu sửa VO N3/N7, các thay đổi không được tăng quá ~5 từ để giữ ngân sách thời lượng; sau sửa chỉ cần kiểm lại 2 nhịp đó.

## Đã áp dụng (script v1.1, 2026-12-07)
- M1 (mục 5): VO nhịp 3 đổi nguyên văn thành "...nên dùng password khác nhau cho từng dịch vụ rất quan trọng."; hình: "Dùng password khác nhau cho mỗi dịch vụ".
- M2 (mục 7): VO nhịp 4 giữ; nhịp 6 thêm vế "và lúc đăng nhập hệ thống lấy salt đã lưu để hash lại"; hình nhịp 4 thêm chú thích nhỏ "(đơn giản hoá, chi tiết salt ở bước sau)".
- M3 (mục 16): VO nhịp 7 đổi nguyên văn: "Demo dùng PBKDF2 vì nó có sẵn trong thư viện chuẩn của Python, còn Argon2id thì không. Không phải vì PBKDF2 tốt nhất."
- M4 (mục 20): hình nhịp 8 đổi thành "Hash tốt không cứu được password yếu".
- M5: ghi chú storyboard trong script: mọi frame có `Summer2026!` phải hiện nhãn "Ví dụ giả định"; hex trên hình dùng đúng cặp đã lưu trong `output.txt` mục 3.9.6.
- Cắt để vừa thời lượng (TTS đo lần 1: tổng 90.2 s, lời đọc kết thúc khoảng 84.7 s, vượt mục tiêu 82/88 s): (a) nhịp 6 bỏ vế "và chặn bảng tra dựng sẵn" (mục 12 không còn trong VO; không mất khẳng định khác); (b) nhịp 8 bỏ vế "vì kẻ tấn công vẫn có thể đoán" (mục 18 chỉ còn "Hash tốt cũng không cứu được password quá yếu", vẫn khớp S1; đề xuất thêm ở storyboard nếu cần). Hai cụm này chỉ là xoá, không thêm ý mới.
- Chưa có delta fact-check cho các chữ đã đổi ở nhịp 3, 6, 7; đề nghị fact-checker xem lại nhanh 3 nhịp này.
- Cập nhật sau render lần 3 (cắt thêm nhịp 8): sau hai cụm trên VO vẫn kết thúc ở 84.0 s (> 82 s), nên XOÁ cả câu "Hash tốt cũng không cứu được password quá yếu." khỏi VO nhịp 8 (còn "Theo mình, đừng tự chế: dùng thư viện hay framework có sẵn."). Mục 18 không còn trong VO; dòng chữ trên hình "Hash tốt không cứu được password yếu" (M4) vẫn có thể giữ như ghi chú hình hoặc bỏ ở storyboard. Kết quả đo: lời đọc kết thúc ~81.2 s, tổng 84.6 s (gồm outro).

## Delta chữ trên hình (storyboard T01–T38, 2026-12-07)

Phương pháp: mở lại S1 (OWASP Password Storage) và S2 (NIST SP 800-63B-4) ngày 2026-12-07, so từng chữ; đối chiếu `research/code/demo.py` và `output.txt` mục 3.9.6. Không chạy lại demo (hex phải là cặp đã lưu).

| ID | Chữ trên hình | Nguồn đối chiếu | Verdict | Mức | Đề xuất |
|---|---|---|---|---|---|
| T06 | "Passwords should never be stored in plain text." | S1 mục mở đầu: đúng từng chữ, kể cả dấu chấm | verified | - | - |
| T09 | "Passwords SHALL be salted and hashed using a suitable password hashing scheme." | S2 Password Verifiers: đúng từng chữ | verified | - | - |
| T11-T13 | `site A`/`site B`, `password lộ`, `thử` | S2 Usability: "an attacker uses a compromised password from one site to access the user's account on other sites" ("password stuffing"). Không có số liệu tái sử dụng. | verified | minor | Mũi tên `thử` không có "kẻ tấn công" nhưng ý khớp S2. Giữ; không thêm số/% nào. |
| T14 | "Dùng password khác nhau cho mỗi dịch vụ" | S2: "maintain distinct passwords for each authenticated service"; "use of distinct passwords is important" | verified | - | - |
| T16 | "(đơn giản hoá, chi tiết salt ở bước sau)" | Nhãn đơn giản hoá, nhịp 6 bổ sung salt | verified | - | - |
| T25 | "đăng nhập: salt đã lưu → hash lại" | S2: salt và hash đều được lưu; luồng hash lại là `verify()` trong demo (S9) | verified | minor | Sửa nhãn nguồn trong bảng storyboard: S2 chỉ hỗ trợ "lưu salt cùng hash"; luồng đăng nhập là S9. |
| T26-T27 | `1 Argon2id` · `2 scrypt` · `3 bcrypt (legacy)` · `4 PBKDF2 (cần FIPS)`, "Theo OWASP, đọc 2026-12-07" | S1 mở lại: Argon2id; "If Argon2id is not available, use scrypt"; bcrypt "only ... in legacy systems where Argon2 and scrypt are not available"; "If FIPS-140 compliance is required, use PBKDF2" | verified | - | Thứ tự đúng. |
| T28-T29 | `demo dùng`, "Demo: PBKDF2 vì có sẵn trong Python" | S5, S9; khớp VO sau M3 | verified | - | - |
| T30-T31 | `demo.py · trích đoạn`, code 3 dòng | `demo.py`: `hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, ITER)`, ITER = 600_000; đổi tên biến đã ghi "trích đoạn" | verified | - | - |
| T32 | "600,000 lần lặp · OWASP, đọc 2026-12-07" | S1: "PBKDF2 with a work factor of 600,000 or more ... HMAC-SHA-256"; "PBKDF2-HMAC-SHA256: 600,000 iterations" | verified | - | - |
| T01 | "Vì sao không lưu / password plain text?" | Tiêu đề dạng câu hỏi, không thêm khẳng định | verified | - | - |
| T22 | hex alice 98fa271c.../0a41e789cb3fc389..., bob 33fedfdf.../7907787ca0561653... | `output.txt` mục 3.9.6 (LibreSSL 2.8.3): khớp từng ký tự | verified | - | - |

### Hai minh hoạ
- Nhịp 4b (mũi tên ngược bị ✗): chấp nhận. Hình chỉ phủ định "giải ngược" (S1: "impossible to 'decrypt' a hash"), không nói tuyệt đối "không thể bị phá". Giữ ✗ không kèm chữ; không thêm "an toàn tuyệt đối". Lưu ý: sau khi cắt, hedge "vẫn bị đoán" của nhịp 8 không còn; nhịp 5 vẫn nói "đoán thật nhiều lần" nên không thành sai.
- Nhịp 5b/5c (lưới chấm đổ nhanh / sáng chậm): **minor, đề xuất BỎ**. Không có số/đơn vị, nhưng "1,0 s cho 60 chấm" so với "0,6 s/chấm" ngầm dựng một tỉ lệ tốc độ và thời gian băm mỗi lần, trong khi `sources.md` đã bỏ mọi benchmark và thời gian hash. Hai thẻ chữ vẫn đủ nghĩa. Nếu giữ, chỉ coi là định tính và không gắn nhịp cố định.

### Các điểm yêu cầu xác nhận
- Dòng "Hash tốt không cứu được password yếu": trong `storyboard.md` chỉ còn ở hàng T34 (đánh dấu BỎ), mục quyết định và mục "Việc cần" số 3; không có trong bất kỳ beat nào. Còn sót ở cột On-screen nhịp 8 của `script.vi.md` (minor, scriptwriter gỡ cho đồng bộ).
- `Summer2026!`: chỉ ở beat 1a-1b, có T02 `Ví dụ giả định`; nhịp 6 không hiện chuỗi này nhưng vẫn có nhãn (alice/bob, hex). Minor: câu "Frame đầu của nhịp 1 là frame duy nhất có chuỗi này" nên viết "nhịp 1 (1a-1b) là nơi duy nhất", kèm frame chớp chuyển cảnh.
- `research/code/onscreen_sec05.py` (storyboard viện dẫn) lúc tôi mở lần đầu chưa có, sau đó mới xuất hiện trong thư mục. Tôi chưa chạy nó (việc chạy bị chặn); hex đã được kiểm tay với `output.txt`. Người giao việc có thể tự chạy file này để kiểm thêm.

### Tổng kết delta
Blocker 0 · Major 0 · Minor 4 (T25 nhãn nguồn; 5b/5c; T34 còn trong script; ghi chú nhãn nhịp 1 cho frame chớp). Gate `fact_check` giữ **passed**.
