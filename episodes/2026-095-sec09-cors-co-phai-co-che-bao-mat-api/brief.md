# Brief — CORS có phải cơ chế bảo mật API?

- **ID:** 2026-095-sec09-cors-co-phai-co-che-bao-mat-api
- **Series / tập:** SEC-09 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`, Chặng 1 SEC; quy trình `series/tech-shorts/production-lemo.md`)
- **Pillar:** SEC
- **Format:** code-in-60s / explainer có code Python
- **Level:** beginner
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–90 s (lời đọc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style Lemo ứng viên:** `pictogram-motion` (đổi từ telestrator vì cần footage thật; chọn sau script; được đổi nếu STYLE.md không hợp, ghi lý do trong TREATMENT; phải khác mọi style đã dùng trong chuỗi — liệt kê ở brief ALG-20 và SEC-01 — và khác nhau giữa SEC-02..10 (kể cả SEC-02..06: halftone-dossier, spy-titles, briefing-board, visual-investigation, glass-product))
- **Topic research-library:** `cors`

## Ý chính (1 câu) — backlog, CHƯA phải sự thật đã xác nhận
> CORS là cơ chế của trình duyệt cho phép server nới lỏng same-origin policy: nó quyết định JavaScript từ origin khác có ĐƯỢC ĐỌC response hay không. Nó không phải xác thực/uỷ quyền: client không phải trình duyệt (curl, script) không bị ràng buộc, và nhiều request vẫn tới server. API vẫn cần authentication và authorization.

## Hook dự kiến
Bạn thêm CORS cho API, nhưng một dòng curl vẫn gọi được nó.

## Khán giả
Sinh viên IT và dev mới đi làm; người quan tâm công nghệ.

## Khẳng định dự kiến (cần researcher kiểm chứng bằng nguồn hạng A/B)
1. Same-origin policy và CORS do trình duyệt thực thi; header `Access-Control-Allow-Origin` cho phép JS từ origin khác đọc response (MDN CORS; Fetch Standard).
2. Request đơn giản vẫn được gửi tới server; trình duyệt chặn việc JS đọc kết quả khi thiếu header phù hợp (MDN) — kiểm chính xác điều kiện 'simple request' và preflight.
3. CORS không thay thế xác thực/uỷ quyền; client ngoài trình duyệt không bị CORS hạn chế (MDN/OWASP).
4. Cấu hình `*` hoặc phản chiếu origin tuỳ tiện kèm credentials là sai (MDN: không dùng `*` với credentials) — chỉ nêu nếu kiểm đúng.
5. Liên hệ SEC-03 CSRF: CORS không phải biện pháp chống CSRF đầy đủ; chỉ nhắc nếu có nguồn.
6. Demo an toàn: Python `http.server` local trả header CORS, kiểm bằng `urllib` (không bị chặn) để minh hoạ 'trình duyệt mới thực thi'; hoặc mô phỏng bằng hàm giả.

## Ngoài phạm vi
Chi tiết preflight từng header, Private Network Access, CORS proxy, tấn công cụ thể.

## Code ví dụ
Python 3 stdlib: server `http.server` local ở cổng ngẫu nhiên trả `Access-Control-Allow-Origin` cho một origin; client `urllib` vẫn đọc được response bất kể header → minh hoạ CORS là việc của trình duyệt. Output thật, assert, dữ liệu giả.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không. Nội dung bảo mật? **có** (chỉ phòng thủ).
- Mọi số liệu/tên tham số/phiên bản phải có ID nguồn; không có nguồn thì bỏ hoặc ghi rõ ví dụ giả định.

## Quy tắc chuỗi (bắt buộc, `series/tech-shorts/style.md`)
- Mở đầu hiện đủ thông tin từ frame đầu (không cận cảnh cắt chữ/số/code). Không chip mã tập. Số viết bằng chữ số trên hình và phụ đề (VO vẫn đọc thành chữ qua `pronunciation.tsv` của tập). Code ví dụ **Python 3**, chạy được, lưu ở `research/code/`.
- Giọng Hải Đăng, outro cố định tự thêm. Chỉ bản vi. Bố cục căn giữa x=540.
- **Chỉ giáo dục & phòng thủ (luật 9).** Không payload nhắm mục tiêu thật, không hướng dẫn tấn công từng bước, không tên công ty/sản phẩm/CVE nếu chưa kiểm chứng.
- Dùng lại nguồn từ `research-library/` (xem `topic-map.md`, tập SEC-01 `topic sql-injection`), nhưng nguồn tài liệu sống phải mở lại.
- **YÊU CẦU CỦA NGƯỜI DÙNG (2026-12-07): từ tiếng Anh chuyên ngành phải được phát âm chuẩn tiếng Anh** (xem mục "Phát âm tiếng Anh" trong `series/tech-shorts/style.md`). Cột VO của script giữ nguyên chữ Latin của thuật ngữ (cookie, token, session, hash, password…), KHÔNG phiên âm kiểu Việt ("cúc ki", "tâu cần"). Từ viết tắt (XSS, CSRF, SQL, JWT…) đọc **tên chữ cái tiếng Anh**. Mọi thuật ngữ tiếng Anh phải có dòng trong `pronunciation.tsv` của tập và được kiểm bằng ASR tiếng Anh (`language="en"`) trên đoạn đọc riêng.
