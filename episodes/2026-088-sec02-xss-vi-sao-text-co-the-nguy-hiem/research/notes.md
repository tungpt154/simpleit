# Notes — XSS: vì sao một đoạn text có thể nguy hiểm? (SEC-02)

Chỉ giáo dục & phòng thủ. Mọi ý gắn ID trong `sources.md`.

## Kết luận nhanh về 6 khẳng định của brief
| # | Khẳng định brief | Kết quả |
|---|---|---|
| 1 | XSS = dữ liệu không tin cậy vào trang không encode đúng ngữ cảnh -> trình duyệt coi là mã | ĐỨNG VỮNG [S1][S2][S4]. Diễn đạt: "trình duyệt coi là code" (S1). Lưu ý S2 dùng chữ "sanitizing" cho bước thiếu, S1/S4 dùng "output encoding/neutralize" |
| 2 | Output encoding theo ngữ cảnh; Jinja2 autoescape; `html.escape` | ĐỨNG VỮNG một phần. Encoding theo ngữ cảnh [S1][S4]; `html.escape` đúng như mô tả [S3][S12]. Phần Jinja2: autoescape KHÔNG bật mặc định ở `Environment()` thuần [S9][S10] -> brief sai nếu nói "Jinja2 tự escape". Phải nói "Jinja2 có autoescape, cần bật" hoặc bỏ |
| 3 | Lọc/chặn `<script>` bằng blacklist không đủ | ĐỨNG VỮNG nhưng với nguồn khác nhau: S5 ("input filtering is an incomplete defense"), S4 ("Do not rely exclusively on looking for malicious or malformed inputs"), S1 ("Input validation ... does not replace these protections"). S1 KHÔNG nhắc blacklist/regex. Không đưa ví dụ bypass (ngoài phạm vi, luật 9) |
| 4 | CSP là lớp bổ sung, không thay encoding | ĐỨNG VỮNG [S1] ("additional layer", "should not be your primary defense mechanism"), [S2] ("backup defense") |
| 5 | HttpOnly giảm việc JS đọc cookie, không ngăn XSS | ĐỨNG VỮNG [S8]: HttpOnly giúp ngăn XSS "stealing session identifiers"; không ngăn XSS xảy ra. Chỉ nhắc nếu còn chỗ; nhắc nhẹ, không mô tả cách trộm cookie |
| 6 | Demo in chuỗi HTML bằng Python | ĐÃ CHẠY [S12], có assert. Giới hạn: `html.parser` ≠ trình duyệt |

## Điểm brief KHÔNG đứng vững / cần sửa
- "Jinja2 autoescape" như cách mặc định an toàn: sai nếu hiểu "mặc định bật" [S9][S10]. Docs: "autoescaping is not yet enabled by default" và khuyến nghị cấu hình. Hedge: "Jinja2 có autoescape nhưng phải bật".
- Hook "khi ghép thẳng vào HTML thì trình duyệt coi nó là thẻ": đúng cho HTML do server ghép (S1/S2 nói chung), nhưng chuỗi `<script>` chèn bằng `innerHTML` phía trình duyệt thì KHÔNG chạy [S6]. Nên hook và hình minh hoạ chỉ nói "bị hiểu là thẻ HTML"; đừng hứa "chạy script/hiện popup". Ví dụ ghép HTML bằng f-string của demo là kiểu server-render.
- "Phòng chính: output encoding": S1 không dùng chữ "primary" cho encoding (chỉ nói CSP không nên là primary). Dùng S4 "most effective solution" khi cần nhấn mạnh.
- Hook: ví dụ "ô bình luận" khớp kịch bản stored XSS mô tả ở S2 (bình luận không được xử lý -> mọi người xem đều dính). Nhưng brief để Reflected/Stored/DOM ngoài phạm vi: chỉ nói "bình luận hiển thị cho người khác", không đặt tên loại.

## Khẳng định đã kiểm (dùng được)
1. Định nghĩa: "XSS happens when an application puts untrusted data into a page in a way that lets the browser treat it as code" [S1]. Hai điều kiện: nhận input có thể do kẻ tấn công tạo, đưa vào trang mà không bảo đảm nó không thực thi được [S2].
2. Output encoding = escape ký tự nguy hiểm để chúng được xem như văn bản, không phải một phần của ngôn ngữ như HTML [S2]. Có nhiều kiểu encoding vì trình duyệt phân tích HTML, JS, URL, CSS khác nhau [S1]; HTML Entity Encoding chỉ hợp cho thân HTML [S4].
3. `html.escape(s, quote=True)` đổi `&`, `<`, `>` (và `"`, `'` khi quote=True mặc định) [S3]; output thực tế [S12]. Với `<b>hi</b>` ra `&lt;b&gt;hi&lt;/b&gt;`, hiện lại đúng dạng chữ.
4. Dùng API chỉ-text: `textContent` thay `innerHTML` khi nội dung là text thuần [S6][S7][S1 Safe Sinks].
5. CSP là lớp dự phòng [S1][S2]. HttpOnly giúp chống đánh cắp session id qua XSS nhưng không ngăn XSS [S8].
6. Lọc input không đủ [S1][S4][S5]; sanitization khó làm đúng nên dùng thư viện uy tín [S2] (ngoài phạm vi, nhắc tối đa 1 câu).
7. Trong demo `[S12]` mục [4]: escape cho thân HTML không đủ nếu giá trị đặt vào thuộc tính không có dấu nháy (assert chứng minh bằng thuộc tính vô hại `data-extra`). Minh hoạ khớp S4 ("HTML Entity Encoding is only appropriate for the HTML body"). Ghi rõ là ví dụ giả định.

