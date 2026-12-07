# Brief — XSS: vì sao một đoạn text có thể nguy hiểm?

- **ID:** 2026-088-sec02-xss-vi-sao-text-co-the-nguy-hiem
- **Series / tập:** SEC-02 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`, Chặng 1 SEC; quy trình `series/tech-shorts/production-lemo.md`)
- **Pillar:** SEC
- **Format:** code-in-60s / explainer có code Python
- **Level:** beginner
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–90 s (lời đọc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style Lemo ứng viên:** `halftone-dossier` (chọn sau script; được đổi nếu STYLE.md không hợp, ghi lý do trong TREATMENT; phải khác mọi style đã dùng trong chuỗi — liệt kê ở brief ALG-20 và SEC-01 — và khác nhau giữa SEC-02..06)
- **Topic research-library:** `xss`

## Ý chính (1 câu) — backlog, CHƯA phải sự thật đã xác nhận
> Nội dung không tin cậy (do người dùng nhập) có thể bị trình duyệt diễn giải thành mã HTML/JavaScript nếu đưa vào trang mà không mã hoá đúng ngữ cảnh. Cách phòng chính: output encoding/escape theo ngữ cảnh, dùng API an toàn (textContent), Content Security Policy là lớp bổ sung.

## Hook dự kiến
Một ô bình luận hiện ra chữ bình thường, nhưng khi ghép thẳng vào HTML thì trình duyệt coi nó là thẻ.

## Khán giả
Sinh viên IT và dev mới đi làm; người quan tâm công nghệ.

## Khẳng định dự kiến (cần researcher kiểm chứng bằng nguồn hạng A/B)
1. XSS xảy ra khi dữ liệu không tin cậy được đưa vào trang web mà không được mã hoá/làm sạch đúng ngữ cảnh, khiến trình duyệt thực thi như mã (OWASP XSS / Cross Site Scripting Prevention Cheat Sheet; MDN).
2. Phòng chính: output encoding theo ngữ cảnh (HTML body, thuộc tính, JS, URL); với Python/Jinja2 thì autoescape; dùng `html.escape` của thư viện chuẩn cho demo (docs.python.org).
3. Lọc/chặn chuỗi `<script>` bằng blacklist không đủ (OWASP, nếu tìm được nguồn).
4. Content Security Policy là lớp phòng thủ bổ sung, không thay thế encoding (MDN/OWASP).
5. Cookie `HttpOnly` giảm việc JavaScript đọc cookie (MDN) nhưng không ngăn XSS xảy ra; chỉ nhắc nếu có nguồn và còn chỗ.
6. Demo an toàn: chỉ in chuỗi HTML ra terminal bằng Python (f-string vs `html.escape`), không chạy trình duyệt nhắm vào site thật; payload là chuỗi sách giáo khoa vô hại, KHÔNG có payload đánh cắp dữ liệu.

## Ngoài phạm vi
Reflected/Stored/DOM-based chi tiết, bypass filter, payload đánh cắp cookie/phiên, công cụ khai thác, CSP nâng cao, framework cụ thể.

## Code ví dụ
Python 3 thư viện chuẩn: hàm render comment sai (f-string ghép vào HTML) vs đúng (`html.escape`). In ra chuỗi HTML trước/sau. Chuỗi vào là `<b>hi</b>` hoặc `<script>alert(1)</script>` (chuỗi vô hại sách giáo khoa; ghi chú là ví dụ giả định).

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không. Nội dung bảo mật? **có** (chỉ phòng thủ).
- Mọi số liệu/tên tham số/phiên bản phải có ID nguồn; không có nguồn thì bỏ hoặc ghi rõ ví dụ giả định.

## Quy tắc chuỗi (bắt buộc, `series/tech-shorts/style.md`)
- Mở đầu hiện đủ thông tin từ frame đầu (không cận cảnh cắt chữ/số/code). Không chip mã tập. Số viết bằng chữ số trên hình và phụ đề (VO vẫn đọc thành chữ qua `pronunciation.tsv` của tập). Code ví dụ **Python 3**, chạy được, lưu ở `research/code/`.
- Giọng Hải Đăng, outro cố định tự thêm. Chỉ bản vi. Bố cục căn giữa x=540.
- **Chỉ giáo dục & phòng thủ (luật 9).** Không payload nhắm mục tiêu thật, không hướng dẫn tấn công từng bước, không tên công ty/sản phẩm/CVE nếu chưa kiểm chứng.
- Dùng lại nguồn từ `research-library/` (xem `topic-map.md`, tập SEC-01 `topic sql-injection`), nhưng nguồn tài liệu sống phải mở lại.
- **YÊU CẦU CỦA NGƯỜI DÙNG (2026-12-07): từ tiếng Anh chuyên ngành phải được phát âm chuẩn tiếng Anh** (xem mục "Phát âm tiếng Anh" trong `series/tech-shorts/style.md`). Cột VO của script giữ nguyên chữ Latin của thuật ngữ (cookie, token, session, hash, password…), KHÔNG phiên âm kiểu Việt ("cúc ki", "tâu cần"). Từ viết tắt (XSS, CSRF, SQL, JWT…) đọc **tên chữ cái tiếng Anh**. Mọi thuật ngữ tiếng Anh phải có dòng trong `pronunciation.tsv` của tập và được kiểm bằng ASR tiếng Anh (`language="en"`) trên đoạn đọc riêng.
