# Fact-check — 2026-088-sec02-xss-vi-sao-text-co-the-nguy-hiem

- **Script đã kiểm:** script.vi.md (v1.0, 2026-12-07)
- **Người/agent kiểm:** fact-checker (độc lập; đã mở lại nguồn sống, chạy lại code)
- **Ngày:** 2026-12-07
- **Kết quả:** passed (0 blocker, 0 major, 4 minor)

## Khẳng định

| # | Khẳng định (nguyên văn) | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Một bình luận toàn chữ, nhưng ghép thẳng vào HTML thì bị hiểu là thẻ HTML." | VO 1 | FACT | S12, S1, S2 | verified (demo `html.parser` thấy thẻ `b`; S1/S2 "treated as code") | minor | "toàn chữ" hơi lỏng (chuỗi chứa `<b>`). Giữ được; nếu muốn chặt: "Một bình luận chỉ là chữ, nhưng ghép thẳng..." |
| 2 | "Đây là demo in ra terminal, và lỗi này có tên: XSS." | VO 1 | FACT | S12, S1 | verified | — | |
| 3 | "XSS xảy ra khi ứng dụng đưa dữ liệu không tin cậy vào trang, theo cách khiến browser coi nó là code." | VO 2 | FACT | S1 | verified (khớp nguyên văn S1) | — | |
| 4 | "Hàm render comment này ghép chuỗi bằng f-string... kết quả giữ nguyên thẻ b. Dữ liệu đã thành một phần của HTML." | VO 3 | FACT | S12, S1, S2 | verified (output `<p><b>hi</b></p>`; diễn đạt lại S2 "part of the website") | — | |
| 5 | "Với thẻ script, kết quả cũng giữ nguyên. ... chuỗi sách giáo khoa vô hại, mình chỉ in ra, không chạy." | VO 4 | FACT/ASSUMPTION | S12 | verified (output `<p><script>alert(1)</script></p>`); không hứa popup | — | |
| 6 | "Cách sửa: escape trước khi ghép, bằng html.escape. Các ký tự của thẻ được đổi thành mã thay thế, nên browser chỉ hiển thị chúng như văn bản." | VO 5 | FACT | S3, S2, S12 | verified (S2 "escaped, so they are treated as text"; S3: `<`,`>`,`&`,`"`,`'` được đổi) | — | |
| 7 | "Escape phải đúng ngữ cảnh. Thân HTML, thuộc tính, JavaScript hay URL cần cách encoding khác nhau." | VO 6 | FACT | S1, S4 | verified. Trọng tâm (1): "thuộc tính" CÓ nguồn: S1 có mục "Output Encoding for HTML Attribute Contexts"; S4 liệt kê "element attributes, URIs, JavaScript, CSS" và "HTML Entity Encoding is only appropriate for the HTML body". Không cần đổi sang CSS. | — | Giữ nguyên. (Câu S1 trích "HTML, JS, URLs, CSS" không có "attribute" nhưng mục riêng của S1 và S4 có.) |
| 8 | "Theo MITRE, output encoding đúng ngữ cảnh là giải pháp hiệu quả nhất." | VO 6 | FACT | S4 | verified ("proper output encoding, escaping, and quoting is the most effective solution for preventing XSS"; "Understand the context..."). Không dùng chữ "primary". | — | |
| 9 | "Một kiểu escape cho mọi chỗ" (dấu ✗) | on-screen 6 | FACT | S4, S1 | verified | — | |
| 10 | "Trong template Jinja2 có autoescape, nhưng cần bật." / "Jinja2: autoescape (cần bật)" | VO/on-screen 7 | FACT | S10, S9 | verified (S10: "not yet enabled by default"). Không nói Flask. | — | |
| 11 | "Trong JavaScript, nếu nội dung chỉ là text, dùng textContent thay vì innerHTML." | VO 7 | FACT | S6, S7, S1 | verified (S6 nguyên văn; S1 Safe Sinks) | — | |
| 12 | "OWASP nói input filtering là phòng thủ không đầy đủ." | VO 8 | FACT | S5 | verified ("input filtering is an incomplete defense for XSS", mục Tests của S5) | — | |
| 13 | "Đừng chỉ tìm chữ script rồi chặn." | VO 8 | FACT (diễn đạt lại) | S4, S5 | verified về ý (S4 "Do not rely exclusively on looking for malicious or malformed inputs"). Hình ghi "Nguồn: OWASP" nhưng ý lời khuyên này gốc ở S4 (MITRE), S5 (OWASP) chỉ nói "incomplete". | minor | Trên hình: "Nguồn: OWASP, MITRE" (hoặc bỏ "Nguồn:" ở nhịp 8). |
| 14 | "CSP chỉ là lớp dự phòng khi lớp đầu thất bại." | VO 9 | FACT | S1, S2 | verified (S2 "a backup defense: if the first defense fails..."; S1 "additional layer", "not primary") | — | |
| 15 | "Cookie HttpOnly chỉ hạn chế việc JavaScript đọc cookie, không ngăn XSS xảy ra." | VO 9 | FACT | S8 | verified. Trọng tâm (2): S8 "Set the HttpOnly attribute on all cookies that don't require access from JavaScript... to help prevent a cross-site scripting (XSS) attack from stealing session identifiers." Diễn đạt lại đúng: HttpOnly chặn JS đọc cookie; "không ngăn XSS xảy ra" là suy luận trực tiếp hợp lệ (S8 chỉ nói chống đánh cắp session id). Không mô tả cách trộm cookie. | — | Giữ nguyên VO. |
| 16 | "HttpOnly: hạn chế thiệt hại, không ngăn XSS" | on-screen 9 | FACT | S8 | partially: "hạn chế thiệt hại" rộng hơn S8; XSS vẫn làm được nhiều việc khác ngoài đọc cookie, nên có thể gợi ý HttpOnly giảm thiệt hại nói chung. | minor | Sửa chữ trên hình: "HttpOnly: JS không đọc được cookie · không ngăn XSS" |
| 17 | "Tóm lại: coi chuỗi từ người dùng là text, và escape đúng chỗ trước khi đưa vào trang." | VO 10 | FACT | S2, S4 | verified | — | |
| 18 | "Theo mình, hãy để template hoặc thư viện làm việc đó." | VO 10 | OPINION | S9, S2 (nền) | verified là OPINION, đã đánh dấu "Theo mình" trên VO và hình | — | |
| 19 | Code SAI/ĐÚNG + output 4 chuỗi trên hình | code | FACT | S12 | verified (xem mục Code) | — | |
| 20 | Ghi chú script: "Mọi dòng ≤ 27 ký tự" | mục "Code trên màn hình" | (metadata) | — | wrong về số liệu: `# DUNG: escape truoc khi ghep` = 29, `    return f"<p>{html.escape(c)}</p>"` = 37, `DUNG : <p>&lt;b&gt;hi&lt;/b&gt;</p>` = 35, `SAI : <p><script>alert(1)</script></p>` = 38 ký tự. Không ảnh hưởng nội dung kỹ thuật. | minor | Sửa ghi chú thành "storyboard phải ngắt dòng để vừa khung; dòng gốc dài tới 38 ký tự" hoặc rút `# DUNG: escape truoc` . Storyboarder xử lý chia dòng. |

