# Fact-check — 2026-089-sec03-csrf-bi-loi-dung-khi-dang-nhap

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-12-07
- **Kết quả:** passed (0 blocker, 0 major, 3 minor)

Đã mở lại trực tiếp S1 (OWASP Cheat Sheet) và S3 (MDN CSRF) ngày 2026-12-07 để đối chiếu; chạy lại `demo.py`. S4 (MDN Set-Cookie) và S2 (OWASP Community) tin theo `sources.md` cho các ý phụ (không ảnh hưởng verdict, vì mọi ý quan trọng đã có S1/S3 chống lưng). Mọi trích dẫn dưới đây là bản gốc tiếng Anh đã thấy trên trang.

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Ví dụ giả định: bạn đang đăng nhập bank.example." | N1 VO + hình | ASSUMPTION | — | verified (nhãn đúng, tên miền dành cho tài liệu) | — | |
| 2 | "Mở một trang khác, trình duyệt có thể bị lừa gửi request chuyển tiền tới ngân hàng." | N1 VO | FACT/ASSUMPTION | S3 ("tricks the user or the browser into making an HTTP request to the target site from a malicious site") | verified (có "có thể" + nhãn giả định) | — | |
| 3 | "Lỗi này tên là CSRF." | N1 VO | FACT | S1, S3 | verified | — | |
| 4 | "Trình duyệt tự gửi cookie của site đích kèm request, kể cả khi request do trang khác kích hoạt." | N2 VO | FACT | S3 ("the request may include the user's real cookie"; "includes the user's credentials"), S2 | verified | — | |
| 5 | "Nếu server chỉ dựa vào cookie, nó không phân biệt được request thật với request giả." | N2 VO | FACT | S1 ("cannot distinguish whether the incoming authenticated request was performed intentionally") | verified (có hedge "nếu") | — | |
| 6 | "Mình mô phỏng bằng Python, dữ liệu giả... request thật lẫn request giả: số dư từ 100 còn 40." | N3 VO + hình | FACT (S6) + ASSUMPTION (mô hình) | S6 | verified; chạy lại khớp | — | |
| 7 | "Cách phòng chính là CSRF token" | N4 VO | FACT | S3 ("The first primary defense is to use CSRF tokens"), S1 ("one of the most popular and recommended methods") | partially | minor | Xem lỗi m1 |
| 8 | "mỗi session một token bí mật, khó đoán. Server so token trong request với token đã lưu." | N4 VO | FACT | S1 (synchronizer token: per session, secret, unpredictable) | verified | — | |
| 9 | "Trang khác không có token, nên request giả bị từ chối, còn request thật vẫn qua." | N4 VO | FACT | S1, S6 | verified (trong mô hình; điều kiện: token không bị lộ, ví dụ không có XSS, đã nói ở N7) | — | |
| 10 | "Theo OWASP, lớp bổ sung: kiểm Origin, hoặc Referer nếu thiếu Origin. Không khớp site của mình thì từ chối." | N5 VO | FACT | S1 (Origin so với target origin; nếu không có thì Referer; "If neither header establishes a trusted source origin, reject the protected state-changing request") | verified. Gán đúng OWASP, không gán MDN (MDN S3 không nhắc Origin/Referer, đã xác nhận) | — | |
| 11 | "Thiếu header cũng phải từ chối, vì thiếu không chứng minh là cùng origin." | N5 VO | FACT | S1 ("Missing headers and `Origin: null` are not evidence of a same-origin request"; "Do not bypass CSRF validation merely to preserve compatibility with missing or `null` source origins") | verified, nhưng diễn đạt hơi rộng | minor | Xem lỗi m2 |
| 12 | "SameSite cũng chỉ là lớp bổ sung, không thay được token." | N6 VO | FACT | S1 ("does not replace a proper CSRF defense in most deployments"), S3 ("not a complete defense... addition to one of the other defenses") | verified (không nói "luôn luôn"; script không phóng đại) | — | |
| 13 | "Đừng giả định trình duyệt nào cũng tự bật; hãy đặt SameSite rõ ràng." | N6 VO | FACT | S1 ("Always set SameSite explicitly, and do not assume every user gets its protection") | verified; không ngầm khẳng định mặc định của trình duyệt cụ thể | — | |
| 14 | "Đừng dùng GET để đổi trạng thái: Lax vẫn gửi cookie khi điều hướng từ trang khác bằng GET." | N6 VO | FACT | S1 ("Do not use GET..."; "SameSite=Lax will not stop it"), S3, S4 | verified | — | |
| 15 | "Nếu app có XSS, các biện pháp chống CSRF có thể bị vượt qua. Đó là lỗi khác." | N7 VO | FACT | S1 ("XSS can defeat all CSRF mitigation techniques!") | verified (script viết nhẹ hơn nguồn, không sai) | — | |
| 16 | "Đừng coi cookie là bằng chứng duy nhất." | N8 VO | FACT | S1, S3 | verified | — | |
| 17 | "Theo mình, request nào đổi trạng thái cũng nên có CSRF token." | N8 VO + hình | OPINION | S1/S3 làm nền | verified (nhãn OPINION + "Theo mình" trên hình) | — | |
| 18 | Chữ hình: "Lớp bổ sung: kiểm Origin / Referer", "Nguồn: OWASP", "Thiếu header → từ chối" | N5 hình | FACT | S1 | verified | — | |
| 19 | Chữ hình: "Lax vẫn gửi cookie ở GET điều hướng", "XSS ≠ CSRF" | N6, N7 hình | FACT | S1, S4 | verified | — | |
| 20 | Chữ hình: "mô hình đơn giản: việc trình duyệt tự gửi cookie là giả định, không phải điều code chứng minh" | N3 hình | ASSUMPTION | — | verified (hedge trung thực) | — | |

