# Brief — Authentication khác Authorization thế nào?

- **ID:** 2026-090-sec04-authentication-khac-authorization
- **Series / tập:** SEC-04 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`, Chặng 1 SEC; quy trình `series/tech-shorts/production-lemo.md`)
- **Pillar:** SEC
- **Format:** code-in-60s / explainer có code Python
- **Level:** beginner
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–90 s (lời đọc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style Lemo ứng viên:** `briefing-board` (chọn sau script; được đổi nếu STYLE.md không hợp, ghi lý do trong TREATMENT; phải khác mọi style đã dùng trong chuỗi — liệt kê ở brief ALG-20 và SEC-01 — và khác nhau giữa SEC-02..06)
- **Topic research-library:** `authn-vs-authz`

## Ý chính (1 câu) — backlog, CHƯA phải sự thật đã xác nhận
> Authentication = xác định bạn là ai; Authorization = xác định bạn được phép làm gì. Biết người dùng là ai không đồng nghĩa họ được phép truy cập tài nguyên. Ví dụ code: đăng nhập đúng nhưng vẫn phải kiểm quyền trên từng tài nguyên.

## Hook dự kiến
Đăng nhập thành công không có nghĩa là bạn được xem mọi thứ.

## Khán giả
Sinh viên IT và dev mới đi làm; người quan tâm công nghệ.

## Khẳng định dự kiến (cần researcher kiểm chứng bằng nguồn hạng A/B)
1. Định nghĩa Authentication và Authorization theo nguồn chuẩn (OWASP Authentication/Authorization Cheat Sheet, NIST SP 800-63 hoặc glossary NIST CSRC, MDN HTTP Authentication).
2. Mã HTTP: 401 liên quan thiếu/không hợp lệ thông tin xác thực; 403 là server hiểu request nhưng từ chối cho phép (RFC 9110 / MDN) — cần kiểm tên và ngữ nghĩa chính xác; ghi chú tên 'Unauthorized' của 401 gây hiểu nhầm nếu có nguồn.
3. Kiểm quyền phải làm ở server, trên từng request/tài nguyên (OWASP Authorization Cheat Sheet: deny by default, least privilege, validate permissions on every request); ẩn nút trên giao diện không phải kiểm soát truy cập.
4. Liên hệ IDOR (SEC-11) chỉ nhắc nhẹ, không nhồi.
5. Demo an toàn: Python thuần, dữ liệu giả: hàm `login()` trả user; hàm `get_doc(user, doc_id)` thiếu vs có kiểm quyền (role/owner).

## Ngoài phạm vi
OAuth/OIDC, JWT (SEC-07), RBAC/ABAC chi tiết, IDOR chi tiết (SEC-11), MFA.

## Code ví dụ
Python 3 thuần: dict người dùng, dict tài liệu có owner; `get_doc` bản thiếu kiểm quyền vs bản kiểm `doc.owner == user` hoặc role. In kết quả bằng dữ liệu giả.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không. Nội dung bảo mật? **có** (chỉ phòng thủ).
- Mọi số liệu/tên tham số/phiên bản phải có ID nguồn; không có nguồn thì bỏ hoặc ghi rõ ví dụ giả định.

## Quy tắc chuỗi (bắt buộc, `series/tech-shorts/style.md`)
- Mở đầu hiện đủ thông tin từ frame đầu (không cận cảnh cắt chữ/số/code). Không chip mã tập. Số viết bằng chữ số trên hình và phụ đề (VO vẫn đọc thành chữ qua `pronunciation.tsv` của tập). Code ví dụ **Python 3**, chạy được, lưu ở `research/code/`.
- Giọng Hải Đăng, outro cố định tự thêm. Chỉ bản vi. Bố cục căn giữa x=540.
- **Chỉ giáo dục & phòng thủ (luật 9).** Không payload nhắm mục tiêu thật, không hướng dẫn tấn công từng bước, không tên công ty/sản phẩm/CVE nếu chưa kiểm chứng.
- Dùng lại nguồn từ `research-library/` (xem `topic-map.md`, tập SEC-01 `topic sql-injection`), nhưng nguồn tài liệu sống phải mở lại.
- **YÊU CẦU CỦA NGƯỜI DÙNG (2026-12-07): từ tiếng Anh chuyên ngành phải được phát âm chuẩn tiếng Anh** (xem mục "Phát âm tiếng Anh" trong `series/tech-shorts/style.md`). Cột VO của script giữ nguyên chữ Latin của thuật ngữ (cookie, token, session, hash, password…), KHÔNG phiên âm kiểu Việt ("cúc ki", "tâu cần"). Từ viết tắt (XSS, CSRF, SQL, JWT…) đọc **tên chữ cái tiếng Anh**. Mọi thuật ngữ tiếng Anh phải có dòng trong `pronunciation.tsv` của tập và được kiểm bằng ASR tiếng Anh (`language="en"`) trên đoạn đọc riêng.
