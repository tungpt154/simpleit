# Fact-check — 2026-093-sec07-jwt-co-thuc-su-an-toan

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-12-07
- **Kết quả:** **passed** (0 blocker, 0 major, 6 minor)

Phương pháp: tự tải lại bản sống RFC 7519, 7515, 8725, 7518 (rfc-editor.org .txt), OWASP JWT Cheat Sheet (HTML) và Python `hmac` docs; grep từng câu trích trong `sources.md`. Chạy lại `research/code/demo.py` và `snippet.py`.

## Khẳng định

| # | Khẳng định (VO / hình) | Nhịp | Loại | Nguồn | Verdict | Mức | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "phần giữa chỉ cần đổi dạng là đọc ra, không cần khoá" | 1 | FACT | S2 §2/§7.1, S5, S8 | verified. S5: "The payload is only base64url encoded, not encrypted, so anyone who obtains the token can read every claim."; demo [2] đọc payload không khoá | - | |
| 2 | Hình: token giả 3 phần, JSON `{"sub":"42","role":"user","exp":2000000000}`, "Ví dụ giả định: token và khoá giả" | 1 | FACT/ASSUMPTION (đã nhãn) | S8 | verified. Token khớp dòng [1] của output.txt; có nhãn giả định. Khoá không lên hình | - | Chuỗi token phải lấy từ output.txt, không gõ tay |
| 3 | "JWT gồm ba phần cách nhau bằng dấu chấm: phần đầu, phần nội dung và chữ ký" | 2 | FACT | S2 §7.1 (JWS Compact) | partially. Đúng với JWT đã ký (JWS compact). JWE compact có 5 phần; câu đầu nhịp 2 chưa giới hạn "đã ký", nhịp sau mới giới hạn | minor (m1) | Xem m1 |
| 4 | "Với JWT đã ký, nội dung chỉ được đổi dạng chứ không bị giấu" | 2 | FACT | S2, S5 | verified. Có hedge "JWT đã ký" | - | |
| 5 | "Có loại mã hoá thật, nhưng video này nói loại đã ký" | 2 | FACT | S1 §1 ("plaintext of a JSON Web Encryption (JWE) structure ... encrypted") | verified (đã xác nhận trên rfc7519.txt dòng ~190) | - | Giữ câu này, nó là hedge chống hiểu nhầm |
| 6 | Hình "JWT đã ký (JWS): đọc được" / "JWT mã hoá (JWE): ngoài phạm vi"; không gọi base64url là "mã hoá" | 2 | FACT | S1, S2 | verified | - | |
| 7 | "ai cầm token cũng đọc được nội dung" | 3 | FACT | S5 | verified nguyên văn "anyone who obtains the token can read every claim" (cho JWT đã ký) | - | |
| 8 | "Theo OWASP, cách đơn giản nhất là đừng để thông tin nhạy cảm trong đó" | 3 | FACT | S5 | verified. Trang sống: "Omitting privacy-sensitive information from a JWT is the simplest way of minimizing privacy issues. Prefer keeping sensitive data server-side behind an opaque reference token." Đã ghi "Theo OWASP" (RFC 8725 không có câu này) | - | |
| 9 | "như mật khẩu" / hình "(ví dụ: mật khẩu)" | 3 | ví dụ của kênh | không có trong S5 | unsupported nhưng vô hại (ví dụ hiển nhiên về dữ liệu nhạy cảm, không phải số liệu/khẳng định kỹ thuật) | minor (m2) | Hình đặt "ví dụ: mật khẩu" dưới dòng "Nguồn: OWASP" dễ bị đọc như OWASP liệt kê. Đề xuất: tách "ví dụ" khỏi dòng nguồn hoặc ghi "ví dụ của kênh". Nhãn FACT [S5] + minh hoạ đã có |
| 10 | "chữ ký ... không giấu nội dung, mà cho biết nội dung chưa bị sửa" | 4 | FACT | S2 §1 ("integrity protection"), S5 ("integrity and authenticity, but not confidentiality") | verified | - | |
| 11 | "Đổi một ký tự thôi là bước kiểm tra báo sai" / hình "Đổi 1 ký tự payload → verify: False" "Kết quả thật từ demo" | 4 | FACT (demo) | S8 | verified. Chạy lại: `verify(đổi 1 ký tự payload) = False`, `verify(payload bị sửa) = False`. Là kết quả của demo HS256, nhãn "từ demo" có; VO không nói "mọi trường hợp" | - | |
| 12 | Code `verify`: tính lại chữ ký, `hmac.compare_digest`, rồi đọc claim | 5 | FACT | S6, S8 | verified. S6 trang sống: "Return a == b. This function uses an approach designed to prevent timing analysis ..., making it appropriate for cryptography." Chạy được, output khớp | - | |
| 13 | Code bắt buộc `exp` (`c["exp"]`) và không kiểm `iss`/`aud`; nhãn "bản minh hoạ" | 5 | lựa chọn của demo | S8, S1 §4.1 | partially. Không sai vì VO không nói đó là yêu cầu chuẩn, nhưng nhịp 7 liền sau nói nên kiểm iss/aud và "exp tuỳ chọn", người xem có thể thấy mâu thuẫn với code | minor (m3) | Xem m3 |
| 14 | "Chữ ký đúng vẫn chưa đủ. Máy chủ phải tự quy định thuật toán được phép, chứ không để token tự chọn" | 6 | FACT | S3 §3.1, §3.2 | partially. RFC 8725 §3.1: thư viện MUST cho phép caller chỉ định tập thuật toán; §3.2 (trích RFC 7515 §5.2): "it is an application decision which algorithms may be used", ứng dụng SHOULD coi JWS không chấp nhận là không hợp lệ. "Phải" đặt lên máy chủ hơi mạnh hơn chữ chuẩn, nhưng ý đúng | minor (m4) | Xem m4 |
| 15 | Hình "Server tự quy định thuật toán được phép", "Không để token tự chọn (`alg`)", "Nguồn: RFC 8725" | 6 | FACT | S3 | verified (cùng mức m4). Không nhắc `none`, thư viện, CVE: đạt | - | |
| 16 | "kiểm các thông tin ứng dụng yêu cầu, như thời điểm hết hạn, bên cấp, bên nhận" | 7 | FACT | S1 §4.1.1/4.1.3/4.1.4, S3 §3.8/3.9, S5 | verified. exp: "current date/time MUST be before the expiration" khi có exp; aud: bên nhận MUST từ chối nếu không khớp khi aud có mặt; iss: khoá phải thuộc issuer (S3 §3.8) | - | |
| 17 | "Theo chuẩn, chúng là tuỳ chọn" / hình "Theo RFC 7519: đều là tuỳ chọn (OPTIONAL)" | 7 | FACT | S1 §4.1.1, 4.1.3, 4.1.4 | verified: cả ba mục có "Use of this claim is OPTIONAL." (xác nhận trên rfc7519.txt dòng 471, 495, 513). S5: "Neither claim is mandatory" cho iss/aud | - | |
| 18 | "nên ứng dụng phải tự định rõ cái nào bắt buộc" | 7 | FACT | S1 §4.1 | partially. Chuẩn: "Applications using JWTs should define which specific claims they use and when they are required or optional" (should, không phải must) | minor (m4) | Đổi "phải" thành "nên" |
| 19 | "Nếu máy chủ không lưu thêm gì thì token chưa hết hạn vẫn dùng được" | 8 | FACT (suy luận có nguồn) | S5 + S1 §4.1.4 | partially. S5 không nói câu này; nó nói "you will need a solution for managing session invalidation". Suy luận từ định nghĩa exp (chỉ bị từ chối từ exp trở đi) hợp lý, có hedge "nếu máy chủ không lưu thêm gì" và không nói tuyệt đối, không quá tay | minor (m5) | Xem m5 |
| 20 | "Thêm danh sách thu hồi cũng được, nhưng theo OWASP, khi đó phiên không còn hoàn toàn không lưu trạng thái" | 8 | FACT | S5 | verified. Trang sống: "This can be achieved using a deny list of revoked sessions/tokens. If your application implements such a deny list, user sessions won't be completely stateless anymore which might defeat the benefits of stateless sessions." VO bỏ vế "defeat the benefits": không nói quá | - | |
| 21 | Hình: "Chưa hết hạn → vẫn dùng được, nếu server không lưu thêm gì"; "Thêm danh sách thu hồi = server phải nhớ thêm"; dòng thời gian phát/đăng xuất/hạn | 8 | FACT (suy luận) | S5, S1 | verified/partially cùng m5. Không nói "đừng dùng JWT": đạt | - | |
| 22 | "Chữ ký cho biết nội dung chưa bị sửa, không giấu nó" | 9 | FACT | S2, S5 | verified. Không nói "ai tạo" (S5: với MAC chỉ chứng minh do bên giữ khoá chung tạo): đạt | - | |
| 23 | "Theo mình, hãy kiểm xong rồi mới tin" | 9 | OPINION | - | đã đánh dấu ("Theo mình" ở VO và hình) | - | |