## Ví dụ thực tế mở đầu (tuỳ chọn)
- Sự cố có thật: sâu XSS trên MySpace 2005-10-04, do chính tác giả kể lại [S11]. Tác giả nói script thêm "samy is my hero" vào profile người xem và lan; theo lời tác giả hơn 1.000.000 người dùng trong dưới 20 giờ; site tạm ngừng. Hedge bắt buộc: "theo lời tác giả" (tự thuật, hạng B). Không mô tả kỹ thuật khai thác. Không dùng số tiền/tên FOX. Không có nguồn độc lập nào được mở -> nếu đưa số liệu lên hình thì ghi "theo tác giả".
- Phương án an toàn hơn: mở bằng demo toy (đúng brief), vì S11 chưa được đối chiếu độc lập.

## Snippet gợi ý trên màn hình (ASCII, dòng ngắn)
```
# SAI: ghep thang vao HTML
def render(c):
    return f"<p>{c}</p>"
```
```
# DUNG: escape truoc khi ghep
import html
def render(c):
    return f"<p>{html.escape(c)}</p>"
```
Kết quả đã chạy [S12]: `render("<b>hi</b>")` -> sai: `<p><b>hi</b></p>`; đúng: `<p>&lt;b&gt;hi&lt;/b&gt;</p>`. Chuỗi `<script>alert(1)</script>` là ví dụ giả định sách giáo khoa; chỉ in ra, không chạy.

## Sắc thái / hiểu lầm — KHÔNG được nói
- KHÔNG nói "escape bằng html.escape là đủ cho mọi chỗ": thuộc tính, JS, URL, CSS cần encoding khác [S1][S4].
- KHÔNG nói "chặn từ `<script>` là đủ" [S4][S5].
- KHÔNG nói "CSP / HttpOnly chặn XSS" [S1][S2][S8].
- KHÔNG nói "Jinja2 mặc định an toàn" [S9][S10].
- KHÔNG nói "`<script>` chèn qua innerHTML sẽ chạy" [S6]; nhưng cũng KHÔNG nói "innerHTML an toàn" (vẫn nguy hiểm qua cách khác).
- Không nói XSS chỉ là "đánh cắp cookie": bài này không đi vào hậu quả cụ thể; S2 nói kẻ tấn công chạy mã trong ngữ cảnh same-origin của site. Nếu nói hậu quả, dùng 1 câu chung theo S2, không mô tả cách.
- Không dùng số liệu xếp hạng/phổ biến (không có nguồn).
- `html.parser` trong demo không phải trình duyệt: không nói "đã kiểm trên trình duyệt".

## An toàn (luật 9)
Chỉ chuỗi sách giáo khoa vô hại in ra terminal; không có payload đánh cắp, không bypass, không công cụ. Phần phòng thủ (escape, textContent, CSP) nằm ngay sau demo.

## Thuật ngữ tiếng Anh sẽ xuất hiện trong lời đọc (cần dòng trong `pronunciation.tsv`, kiểm ASR `language="en"`)
- XSS (đọc tên chữ cái: ex-ess-ess), HTML (aitch-tee-em-el), JavaScript, CSP (see-ess-pee; hoặc "Content Security Policy"), HTTP, URL, JS (jay-ess), CSS
- script, Python, f-string, `html.escape` (đọc "html dot escape"), escape, encoding / output encoding, autoescape, Jinja2 (hoặc "Jinja two"), textContent, innerHTML, HttpOnly, cookie, session, token (nếu nhắc), browser
- alert (nếu đọc chuỗi demo), comment, input, tag, template, framework (nếu dùng)
- Nhắc kỹ: cookie, session, HttpOnly chỉ khi có chỗ; giữ chữ Latin trong cột VO, không phiên âm Việt.
- Ký tự trong output: `&lt;` `&gt;` -> nếu đọc ra, đọc "ampersand l t" / "less-than"; quyết ở script, ghi pronunciation.

## Môi trường / phiên bản
Python 3.9.6 (chạy demo); docs Python 3.15.2; Jinja docs 3.1.x; CWE 5.0 (2026-10-28). Truy cập 2026-12-07.

## Không tìm được nguồn
Xem mục cùng tên trong `sources.md`.