## Code
- File: `research/code/demo.py` · Môi trường: Python 3.9.6 (macOS) · Kết quả chạy lại: output khớp 100% `output.txt` (diff rỗng), mọi assert qua: `cookie_only real 200 / forged 200 / balance 40`; `token real 200 / forged 403 / wrong 403 / balance 90`; `origin real 200 / forged 403 / no hdr 403 / balance 90`; `no cookie 401`. · Khớp lời nói: có (200/200/40; 200/403/403; 200/403/403 và số 100→40 đều đúng).
- Đối chiếu bản rút gọn trên hình với `demo.py`:
  - Cookie-only: khớp logic (bỏ phép gán số dư và hằng số; chấp nhận được vì đã ghi "rút gọn").
  - Token: bản hình `if not hmac.compare_digest(token, s["csrf"])` bỏ kiểm `not token` của `demo.py`. Nếu chạy đúng nguyên văn với `token=None` (request giả) sẽ ném `TypeError` thay vì trả 403. Xem lỗi m3.
  - Origin: `OK` thay cho `TRUSTED_ORIGIN`; `req.get("origin") != OK` đúng logic; request thiếu Origin cho `None != OK` -> 403, khớp "no hdr: 403".
  - Demo không có mạng, không HTML/form/URL tấn công; `bank.example`, `other.example` là tên miền dành cho tài liệu.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Tiêu đề "bị lợi dụng khi đang đăng nhập" khớp định nghĩa S1/S3.
- Điểm cân nhắc (2): hook nhịp 1 có cần hedge "nếu server chỉ dựa vào cookie" ngay trong nhịp 1 không? **Không bắt buộc.** Hook đã (a) mở bằng nhãn "Ví dụ giả định", (b) dùng "có thể bị lừa", (c) tiền đề của hook (trình duyệt có thể bị lừa gửi request tới site đích đang đăng nhập) chính là định nghĩa CSRF của S3, và S3 cũng dùng "may include". Điều kiện "server chỉ dựa vào cookie" liên quan đến việc request có THÀNH CÔNG hay không, mà hook không khẳng định request thành công, chỉ nói "gửi request". Hedge ở nhịp 2 (cách nhau ~8 s, trong cùng đoạn mở) và hiện thành chữ trên hình là đủ. Không phải lỗi. Gợi ý tuỳ chọn, không bắt buộc (minor m4 bên dưới): giữ nguyên.

## Điểm cân nhắc (1): "thiếu header cũng phải từ chối" có khớp S1 không
Khớp về ý. S1 nói "If neither header establishes a trusted source origin, reject..." và "Missing headers and Origin: null are not evidence of a same-origin request", "Do not bypass CSRF validation merely to preserve compatibility with missing or null source origins". Demo S6 cũng cho thiếu Origin -> 403. Tuy nhiên chữ "Thiếu header" mơ hồ: ngay câu trước script nói "Referer nếu thiếu Origin", tức thiếu Origin một mình thì vẫn còn Referer để kiểm. Từ chối chỉ đúng khi không còn header nào xác lập được nguồn. Đây là diễn đạt chưa chặt chứ không sai sự thật -> minor, không chặn.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII; không có EXPERIENCE (không cần checklist ẩn danh).
- [x] Checklist bảo mật: có phần phòng thủ rõ (token, Origin/Referer, SameSite, không dùng GET). Không có exploit/payload/form/URL tấn công/auto-submit; không bypass SameSite/token. Không CVE, không số liệu thật, không vụ việc thật. Demo là mô phỏng thuần Python, tên miền `.example`.
- [x] Nhãn FACT/OPINION/ASSUMPTION đúng; OPINION chỉ ở N8 và có "Theo mình". RFC 6265bis (draft) không dùng trong VO. Không nêu mặc định/phiên bản trình duyệt.
- Lưu ý nhỏ: S2 liệt kê "referrer validation" ở nhóm không hiệu quả, S1 thì khuyến nghị; script chọn S1, gọi "lớp bổ sung", gán "Theo OWASP" nên không mâu thuẫn trong lời nói.