## Code
- File: `research/code/demo.py` · Môi trường: Python 3.9.6 (macOS), chỉ stdlib · Kết quả chạy lại hôm nay: thoát sạch, "Tat ca assert OK", output trùng từng byte với `research/code/output.txt` (diff rỗng).
- Khớp lời nói: có. Bản SAI `<p><b>hi</b></p>` (parser thấy thẻ p, b); bản ĐÚNG `<p>&lt;b&gt;hi&lt;/b&gt;</p>` (parser chỉ thấy p, text `<b>hi</b>`); script tag tương tự; `html.escape('&<>"\'')` = `&amp;&lt;&gt;&quot;&#x27;`.
- Lưu ý: demo dùng `html.parser`, không phải trình duyệt; script không nói đã thử trên browser (trọng tâm 3: đạt). Mục [4] (thuộc tính không nháy) không hiển thị; nếu storyboard thêm thì cần delta fact-check.

## Hook & tiêu đề
- Được nội dung chứng minh: có. Hook #1 được demo (nhịp 1, 3) chứng minh bằng parser, không hứa popup/script chạy. Tiêu đề "vì sao một đoạn text có thể nguy hiểm?" được nhịp 2-4 trả lời.
- Rà soát trọng tâm (3): không câu VO/hình nào hứa script chạy/popup hay "đã thử trên trình duyệt"; nhịp 4 ghi rõ "chỉ in ra, không chạy"; nhịp 7 không nói innerHTML an toàn.

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII; không tên công ty/người/CVE/số liệu; không MySpace.
- [x] Không có EXPERIENCE (ẩn danh hoá không áp dụng).
- [x] Checklist bảo mật: có phần phòng thủ rõ (escape, textContent, autoescape, CSP lớp dự phòng). Luật 9 (trọng tâm 4): chỉ có `<script>alert(1)</script>` giả định sách giáo khoa, gắn nhãn "Ví dụ giả định · chỉ in ra, không chạy"; không payload đánh cắp cookie, không vector bypass filter, không hướng dẫn tấn công. Không có exploit nhắm phần mềm thật.

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 4 (#1, #13, #16, #20)
- Ghi chú ngoài fact: thời lượng chưa đo TTS (nhịp bảng kết thúc 85 s, ước lượng VO 82-90 s); scriptwriter đã ghi thứ tự cắt. Nếu cắt câu HttpOnly hoặc vế MITRE thì không cần fact-check lại (chỉ xoá).

## Đã áp dụng (v1.1, 2026-12-07)
- #1: VO nhịp 1 và phương án hook #1: "toàn chữ" → "chỉ là chữ".
- #13: on-screen nhịp 8: "Nguồn: OWASP" → "Nguồn: OWASP, MITRE".
- #16: on-screen nhịp 9: "HttpOnly: hạn chế thiệt hại, không ngăn XSS" → "HttpOnly: JS không đọc được cookie · không ngăn XSS".
- #20: bỏ ghi chú "≤ 27 ký tự/dòng"; thay bằng "dòng gốc dài tới 38 ký tự, storyboard ngắt dòng cho vừa khung".

## Thời lượng TTS (2026-12-07)
Render `--voice "Hải Đăng" --outro --verify 3`: lời đọc kết thúc ≈ 82,0 s (outro bắt đầu 82,58 s), tổng 85,4 s. Không cần cắt; không cụm nào bị xoá.

## Delta chữ trên hình (2026-12-07; storyboard.md, bảng "Chữ trên màn hình" 45 dòng)

Phạm vi: các dòng "Mới" (#2, 3, 6, 8, 11, 14, 15, 18, 21, 24, 29, 31, 32, 36, 37, 40), dấu `↪` ở #22, đổi JS→JavaScript ở #27. Đã mở lại S2 (MDN XSS) và S6 (MDN innerHTML) trực tiếp; chạy lại `research/code/demo.py` (Python 3.9.6): thoát sạch, "Tat ca assert OK", output trùng `output.txt`.
**Kết quả delta: passed (0 blocker, 0 major, 3 minor: D1, D2, D3).**

| # | Chữ trên hình | Verdict | Mức độ | Ghi chú / đề xuất |
|---|---|---|---|---|
| 2 | `Chỉ là chữ?` | verified (câu hỏi tu từ, VO nhịp 1 trả lời) | - | Không phải khẳng định số/tên. |
| 3 | `terminal` | verified | - | Khớp "in ra terminal"; demo thật chạy ở terminal. |
| 6 | `thẻ` (trỏ `<p>` `<b>` `</b>` `</p>`) · `chữ` (trỏ `hi`) | verified | - | Chỉ phân loại thành phần của chuỗi HTML; không chữ "browser"/"html.parser"/"đã thử"; không hàm ý chạy trình duyệt. `hi` là text, các `<...>` là thẻ: đúng với output S12. |
| 8 | chip `Định nghĩa` | verified (DECOR) | - | |
| 11 | `browser coi là` (mũi tên dữ liệu → code) | verified | - | S1 "lets the browser treat it as code". Đọc cùng thẻ A/B ra đúng câu định nghĩa nhịp 2; không nói luôn xảy ra. |
| 14 | chip `Code sai` | verified (DECOR) | - | Khớp `# SAI:`. |
| 15 | `Python 3` | verified | - | Chạy Python 3.9.6; `html.escape` từ 3.2 (S3). |
| 18 | `Dữ liệu = một phần của HTML` | verified, minor D1 | minor | Dấu "=" đọc như đẳng thức tổng quát; VO nói "Dữ liệu đã thành một phần của HTML" (chỉ đúng cho bản SAI, ghép thẳng). Sửa: `Dữ liệu thành một phần của HTML` (hoặc `Ghép thẳng → dữ liệu thành một phần của HTML`). |
| 21 | chip `Cách sửa` | verified (DECOR) | - | |
| 22 | `↪` + dòng nối `{html.escape(c)}</p>"` | verified | - | Nối `    return f"<p>` + `{html.escape(c)}</p>"` = `    return f"<p>{html.escape(c)}</p>"` đúng dòng gốc (đã tự nối kiểm). Các chuỗi #19, #23 ngắt dòng cũng nối đúng và nằm trong `output.txt`. Lưu ý (không phải lỗi sự thật): `↪` và khoảng thụt dòng tiếp chỉ là dấu hiển thị, không thuộc code; không được copy vào bản chạy. |
| 24 | `&lt; thay cho <` · `&gt; thay cho >` | verified, minor D2 | minor | Đúng: S2 "`<` is converted to `&lt;`", `>` -> `&gt;`; S3, S12 [3]. Không nói chỉ hai ký tự bị đổi (không có chữ "chỉ"). Sửa tuỳ chọn cho rõ chiều: `< được đổi thành &lt;` · `> được đổi thành &gt;`. Rủi ro render (chuyển QA): engine Lemo là HTML; nếu chèn chuỗi bằng innerHTML thì `&lt;` hiện thành `<` và `<b>`/`<p>`/`<script>` bị nuốt hoặc parse thành thẻ. Phải gán bằng textContent/escape đúng và xem frame render để thấy đủ chữ `&lt;`, `&gt;`, `<b>hi</b>`. |
| 29 | chip `Công cụ` | verified (DECOR) | - | |
| 31 | `JavaScript` · `Nội dung là text thuần:` · `✓ textContent` · `✗ innerHTML` | verified | - | Khớp S6 ("textContent should be used when you know that the user-provided content should be plain text"). Điều kiện "text thuần" có mặt; không nói innerHTML luôn nguy hiểm/luôn chạy script (S6 còn nói innerHTML không cho `<script>` chạy khi chèn, vì vậy tuyệt đối không được thêm ý "innerHTML chạy script"). Yêu cầu QA: dòng điều kiện phải hiện cùng khung với `✗ innerHTML`. |
| 32 | chip `Lọc input` | verified (DECOR) | - | |
| 36 | chip `Lớp dự phòng` | verified | - | S2 "backup defense". Lặp với #38, không sao. |
| 37 | `Lớp đầu: escape đúng ngữ cảnh` | verified, minor D3 | minor | S2: "first defense" = output encoding và sanitization; S4: output encoding đúng ngữ cảnh "most effective". Hình rút gọn còn escape; không sai, chỉ lược sanitization (VO cũng không nhắc). Giữ; nếu muốn chặt: `Lớp đầu: escape/encode đúng ngữ cảnh` (không cần). Không cần bỏ "Lớp đầu:". |
| 40 | chip `Phán quyết` | verified (DECOR) | - | Tên chương; không hàm ý phán quyết pháp lý. |
| 27 | `JavaScript` thay `JS` | verified | - | S1/S4 liệt kê JavaScript; đồng ý đổi. |

Xác nhận theo yêu cầu:
- Chuỗi `<script>alert(1)</script>` chỉ ở #19 (S3 B4), luôn cùng khung nhãn #20 "Ví dụ giả định / chỉ in ra, không chạy": đạt.
- Không chữ nào hứa popup/script chạy/"đã thử trên trình duyệt"; storyboard B4 và dòng 269 cấm cảnh trình duyệt/popup/"html.parser": đạt.
- Luật 9: không bypass, không payload đánh cắp, không mục [4] của demo: đạt.
- Ngoài phạm vi (publisher-prep, không chặn gate): mô tả caption trong storyboard (mục publish nháp) dùng "Cách phòng chính: escape..." trong khi fact-check trước đã chốt không dùng "primary/phòng chính" vì nguồn chỉ nói "most effective". Đề xuất: "Cách hiệu quả nhất theo MITRE: escape/output encoding đúng ngữ cảnh". Không nằm trên hình.

Tổng delta: Blocker 0 · Major 0 · Minor 3 (D1 #18, D2 #24, D3 #37). `gates.fact_check` giữ `passed`.