## Điểm rủi ro đã được yêu cầu soi

### m5 (minor): nhịp 8 thu hồi token
Không quá tay. Hai nửa: (a) "vẫn dùng được nếu server không lưu thêm gì" là hệ quả logic của stateless verify + `exp` (S1 §4.1.4), S5 xác nhận gián tiếp bằng "you will need a solution for managing session invalidation"; (b) vế deny list khớp S5 từng chữ. Hedge "nếu máy chủ không lưu thêm gì" và "giọng trung tính" giữ. Chỉ nên sửa nhãn trong bảng script từ `FACT [S5]` thành `FACT [S5] + suy luận từ S1 §4.1.4` (script đã ghi chú trong phần "Ghi chú", chỉ thiếu ở cột Nhãn). Phương án rút gọn nếu cần: "Theo OWASP, dùng JWT cho phiên thì cần cách vô hiệu hoá phiên."

### m2 (minor): nhịp 3 "như mật khẩu"
OWASP chỉ nói "privacy-sensitive information". "Mật khẩu" là ví dụ của kênh, không nguy hiểm về sự thật (mật khẩu chắc chắn là dữ liệu nhạy cảm). Giữ cũng được; nếu cắt cho vừa thời lượng thì cắt cụm này đầu tiên mà không mất gì. Hình: không hiển thị giá trị, chỉ nhãn `password`: đạt.