## Lỗi và đề xuất sửa (scriptwriter tự quyết; fact-checker không sửa)

- **m1 (minor) — N4 "Cách phòng chính là CSRF token".** S3 nêu ba phòng thủ chính song song (CSRF token, Fetch metadata, tránh simple request), token đứng đầu và phổ biến nhất; chữ "phòng chính" không sai nhưng có thể bị hiểu là duy nhất. Đề xuất nguyên văn: "Cách phòng phổ biến nhất là CSRF token: mỗi session một token bí mật, khó đoán." (S1: "one of the most popular and recommended").
- **m2 (minor) — N5 "Thiếu header cũng phải từ chối, vì thiếu không chứng minh là cùng origin."** Đề xuất nguyên văn: "Không có header nào xác nhận được nguồn thì cũng từ chối, vì thiếu header không chứng minh là cùng origin." Nếu sửa VO thì sửa on-screen "Thiếu header → từ chối" thành "Không xác nhận được nguồn → từ chối" (hoặc giữ, vì chữ hình ngắn gọn; nhưng nên đồng bộ).
- **m3 (minor) — mục "Code trên màn hình", khối `# DUNG`.** Bản rút gọn sẽ `TypeError` với `token=None`. Đề xuất nguyên văn khối thay thế (4 dòng, ≤ 27 ký tự/dòng):
  ```text
  # DUNG: them CSRF token
  if not token or not hmac.compare_digest(
      token, s["csrf"]):
      return 403
  ```
  Nếu vượt chiều rộng thì giữ bản cũ nhưng giữ dòng ghi chú "rút gọn" trên hình và storyboard nên trích đúng dòng từ `demo.py`.
- **m4 (ghi nhận, không cần sửa) — Hook N1.** Giữ nguyên. Nếu muốn an toàn tuyệt đối, đổi "trình duyệt có thể bị lừa gửi request chuyển tiền tới ngân hàng" sang giữ nguyên rồi để nhịp 2 mang hedge; không cần thêm "nếu server chỉ dựa vào cookie" vì sẽ làm hook dài thêm ~1 s mà không tăng độ đúng.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 3 (m1, m2, m3; m4 chỉ là ghi nhận)
- Gate: **passed** (các minor nên sửa ở bước trước storyboard nhưng không chặn).

## Đã áp dụng (script v1.1, 2026-12-07)
- **m1: đã áp dụng.** N4 VO: "Cách phòng phổ biến nhất là CSRF token: mỗi session một token bí mật, khó đoán." (nguyên văn đề xuất).
- **m2: đã áp dụng.** N5 VO: "Không có header nào xác nhận được nguồn thì cũng từ chối, vì thiếu header không chứng minh là cùng origin." Chữ hình đồng bộ: "Không xác nhận được nguồn → từ chối" (thay "Thiếu header → từ chối").
- **m3: đã áp dụng.** Khối code `# DUNG` trong script đổi thành bản có `if not token or not hmac.compare_digest(` (nguyên văn đề xuất; storyboard nên kiểm độ rộng ≤ 27 ký tự/dòng hoặc giữ ghi chú "rút gọn").
- **m4:** ghi nhận, không đổi.
- Không thêm khẳng định mới. Chữ đã đổi trên hình (N5) và VO N4/N5 cần delta fact-check nhẹ khi storyboard dùng lại (không đổi nội dung nguồn).

## Delta chữ trên hình (storyboard.md, bảng "Chữ trên màn hình", 2026-12-07)

Kiểm lại: mở lại S1 (OWASP) cho Origin/Referer và SameSite; chạy đoạn tương đương cho S4 (xem dưới); đọc lại `demo.py` dòng 32-41. Không sửa storyboard/script.
**Kết quả delta: passed (0 blocker, 0 major, 2 minor mới: m5, m6).** `gates.fact_check` giữ `passed`.

