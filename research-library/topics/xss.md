# xss — Cross-site scripting (XSS)

- **Tập dùng:** SEC-02 · **Cập nhật:** 2026-12-07 · **Fact-check bởi:** CHƯA (tập `2026-088-sec02-xss-vi-sao-text-co-the-nguy-hiem` mới qua bước research; fact-checker độc lập chưa chạy. Các khẳng định dưới đây đã đối chiếu nguồn sống bởi researcher, chờ FACT-CHECK GATE)
- **Một câu:** XSS xảy ra khi ứng dụng đưa dữ liệu không tin cậy vào trang theo cách khiến trình duyệt xử lý nó như mã; phòng chính là output encoding theo ngữ cảnh, còn CSP và HttpOnly chỉ là lớp bổ sung/giảm thiệt hại.

## Khẳng định đã kiểm chứng

| # | Khẳng định | Nguồn (URL + mục) | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | "XSS happens when an application puts untrusted data into a page in a way that lets the browser treat it as code." | https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html (XSS Defense Philosophy) | A | 2026-12-07 | sec02 S1 |
| K2 | Mọi XSS cần: nhận input có thể do kẻ tấn công tạo + đưa vào trang mà không đảm bảo nó không thực thi được | https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS (Overview) | A | 2026-12-07 | sec02 S2 |
| K3 | Output encoding = escape ký tự để được xem như text; nhiều kiểu encoding vì trình duyệt phân tích HTML/JS/URL/CSS khác nhau; HTML Entity Encoding chỉ hợp cho thân HTML | OWASP XSS Prevention (Output Encoding) ; MDN XSS (Output encoding) ; https://cwe.mitre.org/data/definitions/79.html (Mitigations) | A | 2026-12-07 | sec02 S1,S2,S4 |
| K4 | "proper output encoding, escaping, and quoting is the most effective solution for preventing XSS" | https://cwe.mitre.org/data/definitions/79.html (CWE 5.0, 2026-10-28) | A | 2026-12-07 | sec02 S4 |
| K5 | `html.escape(s, quote=True)` đổi `&`, `<`, `>`, và `"`, `'` khi quote=True (mặc định); có từ Python 3.2. Output thật: `&amp;&lt;&gt;&quot;&#x27;` | https://docs.python.org/3/library/html.html | A | 2026-12-07 | sec02 S3,S12 |
| K6 | Lọc input không đủ: "input filtering is an incomplete defense for XSS"; "Do not rely exclusively on looking for malicious or malformed inputs"; "Input validation ... does not replace these protections" | https://cheatsheetseries.owasp.org/cheatsheets/XSS_Filter_Evasion_Cheat_Sheet.html ; CWE-79 ; OWASP XSS Prevention | A | 2026-12-07 | sec02 S5,S4,S1 |
| K7 | CSP là lớp bổ sung/backup, "should not be your primary defense mechanism" | OWASP XSS Prevention (Other Controls) ; MDN XSS (Defenses against XSS) | A | 2026-12-07 | sec02 S1,S2 |
| K8 | `textContent` thay `innerHTML` khi nội dung là text thuần (không bị parse thành HTML); `<script>` chèn qua innerHTML không chạy nhưng innerHTML vẫn là vector XSS qua cách khác | https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML (Security considerations, sửa 2026-10-12) ; https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent | A | 2026-12-07 | sec02 S6,S7 |
| K9 | HttpOnly giúp ngăn XSS đánh cắp session id (cookie không cho JS đọc), không ngăn XSS xảy ra | https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides/Cookies (sửa 2026-02-11) | A | 2026-12-07 | sec02 S8 |
| K10 | Jinja2: autoescape KHÔNG bật mặc định ("not yet enabled by default"), cần bật `Environment(autoescape=True)` / `select_autoescape`; khi bật mọi giá trị được escape trừ khi đánh dấu safe | https://jinja.palletsprojects.com/en/stable/api/#autoescaping ; .../templates/#html-escaping (Jinja 3.1.x) | A | 2026-12-07 | sec02 S9,S10 |
| K11 | Sự cố có thật (tự thuật, hạng B): sâu XSS MySpace 2005-10-04; theo tác giả hơn 1.000.000 người dùng trong dưới 20 giờ, site tạm ngừng | https://sa.my/myspace/ | B | 2026-12-07 | sec02 S11 |

## Sắc thái và hiểu lầm phổ biến
- Escape phụ thuộc ngữ cảnh: HTML body khác thuộc tính, JS, URL, CSS. Demo: escape thân HTML không bảo vệ giá trị đặt vào thuộc tính không có dấu nháy (assert trong code).
- Chèn `<script>` qua `innerHTML` không chạy [K8], nhưng điều đó không làm innerHTML an toàn.
- Sanitization (xoá phần nguy hiểm khỏi HTML) khác output encoding; cả hai đều khó làm đúng, nên dùng thư viện uy tín (MDN khuyến nghị DOMPurify) nếu phải cho phép HTML.
- `html.parser` của Python không phải trình duyệt: demo chỉ chứng minh cấu trúc thẻ, không chứng minh thực thi.

## Không được nói (đã bị bác hoặc không có nguồn)
- "html.escape là đủ cho mọi chỗ"; "chặn `<script>` là đủ"; "CSP/HttpOnly chặn được XSS"; "Jinja2 mặc định tự escape"; "`<script>` qua innerHTML sẽ chạy".
- Số liệu phổ biến/xếp hạng XSS: chưa có nguồn.
- Không dùng vector/bypass từ XSS Filter Evasion Cheat Sheet (ngoài phạm vi, luật 9).

## Ví dụ và demo dùng lại được
- Code chạy được: `episodes/2026-088-sec02-xss-vi-sao-text-co-the-nguy-hiem/research/code/demo.py` (Python 3.9.6, 2026-12-07; có assert, `output.txt`).
- Ví dụ thực tế: sâu MySpace 2005 [K11] — chỉ dùng kèm "theo lời tác giả".
