# Brief — SQL Injection xảy ra như thế nào?

- **ID:** 2026-063-sec01-sql-injection-xay-ra-the-nao
- **Series / tập:** SEC-01 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** SEC
- **Format:** code-in-60s (before/after)
- **Level:** beginner
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–90 s (tối đa 100 s, tính cả outro)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style dự kiến (Lemo-Opuscar):** living-screencast (terminal/editor thật, nhân vật pixel là "phần mềm" đang chạy truy vấn)
- **Topic trong thư viện research:** sql-injection

## Ý chính (1 câu)
> SQL injection xảy ra khi dữ liệu người dùng bị nối vào chuỗi SQL nên bị hiểu thành cấu trúc câu lệnh; truy vấn có tham số (prepared statement) giữ dữ liệu tách khỏi cấu trúc.

## Khán giả
Sinh viên / dev mới viết truy vấn bằng f-string hoặc nối chuỗi.

## Ví dụ thực tế mở đầu
Ô đăng nhập chấp nhận mật khẩu sai chỉ vì một dấu nháy đơn trong ô nhập (demo trên SQLite in-memory).

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Nối chuỗi người dùng nhập vào câu SQL khiến phần dữ liệu có thể đổi cấu trúc câu lệnh (OWASP: SQL Injection / Query Parameterization Cheat Sheet).
2. Cách phòng chính: truy vấn có tham số/prepared statement, dữ liệu truyền riêng khỏi cấu trúc (tài liệu `sqlite3` của Python về placeholder `?`; OWASP).
3. Escape thủ công hoặc "lọc ký tự lạ" không thay thế được tham số hoá (OWASP: nếu có nguồn).
4. Demo an toàn: SQLite in-memory, bảng giả, **không** nhắm vào hệ thống thật.
5. Nhấn mạnh phòng thủ; không đưa kỹ thuật khai thác nâng cao.

## Ngoài phạm vi
UNION/blind injection, công cụ tấn công, ORM (SEC-26), WAF, phân quyền DB. **Chỉ giáo dục & phòng thủ (luật 9).**

## Code ví dụ
Python: sqlite3 in-memory, hàm đăng nhập sai (f-string) vs đúng (`?`). Chuỗi demo là ví dụ sách giáo khoa; chạy được; lưu output.

## Quy tắc chuỗi (bắt buộc, `series/tech-shorts/style.md`)
- Mở đầu hiện đủ thông tin từ frame đầu (không cận cảnh cắt chữ/số/code). Không chip mã tập. Số viết bằng chữ số trên hình và phụ đề (VO vẫn đọc thành chữ qua `pronunciation.tsv` của tập). Code ví dụ **Python 3**, chạy được, lưu ở `research/code/`.
- Giọng Hải Đăng, outro cố định tự thêm. Tập này **chưa có** bản tiếng Anh. Bố cục căn giữa x=540.
- Dùng lại nguồn từ `research-library/` (xem `topic-map.md`), nhưng nguồn tài liệu sống phải mở lại.