### Nhịp 7: claim tuỳ chọn
Xác nhận từng chữ: cả `iss`, `aud`, `exp` đều "OPTIONAL" trong RFC 7519; câu "should define which ... required or optional" khớp. Không nói "JWT luôn có exp". Khung "ứng dụng yêu cầu" bảo vệ khỏi hiểu nhầm. Đạt (trừ "phải" → "nên", m4).

### Nhịp 2: JWT đã ký vs JWE
Phần lớn đạt (nhịp 2 và hình đều giới hạn "JWT đã ký", nhắc JWE là ngoài phạm vi). Còn lỗ hổng nhỏ ở câu đầu: "JWT gồm ba phần" chưa giới hạn "đã ký" (JWE compact có 5 phần). Xem m1.

### Nhịp 5: code minh hoạ verify
Code đúng và chạy được. Chọn bắt buộc `exp` và bỏ `iss`/`aud` là lựa chọn của demo; VO không tuyên bố đó là yêu cầu chuẩn, nhãn "bản minh hoạ · khoá giả" có. Rủi ro hiểu nhầm có thật nhưng nhỏ (m3).

### Vector / khoá demo
Khoá demo `fake-lab-key-`×3 (39 byte, ≥ 32 byte theo S4 §3.2) không lên hình. Vector jwt.io (khoá mẫu hạng C) chỉ dùng để assert trong demo.py và chỉ được dùng để tính lại chữ ký có trong OWASP (đã xác nhận chuỗi `KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30` xuất hiện trên trang OWASP); không có trên hình, không là nguồn A. Đạt. Lưu ý nhỏ: dòng S8 trong `sources.md` nói "(khớp S5)"; chấp nhận vì S5 thực có chuỗi này.

## Các minor

