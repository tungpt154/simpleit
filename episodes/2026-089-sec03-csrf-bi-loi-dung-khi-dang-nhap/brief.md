# Brief — CSRF: bị lợi dụng khi đang đăng nhập

- **ID:** 2026-089-sec03-csrf-bi-loi-dung-khi-dang-nhap
- **Series / tập:** SEC-03 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`, Chặng 1 SEC; quy trình `series/tech-shorts/production-lemo.md`)
- **Pillar:** SEC
- **Format:** code-in-60s / explainer có code Python
- **Level:** beginner
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–90 s (lời đọc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style Lemo ứng viên:** `spy-titles` (chọn sau script; được đổi nếu STYLE.md không hợp, ghi lý do trong TREATMENT; phải khác mọi style đã dùng trong chuỗi — liệt kê ở brief ALG-20 và SEC-01 — và khác nhau giữa SEC-02..06)
- **Topic research-library:** `csrf`

## Ý chính (1 câu) — backlog, CHƯA phải sự thật đã xác nhận
> Trình duyệt tự gửi kèm credential (cookie) trong request tới site, kể cả khi request được kích hoạt từ trang khác; nếu server chỉ dựa vào cookie thì có thể bị lừa thực hiện hành động ngoài ý muốn. Phòng: CSRF token, cookie SameSite, kiểm tra Origin/Referer, không dùng GET cho hành động thay đổi trạng thái.

## Hook dự kiến
Bạn đang đăng nhập ở một trang, và một trang khác có thể khiến trình duyệt của bạn gửi yêu cầu đến trang đó.

## Khán giả
Sinh viên IT và dev mới đi làm; người quan tâm công nghệ.

## Khẳng định dự kiến (cần researcher kiểm chứng bằng nguồn hạng A/B)
1. CSRF khiến người dùng đã xác thực vô tình gửi request thay đổi trạng thái tới ứng dụng; browser tự đính kèm cookie của site đích (OWASP CSRF + CSRF Prevention Cheat Sheet; MDN).
2. Phòng chính: synchronizer/anti-CSRF token, cookie thuộc tính `SameSite` (Lax/Strict) là lớp bổ sung, kiểm tra header Origin/Referer; không dùng GET cho thao tác đổi trạng thái (OWASP, MDN, RFC 6265bis nếu cần).
3. Hành vi mặc định `SameSite` của trình duyệt: chỉ nêu nếu có nguồn rõ và ghi phiên bản/ngày; nếu không chắc thì KHÔNG nêu.
4. CSRF khác XSS: CSRF lợi dụng việc server tin trình duyệt đã gửi cookie; không cần đọc response (OWASP).
5. Demo an toàn: mô phỏng bằng Python thuần (hàm xử lý request giả trong bộ nhớ: 'server' chỉ kiểm cookie vs 'server' kiểm thêm token), KHÔNG dựng trang tấn công chạy được, không hướng dẫn từng bước khai thác.

## Ngoài phạm vi
Dựng trang tấn công hoàn chỉnh, bypass token/SameSite, login CSRF, JSON CSRF, CORS (SEC-09), XSS (SEC-02).

## Code ví dụ
Python 3 thuần: mô phỏng 'server' bằng hàm nhận dict request {cookie, token, origin}; so sánh bản chỉ kiểm cookie (chấp nhận request giả) vs bản kiểm CSRF token (từ chối). Dùng `hmac.compare_digest`/`secrets.token_urlsafe` chỉ nếu đúng và cần. Dữ liệu giả.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không. Nội dung bảo mật? **có** (chỉ phòng thủ).
- Mọi số liệu/tên tham số/phiên bản phải có ID nguồn; không có nguồn thì bỏ hoặc ghi rõ ví dụ giả định.

## Quy tắc chuỗi (bắt buộc, `series/tech-shorts/style.md`)
- Mở đầu hiện đủ thông tin từ frame đầu (không cận cảnh cắt chữ/số/code). Không chip mã tập. Số viết bằng chữ số trên hình và phụ đề (VO vẫn đọc thành chữ qua `pronunciation.tsv` của tập). Code ví dụ **Python 3**, chạy được, lưu ở `research/code/`.
- Giọng Hải Đăng, outro cố định tự thêm. Chỉ bản vi. Bố cục căn giữa x=540.
- **Chỉ giáo dục & phòng thủ (luật 9).** Không payload nhắm mục tiêu thật, không hướng dẫn tấn công từng bước, không tên công ty/sản phẩm/CVE nếu chưa kiểm chứng.
- Dùng lại nguồn từ `research-library/` (xem `topic-map.md`, tập SEC-01 `topic sql-injection`), nhưng nguồn tài liệu sống phải mở lại.
- **YÊU CẦU CỦA NGƯỜI DÙNG (2026-12-07): từ tiếng Anh chuyên ngành phải được phát âm chuẩn tiếng Anh** (xem mục "Phát âm tiếng Anh" trong `series/tech-shorts/style.md`). Cột VO của script giữ nguyên chữ Latin của thuật ngữ (cookie, token, session, hash, password…), KHÔNG phiên âm kiểu Việt ("cúc ki", "tâu cần"). Từ viết tắt (XSS, CSRF, SQL, JWT…) đọc **tên chữ cái tiếng Anh**. Mọi thuật ngữ tiếng Anh phải có dòng trong `pronunciation.tsv` của tập và được kiểm bằng ASR tiếng Anh (`language="en"`) trên đoạn đọc riêng.
