# Fact-check — 2026-094-sec08-https-co-bao-ve-moi-thu

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-12-07
- **Kết quả vòng 1:** **failed** (0 blocker, 1 major, 5 minor). Nội dung kỹ thuật đúng; lỗi major là vi phạm ràng buộc ≤ 27 ký tự/dòng code mà script tự khẳng định đã đạt.

Phương pháp: tự tải lại bản gốc ngày 2026-12-07 và so từng chữ bằng grep: RFC 9846, RFC 9110 (§4.2.2, §4.3.3, §4.3.4), RFC 9112 §9.7, RFC 5280 §3.1, trang info rfc-editor RFC 8446, Let's Encrypt "Phishing and Malware" (2015), OWASP TLS Cheat Sheet, MDN TLS, MDN Glossary HTTPS, MDN XSS, MDN CSRF, Python `ssl` docs. S6, S7, S14, S15 đã mở lại trên HTML gốc (không qua tóm tắt). Chạy lại `demo.py` và `onscreen_sec08.py` (`python3 -I`).

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Kết nối này được bảo vệ bằng TLS" + hình "TLSv1.2 · kết nối OK" | VO 1 + on-screen 1 | FACT (demo) | S18, S9 | verified: output `version = TLSv1.2`; VO chỉ nói "TLS", không nói 1.3 | — | |
| 2 | "ứng dụng vẫn in nguyên đoạn HTML người dùng gửi lên. Ví dụ minh hoạ, chạy trên máy mình" + `<p>Hello <b>hi</b></p>` | VO 1 + on-screen 1 | FACT (demo) | S18 | verified: `response body = <p>Hello <b>hi</b></p>`; có hedge "ví dụ minh hoạ" | — | |
| 3 | "HTTPS là HTTP gửi qua kết nối được TLS bảo vệ" | VO 2 | FACT | S5 | verified: RFC 9112 §9.7 "Conceptually, HTTP/TLS is simply sending HTTP messages over a connection secured via TLS" | — | |
| 4 | "Theo RFC 9846, TLS được thiết kế để ngăn nghe lén, sửa đổi và giả mạo thông điệp" | VO 2 | FACT | S1 | verified: Abstract "designed to prevent eavesdropping, tampering, and message forgery"; hedge "thiết kế để ngăn" giữ được | — | |
| 5 | "RFC 9846 (thay RFC 8446)" | on-screen 2 | FACT | S1, S2 | verified: header RFC 9846 "Obsoletes: ... 8446", July 2026; rfc-editor info RFC 8446 ghi "Obsoleted by (1) RFC 9846" | — | |
| 6 | "HTTPS = HTTP + TLS" · "Nguồn: RFC 9112 §9.7" | on-screen 2 | FACT | S5 | verified (dạng rút gọn của #3, không nói "mã hoá" tuyệt đối) | — | |
| 7 | "Trên web, máy chủ chứng minh danh tính bằng chứng chỉ mà trình duyệt tin" | VO 3 | FACT | S4 | verified: RFC 9110 §4.3.3 "ability of a server to use the private key corresponding to a certificate that the client considers to be trustworthy" | — | |
| 8 | "Sai tên miền thì bị báo lỗi chứng chỉ" | VO 3 | FACT (đơn giản hoá) | S4, S18 | partially: §4.3.4 "user agent MUST either obtain confirmation from the user before proceeding ... or terminate the connection with a bad certificate error". Demo (client tự động) cho đúng lỗi; trình duyệt có thể hỏi người dùng | minor (m1) | Đổi VO thành "thì thường bị báo lỗi chứng chỉ" hoặc "thì bị cảnh báo lỗi chứng chỉ". Không gây hiểu sai nặng |
| 9 | `Hostname mismatch, certificate is not valid for 'example.invalid'.` | on-screen 3 | FACT (output) | S18 | verified: khớp từng chữ với dòng 2 của `output.txt`; `example.invalid` là tên dành riêng, không phải host thật | — | |
| 10 | "chứng chỉ ràng buộc khoá công khai với tên" · RFC 5280 | on-screen 3 | FACT | S11 | verified: §3.1 "public key certificates, which are data structures that bind public key values to subjects" | — | |
| 11 | "chứng chỉ xác thực tên miền chỉ xác nhận khoá công khai thuộc về một tên miền" | VO 4 | FACT | S10, S11 | verified: LE "a DV certificate asserts that a public key belongs to a domain" | — | |
| 12 | "Let's Encrypt viết rằng nó không nói gì về nội dung trang hay người điều hành" | VO 4 | FACT (trích) | S10 | verified: "it says nothing else about a site's content or who runs it". "nó" = chứng chỉ DV, đúng. Bài 2015 chỉ dùng cho định nghĩa DV (script đã ghi); nguồn là phát biểu của chính CA nên đủ cho khẳng định phạm vi DV | — | Giữ "(2015)" trên hình |
| 13 | "Dữ liệu chỉ được bảo vệ trên đường đi" | VO 5 | FACT | S8, S1 | verified: OWASP "protection of data while it is in transit, it does not provide any protection for data once it has reached the requesting system" | — | |
| 14 | "Tới hai đầu của kết nối, nó ở dạng rõ: máy chủ nhận đúng chuỗi người dùng gửi" + `# GET /?name=<b>hi</b>` | VO 5 + on-screen 5 | FACT | S1 §1, S18 | verified: RFC 9846 "only visible to the endpoints"; `server saw = GET /?name=<b>hi</b> HTTP/1.1` | — | |
| 15 | "Vì thế lỗi nằm ở ứng dụng vẫn còn. Từ định nghĩa và ví dụ vừa chạy, có thể suy ra: XSS, thiếu kiểm quyền nằm ngoài phạm vi HTTPS" | VO 6 | ASSUMPTION (suy luận, đã gắn nhãn) | S3, S8, S13–S16, S18 | verified là suy luận hợp lý: RFC 9110 §4.2.2 "secured" chỉ gồm xác thực server + bảo mật + toàn vẹn; OWASP: client không được xác thực nếu thiếu client cert (liên quan thiếu kiểm quyền). Không nguồn nào nói thẳng câu này, script đã nói rõ "suy ra" | — | Giữ nguyên hedge |
| 16 | Hình: "Lỗi ứng dụng: XSS · SQL injection · CSRF · thiếu kiểm quyền" + "Suy ra từ định nghĩa + demo, không phải câu trong RFC" | on-screen 6 | ASSUMPTION | S13–S16 | partially: hình liệt kê 4 lỗi, VO chỉ nói 2. SQL injection, CSRF cùng loại suy luận, không có câu nguồn "CSRF/SQLi vẫn xảy ra qua HTTPS"; demo chỉ minh hoạ phản chiếu HTML. Nhãn "Suy ra" trên hình đã bao phủ cả 4 nên không sai | minor (m2) | Giữ nhãn "Suy ra" cùng khung với cả 4 thẻ; hoặc rút hình còn XSS + thiếu kiểm quyền cho khớp VO. Không đổi thành "demo chứng minh" |
| 17 | "Cách sửa nằm trong ứng dụng: chuyển ký tự đặc biệt thành văn bản thường trước khi in ra trang" + `html.escape(name)` | VO 7 + on-screen 7 | FACT (đơn giản hoá) | S18 | partially: đúng cho ngữ cảnh thân HTML; escape cần đúng ngữ cảnh (tập SEC-02 nói rõ HTML/thuộc tính/JS/URL khác nhau). VO "như trong tập về XSS" bù một phần | minor (m3) | Thêm "trong thân trang HTML" hoặc "đúng ngữ cảnh" (hoặc giữ nguyên nếu nhịp cắt, vì có nhắc tập XSS) |
| 18 | `<p>Hello &lt;b&gt;hi&lt;/b&gt;</p>` | on-screen 7 | FACT (output) | S18 | verified về nội dung (`fixed (html.escape)`). **Dài 34 ký tự > 27** | **major (M1)** | Xem M1 |
| 19 | "HTTPS bảo vệ đường truyền. Nó không sửa lỗi ứng dụng" | VO 8 | FACT | S3, S8 | verified | — | |
| 20 | "không tự cho biết trang web đáng tin" + hình "Không tự cho biết trang đáng tin" | VO 8 + on-screen 8 | FACT | S3, S10 | partially: S10 chỉ nói cho chứng chỉ DV ("do not include any information about a website's reputation, real-world identity, or safety"). Khẳng định chung cho HTTPS dựa vào S3 (định nghĩa "secured" không gồm độ lương thiện của nội dung/chủ site); S3 đủ cho ý "tự nó không cho biết". Hedge "tự" cần giữ. OV/EV không được nguồn nào trong bộ này nói tới | minor (m4) | Giữ "không tự cho biết"; ở hình có thể ghi "(chứng chỉ xác thực tên miền)" hoặc nguồn "RFC 9110 §4.2.2; Let's Encrypt" để người xem biết căn cứ. Không bỏ hedge, không thêm "mọi chứng chỉ" |
| 21 | "Theo mình, thấy ổ khoá thì chỉ nên hiểu là kết nối được bảo vệ" + "Theo mình: ổ khoá = kết nối được bảo vệ" | VO 8 + on-screen 8 | OPINION | — | verified: được đánh dấu OPINION ở cả VO ("Theo mình") và hình; không mô tả UI/phiên bản trình duyệt | — | |
| 22 | Hình code `tls.version()` / `# 'TLSv1.2'` | on-screen (code) | FACT (code) | S18, S9 | verified: tên biến `tls` khớp `demo.py` (`tls = connect(good, "localhost")`, `tls.version()`); output `TLSv1.2` khớp | — | |
| 23 | Hình code `c = tls.getpeercert()` / `c["subject"]` / `# commonName: localhost` | on-screen (code) | FACT (code) | S18, S9 | partially: `demo.py` đặt tên `peer`, không phải `c`; `peer["subject"]` thật là `((('commonName', 'localhost'),),)`, dòng `commonName: localhost` là rút gọn. Cả hai là rút gọn có chủ ý, không sai ngữ nghĩa | minor (m5) | Ghi "rút gọn" trên hình như script đã nêu, hoặc đổi `c` thành `peer`/sửa `demo.py` cho khớp. Bảng nhịp chưa gán khối code này vào nhịp nào, storyboard phải xếp (phụ thuộc nhịp 1 nhưng on-screen nhịp 1 không có) |
| 24 | `html.escape(name)` (tên biến `name`) | on-screen 7 | FACT (code) | S18 | partially: `demo.py` dùng `html.escape(payload)`; `name` chỉ là tên minh hoạ. Không sai | minor (gộp m5) | Cho khớp hoặc ghi chú |

## Lỗi cần sửa

**M1 (major) Dòng code vượt 27 ký tự.** Script khẳng định "Mọi dòng ≤ 27 ký tự". Thực tế nhịp 7 có `<p>Hello &lt;b&gt;hi&lt;/b&gt;</p>` dài 34 ký tự (đo bằng Python). `onscreen_sec08.py` không có dòng này nên assert không bắt được. Các dòng khác: lớn nhất 24 (`certificate is not valid`), nhịp 1 `<p>Hello <b>hi</b></p>` 22, nhịp 5 tối đa 23. Đề xuất: tách thành 2 dòng, ví dụ `<p>Hello &lt;b&gt;` / `hi&lt;/b&gt;</p>`, hoặc rút gọn `# &lt;b&gt;hi&lt;/b&gt;` (21 ký tự, như khối code cuối script), rồi thêm dòng đó vào `LINES` trong `onscreen_sec08.py` và assert cùng `output.txt` (`fixed (html.escape)`). Sau đó script sửa lại câu "Mọi dòng ≤ 27 ký tự" cho đúng.

## Code
- Files: `research/code/demo.py`, `research/code/onscreen_sec08.py` · Môi trường: Python 3.9.6, LibreSSL 2.8.3, `HAS_TLSv1_3 = False`, macOS, chạy lại 2026-12-07.
- Kết quả: `demo.py` exit 0, "ALL ASSERTS PASSED", output giống `output.txt` (self signed certificate / Hostname mismatch ... 'example.invalid' / TLSv1.2 / `<p>Hello <b>hi</b></p>` / `GET /?name=<b>hi</b> HTTP/1.1` / `&lt;b&gt;hi&lt;/b&gt;`). `onscreen_sec08.py`: "max line length = 23 - OK".
- Khớp lời nói: có. VO không nói "TLS 1.3" như kết quả demo; hình chỉ "TLSv1.2" đúng output. Lưu ý: `TLSv1.2` do LibreSSL, đã ghi trong README; không thể trình bày như "HTTPS luôn dùng TLS 1.2".
- Giới hạn: `onscreen_sec08.py` chưa phủ các dòng nhịp 1, 3, 7 (xem M1).

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook #1 (TLS bảo vệ nhưng ứng dụng vẫn in nguyên HTML) được demo chạy thật và S3 chứng minh; ghi "Ví dụ minh hoạ" rõ. Tiêu đề "HTTPS có bảo vệ mọi thứ?" được trả lời không. Không clickbait, không vụ việc, không số liệu thống kê, không CVE.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII; không tên công ty ngoài việc trích Let's Encrypt (nguồn công khai), không CVE.
- [x] Không có EXPERIENCE, ẩn danh không áp dụng. Câu "Theo mình" là OPINION đã gắn nhãn.
- [x] Bảo mật: chỉ giáo dục & phòng thủ; có phần khắc phục (html.escape); payload vô hại `<b>hi</b>`; demo local 127.0.0.1, `example.invalid`, không MITM, không `CERT_NONE`/`verify=False` trên hình; không exploit chạy được.

## Ghi chú khác (không phải lỗi)
- Phát âm (RFC 9846, Let's Encrypt, XSS, HTTPS...) và độ dài VO ≈ 235 từ chưa đo, thuộc bước TTS/QA, không thuộc fact-check.
- Phụ thuộc thứ tự phát hành: nhịp 7 "như trong tập về XSS" cần SEC-02 (088) ra trước.
- Cụm cắt ưu tiên nếu VO dài (đã nêu trong script) đều chấp nhận được; không cắt các hedge: "được thiết kế để ngăn", "có thể suy ra", "chứng chỉ xác thực tên miền", "ví dụ minh hoạ", "Theo mình", "không tự cho biết".

## Tổng kết
- Blocker: 0 · Major: 1 (M1) · Minor: 5 (m1 báo lỗi vs hỏi người dùng; m2 hình liệt kê 4 lỗi, VO nói 2; m3 escape theo ngữ cảnh; m4 phạm vi DV của S10; m5 tên biến `c`/`name`/rút gọn subject và khối code chưa gán nhịp).
- **Gate: failed.** Sau khi scriptwriter sửa M1 (và nên xử lý minor), cần delta-check ngắn rồi chuyển passed.

## Delta v1.1 (2026-12-07)
- **Kết quả: passed** (0 blocker, 0 major, 0 minor còn lại; 1 nit tài liệu).
- Chạy lại (`python3 -I`): `onscreen_sec08.py` exit 0, "max line length = 24 - OK", mọi assert pass; `demo.py` exit 0, "ALL ASSERTS PASSED", output (trừ dòng phiên bản) giống `output.txt`. Đo tay mọi dòng code lên hình: dài nhất 24 (`certificate is not valid`, `peer = tls.getpeercert()`), tất cả ≤ 27.
- **M1 đã sửa:** `# &lt;b&gt;hi&lt;/b&gt;` đo được 23 ký tự, ≤ 27; đã nằm trong `LINES` và assert khớp `output.txt` ("fixed (html.escape)"). Nit: changelog ghi "21 ký tự", thực tế 23 (không ảnh hưởng ràng buộc; nên sửa số cho đúng).
- **m1 đã sửa:** VO nhịp 3 "thì thường bị báo lỗi chứng chỉ", khớp RFC 9110 §4.3.4 (MUST hỏi người dùng hoặc báo bad certificate error).
- **m2 đã sửa:** hình nhịp 6 còn 2 thẻ (XSS, thiếu kiểm quyền), khớp VO; nhãn "Suy ra từ định nghĩa + demo, không phải câu trong RFC" còn; nguồn rút còn S3, S13, S16, S18; gắn ASSUMPTION.
- **m3 đã sửa:** VO nhịp 7 "in ra thân trang HTML" + hình "đúng ngữ cảnh: trong thân trang HTML"; `html.escape` đúng cho ngữ cảnh thân HTML.
- **m4 đã sửa:** dòng nguồn nhịp 8 "RFC 9110 §4.2.2; Let's Encrypt (DV)"; hedge "tự" còn, không có "mọi chứng chỉ".
- **m5 đã sửa:** tên biến `tls`, `peer`, `payload` khớp `demo.py` (dòng 70, 72, 80); `commonName: localhost` ghi "rút gọn" (raw: `{'commonName': 'localhost'}`); khối A/B/C/D gán nhịp 1/3/5/7.
- Soát toàn script: không có khẳng định mới; hedge nguyên vẹn ("được thiết kế để ngăn", "thường", "có thể suy ra", "chứng chỉ xác thực tên miền", "ví dụ minh hoạ", "Theo mình", "tự"); OPINION nhịp 8 vẫn gắn nhãn; luật 9 đạt (demo local, payload vô hại, không MITM/bypass, khối code B không có `CERT_NONE`); không PII/CVE. Số từ VO 238 và độ dài ≈ 78-86 s chưa đo, thuộc bước TTS.

## Delta chữ trên hình (phim dựng, circuit-board) — 2026-12-07
**Kết quả: passed** (0 blocker, 0 major; 1 minor về glyph "§", 1 nit tài liệu). Không sửa script/video.

Phương pháp: đối chiếu `strings.vi.json` + `timeline.json` + `subtitles_vi.srt` với script v1.1 và fact-check; chạy lại code; trích khung mp4 bằng ffmpeg (t = 0,2 / 2,5 / 4,0 / 12 / 20,7 / 22 / 26 / 30 / 36 / 44 / 51 / 56 / 60 / 62,9 / 65,5 s) và đọc chữ thật.

| Chuỗi trên hình | Verdict | Ghi chú |
|---|---|---|
| title "HTTPS có bảo vệ / mọi thứ?" | OK | khớp tiêu đề; được nội dung trả lời |
| "Ví dụ minh hoạ · máy local · Python 3" | OK | đúng, ví dụ giả định, có từ đầu (hook 0 s) |
| "TLSv1.2 · kết nối OK", code A `tls.version()` / `# 'TLSv1.2'` | OK | khớp output; không có "TLS 1.3" trong strings/timeline (grep) |
| `lbl_response` + `<p>Hello <b>hi</b></p>` | OK | khớp `output.txt` |
| h2 "HTTPS = HTTP + TLS", lbl "HTTP"/"TLS"/"Trình duyệt"/"Máy chủ" | OK | dạng rút gọn của RFC 9112 §9.7. Hai nhãn không nối trace: mơ hồ nhẹ về hình, không sai nội dung |
| threats "Chống nghe lén · sửa đổi · giả mạo" + hedge2 "thiết kế để ngăn, không phải đảm bảo tuyệt đối" | OK | hedge còn; trong khung cùng nhịp (xác nhận ở 12 s) |
| src2 "RFC 9112 §9.7; RFC 9846 (thay RFC 8446)" | OK (xem minor §) | số RFC đúng theo fact-check #5 |
| `lbl_cert` "chứng chỉ", cert_bind "chứng chỉ ràng buộc khoá công khai với tên" | OK | RFC 5280 §3.1 |
| code B (`peer = tls.getpeercert()` ...) + "rút gọn" | OK | khớp demo.py; `rutgon` có trong strings (hiện ở khung 19 s) |
| err_box `Hostname mismatch, / certificate is not valid / for 'example.invalid'.` | OK | khớp từng chữ `output.txt` (khung 22 s) |
| err_cap (bỏ khỏi hình) | OK | chỉ bớt chữ; câu "Sai tên miền thì thường bị báo lỗi chứng chỉ" còn đủ trong phụ đề (cue 11) và VO; hedge "thường" giữ |
| src3 "RFC 9110 §4.3.3–4.3.4; RFC 5280" | OK (minor §) | |
| h4 "Chứng chỉ xác thực tên miền (DV)", bind4, rows4 "tên miền ✓ / nội dung ? / người điều hành ?", not4, src4 "Let's Encrypt (2015)" | OK | giữ phạm vi DV; không nói OV/EV; "?" nghĩa là "không được xác nhận", kèm "Không nói về" nên không gây hiểu sai |
| lbl_pipe "đường truyền: được bảo vệ", end_str/`<b>hi</b>` hai đầu, code C, src5 "RFC 9846 §1; OWASP" | OK | khớp VO nhịp 5; "dạng rõ" chỉ ở hai đầu |
| h6 "Lỗi ứng dụng", card XSS, "thiếu kiểm quyền", out_scope "không thuộc phạm vi bảo vệ của HTTPS", tag_https "HTTPS" | OK | chỉ 2 thẻ, khớp VO; hình dùng nhãn chữ "✗" (hiển thị như "×") |
| infer_note "Suy ra từ định nghĩa + demo, không phải câu trong RFC" bao hai thẻ | OK | cùng khung (khung 44 s) với cả hai thẻ; ASSUMPTION được đánh dấu đúng |
| demo_toy "Demo: chỉ ứng dụng toy" | OK | |
| h7 "sửa ở ứng dụng, không phải ở TLS", in7 `<b>hi</b>`, code D, ctx7 "đúng ngữ cảnh: trong thân trang HTML" | OK | khớp VO và demo; dòng code 23 ký tự |
| s1/s2/s3 + src8 "RFC 9110 §4.2.2; Let's Encrypt (DV)" | OK (minor §) | hedge "tự" giữ; không "mọi chứng chỉ" |
| op8 "Theo mình: ổ khoá = kết nối được bảo vệ" | OK | OPINION có nhãn "Theo mình" |
| tts_label "Giọng đọc tạo bằng TTS (AI)" | OK | minh bạch AI |
| Chữ đã gỡ ("HÌNH n", mộc "BẢO VỆ ĐƯỜNG TRUYỀN") | OK | không có trong strings.vi.json, và không xuất hiện ở 16 khung đã xem |

**Ẩn dụ hình ảnh:** không ngụ ý quá mức.
- Ánh sáng chạy trong đoạn TLS (12 s, 36 s) chỉ là xung sáng, không hiện nội dung hay chữ "mã hoá" giữa đường; hai đầu mới hiện `<b>hi</b>` (khớp "dạng rõ ở hai đầu"). Không có đường bao "an toàn tuyệt đối".
- Pad đỏ/cam chỉ ở lỗi Hostname mismatch (khung 20,7 s), kèm chữ lỗi cụ thể; không có "đỏ = mọi lỗi chứng chỉ". Ở 22 s pad đã hết đỏ, chữ lỗi còn: đủ rõ đây là một ví dụ.
- Hai pad "nội dung ?" / "người điều hành ?" nét đứt kèm "Không nói về": không bị đọc thành "trang có nội dung xấu".
- Vùng keep-out (viền chấm) quanh XSS/thiếu kiểm quyền + "✗ không thuộc phạm vi bảo vệ của HTTPS" đi cùng nhãn "Suy ra từ định nghĩa + demo": đúng mức suy luận; hai linh kiện nằm ngoài vùng khớp ý.
- Ổ khoá chỉ xuất hiện trên thẻ "TLSv1.2 · kết nối OK" (đường truyền), không là biểu tượng "trang an toàn".

**Phụ đề (SRT 30 cụm):** khớp VO v1.1 từng cụm; chữ Latin HTTPS/TLS/HTML/XSS/Let's Encrypt đúng; "RFC 9846" viết số; "thường bị báo lỗi chứng chỉ" có; "Theo mình" có; outro cố định có. Không có "TLS 1.3". Font có đủ dấu tiếng Việt: không thấy `?` thiếu ký tự hay dấu dính ở các khung đã xem (ắ ữ ộ ợ ề ẹ ể ổ đều đọc được).

**Code:** `python3 -I research/code/onscreen_sec08.py` exit 0, "max line length = 24 - OK", mọi assert pass (dòng ≤ 27). `python3 -I research/code/demo.py` khớp `output.txt` (diff rỗng). Không có "TLS 1.3" trong `strings.vi.json`/`timeline.json`.

**Bảo mật:** chỉ giáo dục & phòng thủ; không MITM, không `CERT_NONE`/`verify=False`, không payload ngoài `<b>hi</b>`; `example.invalid` là tên dành riêng; không PII.

**Lỗi còn lại**
- **minor (L1):** ký hiệu "§" trong ba dòng nguồn (src2, src3, src5, src8) render gần như chữ "S" ở cỡ thật (khung 62,9 s đọc thành "S4.2.2", "S4.3.3–4.3.4", "S1", "S9.7"). Không sai số hiệu mục, nhưng người xem có thể đọc là "S4.2.2". Đề xuất: sửa glyph § trong `video/font.js` (rõ hai nét S chồng) hoặc đổi thành "mục 4.2.2" / "sec. 4.2.2". Không chặn gate.
- **nit (L2):** `research/code/onscreen_output.txt` ghi "max line length = 23", chạy lại cho 24 (đúng như script v1.1). Cập nhật file output cho khớp.
- Ghi chú: chữ "rút gọn" dưới code B đã xác nhận trên khung 19 s (m5 đạt).
