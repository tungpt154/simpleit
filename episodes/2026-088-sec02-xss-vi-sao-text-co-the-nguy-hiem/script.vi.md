# Script (vi) — XSS: vì sao một đoạn text có thể nguy hiểm?

- **ID:** 2026-088-sec02-xss-vi-sao-text-co-the-nguy-hiem
- **Phiên bản:** v1.1 (2026-12-07; áp dụng 4 minor #1, #13, #16, #20 của fact-check)
- **Số từ (VO):** ≈ 264 từ viết (10 nhịp; chưa tính outro cố định). **Ước lượng:** nhiều từ viết tắt/thuật ngữ Anh (XSS, HTML, CSP, JavaScript, Jinja2...) nên dự kiến 82–90 s VO; **bắt buộc đo lại bằng TTS** (`render.py --voice "Hải Đăng" --outro --verify 3`). Nếu vượt 82 s, cắt theo thứ tự: câu HttpOnly (nhịp 9) → nhịp 4 → vế "Theo MITRE" (nhịp 6). Mọi cắt chỉ xoá, không thêm khẳng định.
- **Ý chính:** Dữ liệu không tin cậy đưa thẳng vào trang có thể bị hiểu là code (XSS); cách xử lý là escape/encoding đúng ngữ cảnh, dùng API chỉ-text; CSP chỉ là lớp dự phòng.
- **Style Lemo:** `halftone-dossier` (ứng viên theo brief, chốt ở treatment; lưu ý style `living-screencast` hợp "code-in-60s" nhưng phải khác mọi style đã dùng trong SEC-01/ALG-20).

## Phương án hook
1. "Một bình luận chỉ là chữ, nhưng ghép thẳng vào HTML thì bị hiểu là thẻ HTML." (chứng minh bằng demo S12: `<p><b>hi</b></p>`, `html.parser` thấy thẻ ở bản sai, chỉ thấy text ở bản đúng; không hứa popup/script chạy)
2. "Cùng một bình luận, thêm một hàm escape thì thẻ biến thành chữ." (trước–sau; đúng với S12 nhưng chậm đưa ra vấn đề)
3. "Ô bình luận của bạn đang ghép chuỗi vào HTML bằng f-string? Xem điều gì xảy ra." (hỏi thẳng thói quen; kết quả đến chậm hơn)

**Chọn:** #1 (kèm "demo in ra terminal" và tên lỗi). Lý do: hình đầu hiện sẵn chuỗi vào và HTML ra; vế "bị hiểu là thẻ HTML" khớp S1/S2 và demo S12; không số liệu, không vụ việc (MySpace bỏ vì chỉ có tự thuật S11), không hứa script chạy.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–8s | Một bình luận chỉ là chữ, nhưng ghép thẳng vào HTML thì bị hiểu là thẻ HTML. Đây là demo in ra terminal, và lỗi này có tên: XSS. | "Demo · in ra terminal" · "XSS" · `<b>hi</b>` → `<p><b>hi</b></p>` | Frame đầu thấy trọn cả khối vào/ra (cả hai mép): dòng input `<b>hi</b>` và dòng output `SAI : <p><b>hi</b></p>`. Phần `<b>` tô màu "thẻ" khác với chữ `hi`. Căn x=540. | FACT [S12, S1, S2] |
| 2 | 8–15s | XSS xảy ra khi ứng dụng đưa dữ liệu không tin cậy vào trang, theo cách khiến browser coi nó là code. | "XSS = dữ liệu không tin cậy → bị coi là code" · "Nguồn: OWASP" | Thẻ định nghĩa một dòng; mũi tên từ "dữ liệu" sang "code". | FACT [S1] |
| 3 | 15–24s | Hàm render comment này ghép chuỗi bằng f-string. Gửi vào chữ hi trong thẻ b, kết quả giữ nguyên thẻ b. Dữ liệu đã thành một phần của HTML. | `# SAI: ghep thang vao HTML` · `def render(c):` · `return f"<p>{c}</p>"` · output `<p><b>hi</b></p>` | Editor gõ 3 dòng code (storyboard ngắt dòng cho vừa khung), terminal in output. Phần `{c}` highlight. | FACT [S12, S1] |
| 4 | 24–31s | Với thẻ script, kết quả cũng giữ nguyên. Đây là chuỗi sách giáo khoa vô hại, mình chỉ in ra, không chạy. | `<script>alert(1)</script>` · "Ví dụ giả định · chỉ in ra, không chạy" | Terminal in dòng `SAI : <p><script>alert(1)</script></p>`. Nhãn "ví dụ giả định" hiện cố định. KHÔNG có cảnh popup/trình duyệt. | FACT [S12] · ASSUMPTION |
| 5 | 31–40s | Cách sửa: escape trước khi ghép, bằng html.escape. Các ký tự của thẻ được đổi thành mã thay thế, nên browser chỉ hiển thị chúng như văn bản. | `# DUNG: escape truoc khi ghep` · `import html` · `html.escape(c)` · `<p>&lt;b&gt;hi&lt;/b&gt;</p>` | Editor sửa dòng return; terminal in `DUNG : <p>&lt;b&gt;hi&lt;/b&gt;</p>`. `&lt;` `&gt;` highlight, chú thích nhỏ "< và >". | FACT [S3, S2, S12] |
| 6 | 40–50s | Nhưng escape phải đúng ngữ cảnh. Thân HTML, thuộc tính, JavaScript hay URL cần cách encoding khác nhau. Theo MITRE, output encoding đúng ngữ cảnh là giải pháp hiệu quả nhất. | "Đúng ngữ cảnh: HTML · thuộc tính · JS · URL" · "Nguồn: MITRE CWE-79" | 4 ô ngang (căn x=540) mỗi ô một ngữ cảnh; dấu ✗ cạnh "một kiểu escape cho mọi chỗ". Không đưa ví dụ bypass. | FACT [S1, S4] |
| 7 | 50–59s | Trong template Jinja2 có autoescape, nhưng cần bật. Còn trong JavaScript, nếu nội dung chỉ là text, dùng textContent thay vì innerHTML. | "Jinja2: autoescape (cần bật)" · "text thuần: textContent, không innerHTML" | Hai thẻ nhỏ: Jinja2 và JavaScript. Không nhắc Flask. Không nói innerHTML "an toàn" hay "luôn chạy script". | FACT [S10, S9, S6, S7] |
| 8 | 59–66s | Lọc input chưa đủ: OWASP nói input filtering là phòng thủ không đầy đủ. Đừng chỉ tìm chữ script rồi chặn. | "Chỉ lọc input: chưa đủ" · "Nguồn: OWASP, MITRE" | Thẻ có dấu ✗ cạnh "chỉ chặn chữ script". Không hiện bất kỳ vector bypass nào. | FACT [S5, S4] |
| 9 | 66–76s | Content Security Policy, gọi tắt CSP, chỉ là lớp dự phòng khi lớp đầu thất bại. Cookie HttpOnly chỉ hạn chế việc JavaScript đọc cookie, không ngăn XSS xảy ra. | "CSP = lớp dự phòng" · "HttpOnly: JS không đọc được cookie · không ngăn XSS" | Hai lớp xếp chồng: lớp 1 "escape đúng ngữ cảnh", lớp 2 "CSP" (nhãn "dự phòng"). HttpOnly là dòng chú thích nhỏ. | FACT [S1, S2, S8] |
| 10 | 76–85s | Tóm lại: coi chuỗi từ người dùng là text, và escape đúng chỗ trước khi đưa vào trang. Theo mình, hãy để template hoặc thư viện làm việc đó. | "Chuỗi từ người dùng = text" · "Theo mình: để template/thư viện escape" | Dòng `html.escape(c)` đóng khung; dòng quan điểm hiện riêng bên dưới. Sau đó outro cố định tự nối (không viết). | FACT [S2, S9] · OPINION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (phải xử lý trước fact-check). Không có `[UNVERIFIED]` nào trong bản này.

## Code trên màn hình
Dòng gốc dài tới 38 ký tự; storyboard phải ngắt dòng để vừa khung. Lấy từ `research/notes.md`; bản chạy được: `research/code/demo.py`, output: `research/code/output.txt` (Python 3.9.6).
```text
# SAI: ghep thang vao HTML
def render(c):
    return f"<p>{c}</p>"
```
```text
# DUNG: escape truoc khi ghep
import html
def render(c):
    return f"<p>{html.escape(c)}</p>"
```
Input `<b>hi</b>` → sai `<p><b>hi</b></p>`; đúng `<p>&lt;b&gt;hi&lt;/b&gt;</p>`. Input `<script>alert(1)</script>` (ví dụ giả định sách giáo khoa, chỉ in) → sai `<p><script>alert(1)</script></p>`; đúng `<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>`.

## Thuật ngữ tiếng Anh trong VO (cần `pronunciation.tsv` + ASR `language="en"`)
XSS (tên chữ cái), HTML (tên chữ cái), browser, code, f-string, render, comment, escape, `html.escape` (đọc "html dot escape"), encoding, output encoding, JavaScript, URL, MITRE, OWASP, Jinja2, autoescape, template, textContent, innerHTML, input filtering, Content Security Policy, CSP, cookie, HttpOnly, script, terminal, demo. Số: không có số nào trong VO (`alert(1)` chỉ nằm trên hình, không đọc). Ký hiệu `&lt;` `&gt;` không đọc ra; VO nói "mã thay thế".

## Takeaway (1 câu)
Coi chuỗi từ người dùng là text: escape đúng ngữ cảnh trước khi đưa vào trang, và để template/thư viện làm việc đó.

## Ghi chú cho fact-checker
- Chỗ đã đơn giản hoá:
  - Nhịp 1/3: "bị hiểu là thẻ HTML" dựa vào S1/S2 (browser coi dữ liệu là code) và demo S12 dùng `html.parser` (KHÔNG phải trình duyệt). VO và hình không nói "đã thử trên trình duyệt", không hứa popup/script chạy; nhịp 4 nói rõ chỉ in ra, không chạy.
  - Nhịp 3: "Dữ liệu đã thành một phần của HTML" là diễn đạt lại S1/S2 ("treated as code"/"part of the website").
  - Nhịp 5: "ký tự của thẻ được đổi thành mã thay thế, browser hiển thị như văn bản" theo S2 (escaped → treated as text) và S3, S12; VO không đọc `&lt;`.
  - Nhịp 6: "hiệu quả nhất" lấy từ S4 ("most effective solution"), KHÔNG dùng "primary"/"phòng chính". Danh sách ngữ cảnh (HTML, thuộc tính, JavaScript, URL) theo S1 ("HTML, JS, URLs, and CSS differ") và S4 (HTML Entity Encoding chỉ hợp thân HTML); "thuộc tính" có trong S1/S4 cheat sheet nhưng câu S1 đã trích nói "HTML, JS, URLs, CSS": fact-checker xác nhận "thuộc tính" có nguồn hay đổi sang "CSS".
  - Nhịp 7: Jinja2 chỉ nói "có autoescape, cần bật" (S10: "not yet enabled by default"); không nói mặc định an toàn, không nhắc Flask. "textContent thay innerHTML khi là text thuần" theo S6, S7, S1 Safe Sinks; không nói innerHTML an toàn hay `<script>` qua innerHTML chạy.
  - Nhịp 8: dùng đúng câu S5 ("input filtering is an incomplete defense"); "đừng chỉ tìm chữ script rồi chặn" là diễn đạt lại S4 ("Do not rely exclusively on looking for malicious or malformed inputs"); không ví dụ bypass.
  - Nhịp 9: CSP "lớp dự phòng" theo S1 ("additional layer"), S2 ("backup defense"). HttpOnly: S8 nói giúp ngăn XSS "stealing session identifiers"; VO nói "hạn chế việc JavaScript đọc cookie, không ngăn XSS xảy ra". Đây là câu cắt đầu tiên nếu vượt thời lượng. Không mô tả cách trộm cookie.
  - Nhịp 10: "coi chuỗi từ người dùng là text, escape đúng chỗ" là tóm tắt S2/S4; câu "Theo mình, để template hoặc thư viện làm việc đó" là OPINION (gợi ý từ S9: autoescape; S2: sanitization khó làm đúng, dùng thư viện). Trên hình ghi "Theo mình".
- Chỗ chưa chắc / ngoài nguồn:
  - Không số liệu phổ biến/xếp hạng, không MySpace/S11, không CVE, không tên công ty; không nêu loại Reflected/Stored/DOM; nhịp 1 chỉ nói "bình luận" như ví dụ.
  - `<script>alert(1)</script>` là ví dụ giả định, mang nhãn trên hình; không payload đánh cắp (luật 9).
  - Thời lượng chưa đo bằng TTS; có nguy cơ vượt 82 s, đã ghi thứ tự cắt ở đầu file.
  - Storyboard phải ngắt dòng để vừa khung, không dùng dòng nguyên của `demo.py`; không hiển thị mục [4] của demo (thuộc tính không nháy) trừ khi được thêm vào delta fact-check.