- **m1 (nhịp 2):** "JWT gồm ba phần cách nhau bằng dấu chấm" → "JWT đã ký gồm ba phần cách nhau bằng dấu chấm" (hoặc đảo thứ tự: nói "đã ký" trước). Không tăng độ dài đáng kể.
- **m2 (nhịp 3):** tách "ví dụ: mật khẩu" khỏi dòng "Nguồn: OWASP" trên hình (xem bảng #9).
- **m3 (nhịp 5/7):** thêm trên hình nhịp 5 dòng ngắn "demo: chỉ kiểm chữ ký và exp" (hoặc "iss/aud: xem nhịp 7"), tránh hiểu code là đủ. Không cần đổi VO.
- **m4 (nhịp 6, 7):** "phải" mạnh hơn chuẩn. Nhịp 7: "nên ứng dụng nên tự định rõ cái nào bắt buộc" (RFC "should"); nhịp 6: "Máy chủ cần tự quy định thuật toán được phép" hoặc "Nên để máy chủ tự quy định ..." (RFC 8725 §3.1 MUST chỉ lên thư viện, §3.2 SHOULD lên ứng dụng). Hình "Server tự quy định" giữ được.
- **m5 (nhịp 8):** nhãn cột "Nhãn" nên ghi "suy luận từ S1 §4.1.4".
- **m6 (quy trình):** cột "Thời điểm" của script kết thúc ở 93 s, trong khi mục tiêu VO ≤ 82 s (tổng ≤ 88 s). Đây là ước lượng; phải đo bằng TTS. Nếu vượt, cụm cắt ưu tiên (1)-(4) trong script (cắt "như mật khẩu" trước), không cắt các hedge "Theo OWASP", "ứng dụng yêu cầu", "nếu máy chủ không lưu thêm gì", "Với JWT đã ký". Mọi cắt phải ghi lại ở đây.

## Code
- Môi trường: Python 3.9.6, macOS, `python3 demo.py` ngày 2026-12-07. Exit 0, "ALL ASSERTS PASSED"; output **giống hệt** `output.txt` (diff trống). `snippet.py` chạy, exit 0.
- Output khớp lời nói: token 3 phần; payload đọc không khoá; `verify` True / sửa payload False / đổi 1 ký tự False / hết hạn False / khoá khác False.
- Độ dài dòng: max `snippet.py` = 27 ký tự (đạt). Khối `verify` trong script (9 dòng hiển thị) mọi dòng ≤ 27 ký tự (dòng dài nhất `  ok = hmac.compare_digest(` = 27).
- Phạm vi an toàn: chỉ tạo token hợp lệ bằng khoá giả để minh hoạ verify; không `alg=none`, không giả token vượt xác thực: đạt.

## Hook & tiêu đề
- Hook #1 ("Trông như chuỗi ngẫu nhiên, nhưng phần giữa chỉ cần đổi dạng là đọc ra, không cần khoá") được chứng minh bởi demo [2], S2 §7.1, S5. Không dùng "an toàn/không an toàn" tuyệt đối; tiêu đề "JWT có thực sự an toàn?" được nội dung trả lời (chữ ký bảo vệ toàn vẹn, không che nội dung; kèm điều kiện kiểm tra). Không clickbait.

## Bảo mật, PII, ẩn danh
- [x] Không số liệu/CVE/vụ việc/tên công ty/tên thư viện trong VO và hình (CVE-2015-9235 ở S7 không dùng).
- [x] Không EXPERIENCE; ẩn danh không áp dụng.
- [x] Có phần phòng thủ (verify chữ ký, tự quy định thuật toán, kiểm exp/iss/aud, không để dữ liệu nhạy cảm, thu hồi).
- [x] Không exploit, không `alg=none`, không giả token; token/khoá giả, khoá không lên hình; `password` chỉ là nhãn, không hiện giá trị.

## Việc để lại (không phải lỗi)
- Đo TTS; kiểm ASR-en phát âm "J W T" / "jot", "OWASP", "token", "Python".
- Chữ mới do storyboard thêm ("Ví dụ giả định", "Kết quả thật từ demo", dòng thời gian phát/đăng xuất/hạn, "Server tự quy định…") phải qua delta fact-check; "phiên" ở nhịp 8 phải giữ nghĩa "phiên đăng nhập dùng JWT".
- `assets/LICENSES.md` còn dòng mẫu trống: điền khi chọn asset.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 6 (m1–m6)
- Gate: **passed** (script v1). Nên áp dụng m1, m4 (sửa VO ngắn) và m2, m3 (hình) trước storyboard; sửa VO cần delta check nhỏ.

---

## Delta chữ trên hình (vòng 2, 2026-12-07; script v1.1, phim đã dựng)

Phạm vi: `video/strings.vi.json`, `video/onscreen.json`, `exports/subtitles_vi.srt`, bảng chữ trên hình của storyboard (cột Δ), 15+ khung trích từ `exports/sec07-jwt-co-thuc-su-an-toan.vi.mp4` (0-3 s, nhịp 2/3/4/5/6/7/8/9, outro). Kết quả: **passed** (0 blocker, 0 major, 2 minor mới).

### Kiểm lại m1-m6 và cụm đã cắt
- m1: SRT cue 4 "JWT đã ký gồm 3 phần" - đạt. m2: "Ví dụ của kênh: mật khẩu" là dòng riêng, mờ, tách khỏi "Nguồn: OWASP JWT Cheat Sheet" (khung 23,5 s xác nhận). m3: "demo: chỉ kiểm chữ ký và exp" có trên hình nhịp 5 (khung 36 s). m4: SRT cue 17-18 "Máy chủ nên tự quy định", cue 21-22 "ứng dụng nên tự định rõ" - đạt. m5/m6: quy trình, đã ghi ở script.
- Cụm "như mật khẩu" đã cắt khỏi VO: SRT không còn; không có hedge nào bị cắt. Ghi nhận: cắt hợp lệ, không mất khẳng định có nguồn.

### Verdict từng chữ MỚI (Δ)
| Chữ mới | Verdict | Mức | Ghi chú |
|---|---|---|---|
| Chrome SCANNING / REVIEW / VERIFY / STANDBY | OK: trạng thái máy, không khẳng định. Lưu ý "VERIFY" ở nhịp 4-8 và "REVIEW" không ngụ ý "đã an toàn"; STANDBY ở outro trung tính | - | |
| "Ví dụ giả định" lặp B2-B8 (và STANDBY còn hiện) | OK, đúng sự thật (token/khoá giả) | - | |
| "phần đầu / phần nội dung / chữ ký" (B2) | OK: lặp VO, khớp S2 §7.1 (header/payload/signature) | - | |
| "payload gốc" (B4) | OK: khớp output [3] verify True | - | |
| Mục `HS256` + nhãn "ví dụ" trong "danh sách của server" (B6) | OK, giữ. Có nhãn "ví dụ", không nói nên chọn HS256, không so sánh thuật toán; HS256 là thuật toán thật của demo (output [2]) | - | Storyboarder cảnh báo có thể bỏ: không cần bỏ |
| "header của token" + `"alg": "HS256"` (B6) | OK: đúng header giải ra ở output [2] ({'alg': 'HS256','typ': 'JWT'}); khớp lời "token tự chọn alg". Không nhắc `none` | - | |
| "hết hạn" (nhãn mốc B8 và thẻ exp) | OK, khớp S1 §4.1.4 | - | |
| Ô "danh sách thu hồi" + thanh đứt nét sau "đăng xuất" (B8) | Đúng ý VO/OWASP (deny list dùng để vô hiệu hoá phiên, khung 60 s). Không ngụ ý hơn VO. Thanh đứt nét không có chú giải | minor (d2) | Đề xuất: không bắt buộc; nếu muốn rõ thì thêm 2-3 chữ "bị từ chối" hoặc để người xem hiểu qua VO |
| "3 phần" / "1 ký tự" (phụ đề) | OK, đúng quy ước chữ số | - | |
| "Theo RFC 7519: đều là tuỳ chọn (OPTIONAL)" | OK, đã verified vòng 1 (§4.1.1/4.1.3/4.1.4 "OPTIONAL") | - | Hình dùng "đều" cho exp/iss/aud: đúng, chỉ ba claim này |
| "demo: chỉ kiểm chữ ký và exp" | OK: `verify` chỉ so chữ ký và `c["exp"] > now`; không kiểm iss/aud | - | |
| "Ví dụ của kênh: mật khẩu" | OK về sự thật và đã tách nhãn. Nhưng trên khung 23,5 s dòng "Nguồn: OWASP JWT Cheat Sheet" nằm ngay dưới ô "✗ password", còn "Ví dụ của kênh" nằm thấp hơn và mờ: mắt vẫn có thể đọc "password" như ví dụ của OWASP | minor (d1) | Đề xuất: đặt "Ví dụ của kênh: mật khẩu" sát ô `password`, hoặc dời dòng Nguồn lên ngay dưới câu "Theo OWASP: ..." trước ô password |

### Đối chiếu code / demo
- `python3 -I research/code/onscreen_sec07.py`: exit 0, "OK: rows [21,20,22,22,21,22,21] | json [13,16,19] | mod [0,5] | code [21..27]". Token ngắt dòng max 22 ký tự (<= 27); `''.join(rows) == token` (assert), khớp dòng [1] của output.txt; trên khung 1 s và 26 s các dòng token khớp ký tự.
- `python3 -I demo.py`: exit 0, "ALL ASSERTS PASSED", diff với output.txt trống. Sửa 1 ký tự payload: chỉ số 5 W->A (`eyJzdWIi` thành `eyJzdAIi`, hiện trong khung 31,2 s), `verify = False`; True cho token gốc: khớp stamp trên hình.
- Khoá demo `fake-lab-key-`: grep trong strings.vi.json, onscreen.json, timeline.json, srt = 0 lần; không thấy trên các khung. Ô `password` không có giá trị.

### SRT so VO v1.1
29 cụm, khớp VO v1.1 (gồm m1, m4 "nên", không "như mật khẩu"); số bằng chữ số (3 phần, 1 ký tự); JWT/OWASP giữ chữ Latin; nội dung hedge ("Theo OWASP", "Theo chuẩn, chúng là tuỳ chọn", "nếu máy chủ không lưu thêm gì" qua cue 23-24, "Theo mình") đều còn. Cue 24 tách "Nếu máy chủ không lưu" / "thêm gì" qua hai cụm: chấp nhận được.

### An toàn
Chỉ giáo dục/phòng thủ; không `alg=none`, không giả token vượt xác thực; token/khoá giả có nhãn; không PII, không tên công ty/thư viện/CVE.

### Hiểu nhầm "đã an toàn"
Không phát hiện: tem "verify: True" ở B4 chỉ cho token gốc của demo và có "Kết quả thật từ demo"/"Ví dụ giả định"; B5-B8 nói rõ "chỉ kiểm chữ ký và exp", "ứng dụng yêu cầu thì kiểm", "Server tự quy định".

### Việc không thuộc fact-check (cho QA)
Thời gian đọc nhãn dài (BUILD-NOTES), tem False 1,4 s, phụ đề bắt đầu sớm <= 0,8 s, ASR "OWASP"/"JWT".

**Gate sau delta: passed** (blocker 0, major 0, minor tích luỹ: m1-m6 đã xử lý + d1, d2 mới, không chặn).

### Delta bổ sung sau QA (2026-12-07): `dash_note` "bị từ chối", B3b, phụ đề
- **`bị từ chối` (B8b, trên đoạn nét đứt sau "đăng xuất", cùng ô "danh sách thu hồi")**: đạt. Khung 58,5 s và 60 s: nhãn nằm trên đoạn đứt giữa "đăng xuất" và "hết hạn", ngay trên ô "danh sách thu hồi". Khớp VO nhịp 8 ("Thêm danh sách thu hồi cũng được") và OWASP ("a deny list of revoked sessions/tokens", dùng để vô hiệu hoá phiên). Không ngụ ý hơn VO: hình chỉ nói token bị từ chối khi có danh sách thu hồi, còn đoạn liền trước đó vẫn là "vẫn dùng được nếu server không lưu thêm gì"; "Thêm danh sách thu hồi = server phải nhớ thêm" và "Nguồn: OWASP" giữ nguyên. Xử lý minor d2: **đã đóng**.
- **B3b**: khung 23,5 s: "Theo OWASP: đừng đưa thông tin nhạy cảm vào payload" -> "Nguồn: OWASP JWT Cheat Sheet" (chữ nhỏ) -> ô "✗ password" -> "Ví dụ của kênh: mật khẩu" ngay dưới ô password, thành khối riêng, không còn nằm cạnh dòng nguồn. Không còn bị đọc như ví dụ của OWASP. Minor d1: **đã đóng**. Ô password không có giá trị.
- **SRT** (`exports/subtitles_vi.srt`, 29 cụm): khớp VO v1.1 (m1 "JWT đã ký gồm 3 phần", m4 "nên"; không có "như mật khẩu"; hedge còn đủ; số bằng chữ số; JWT/OWASP chữ Latin). Không có khoá demo trong srt/strings.
- Kết luận delta bổ sung: 0 blocker, 0 major, 0 minor còn mở. Gate: **passed**.