| # | Chữ mới | Verdict | Mức độ | Ghi chú |
|---|---|---|---|---|
| D1 | Code S4 chia đôi `if not token:` / `if not hmac.compare_digest(` | verified, tương đương `demo.py` dòng 38 | — | Chạy thử (hàm gốc `if not token or not hmac.compare_digest(...)` so với bản chia đôi), 7 ca: `token=None`, thiếu khoá `token`, `""`, sai, đúng, cookie lạ, thiếu cookie -> cả hai trả 403/403/403/403/200/401/401, assert bằng nhau, không `TypeError`. Hai nhánh cùng trả 403 và `not token` chạy trước `compare_digest` (short-circuit của `or` giữ nguyên thứ tự). Dòng dài nhất 27 ký tự. Còn lại: chưa có `research/code/onscreen_csrf.py` (storyboard giao motion-producer); xem m5. |
| D2 | Thẻ S2 "Nếu server chỉ tin cookie → không phân biệt được" | verified | — | Khớp VO nhịp 2 và hedge của #5 (S1: "cannot distinguish..."). Có "Nếu" nên không khẳng định tuyệt đối. Giữ. |
| D3a | Nhãn "đã đăng nhập" (khối bank), "từ trang khác" (nhánh phải S2), "request thật", "request giả" | verified | — | Đều nằm trong khung "Ví dụ giả định" / theo VO; S3 mô tả đúng "request từ site khác mang credential thật". Hai request cùng mang cookie nên nhãn không ngầm nói request giả thiếu cookie. Huy hiệu cookie không chữ, tốt. |
| D3b | Thang S5: "Origin"; "Thiếu Origin → kiểm Referer"; "Không xác nhận được nguồn → từ chối" | verified | — | S1 gốc: "If the Origin header is present, verify that its value matches the target origin"; "If the Origin header is not present, verify that the hostname in the Referer header matches the target origin"; "If neither header establishes a trusted source origin, reject". Hàng 2 không nói "thiếu một header thì từ chối", đúng ý m2. Nguồn "Nguồn: OWASP", không gán MDN: đúng (S3 không nhắc Origin/Referer). |
| D4 | "Đừng giả định trình duyệt nào cũng tự bật" | verified | — | S1: "Always set SameSite explicitly, and do not assume every user gets its protection." Không nêu mặc định/phiên bản/trình duyệt cụ thể; "không phải trình duyệt nào cũng" không khẳng định trình duyệt nào có/không. |
| D5 | Thẻ ✗ "Dùng GET để đổi trạng thái" | verified | minor (m6, tuỳ chọn) | Khớp S1 "Do not use GET requests for state changing operations" và VO "Đừng dùng GET...". Ký hiệu ✗ + chữ đọc là "không nên". Rủi ro nhỏ: ghi chú B6 nói "chữ bị gạch" (strikethrough); gạch ngang cả câu có thể đọc thành "thẻ bị huỷ/không áp dụng" thay vì "đừng làm". Không sai sự thật. |
| D6 | Thẻ Lax "Lax: GET điều hướng vẫn gửi cookie" | verified | — | S1 và S4: Lax vẫn gửi cookie ở top-level navigation bằng safe method. Không nói "Lax luôn chặn POST", không nêu mặc định. |
| D7 | Thứ tự hàng kết quả S4: forged / wrong / real | verified | — | Nội dung từng dòng khớp `output.txt` (`token forged: 403`, `wrong: 403`, `real: 200`). Thứ tự theo lời nói (giả bị từ chối trước, thật vẫn qua) không đổi nghĩa. Số `90` không hiện, đúng. |
| D8 | Phần còn lại của bảng (S1, S3, S5 code, S7, S8, outro, nhãn TTS) | verified | — | "không" delta so với script v1.1 đã gate; không có chữ mới ngoài bảng. |

### Lỗi mới và đề xuất (storyboarder/scriptwriter tự quyết)
- **m5 (minor, quy trình) — S4 code chưa có file chạy được cho bản chia đôi.** `research/code/` chỉ có `demo.py`, `output.txt`, `README.md`; luật "code trên hình phải chạy được và lưu ở `research/code/`" chưa thoả cho bản chia đôi. Logic đã được kiểm tương đương ở lượt này, nên không chặn. Đề xuất: tạo `research/code/onscreen_csrf.py` như storyboard ghi (assert `token=None` -> 403) trước khi render; vì ghi chú "rút gọn" không hiện trên hình, README của `research/code/` nên nêu rõ S3/S4/S5 là bản rút gọn của `demo.py`.
- **m6 (minor, tuỳ chọn) — thẻ ✗ S6.** Đề xuất nguyên văn: giữ chữ `✗ Dùng GET để đổi trạng thái`, không gạch ngang chữ; chỉ dùng ký hiệu ✗ (cắt giấy) và viền để biểu thị "đừng làm". Nếu muốn giữ gạch, chấp nhận được vì VO đi kèm nói rõ "Đừng dùng GET...".
- Ghi nhận (không cần sửa): code S4 dùng `token`, `cookie` như tham số chưa khai báo (rút gọn, cùng mức đã chấp nhận ở lượt trước); terminal S5 `no hdr: 403` là request không có cả Origin lẫn Referer (demo không cài Referer), khớp hàng 3 chứ không mâu thuẫn hàng 2.
