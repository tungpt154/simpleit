# Brief — Vì sao không nên để API Key trong frontend?

- **ID:** 2026-096-sec10-khong-de-api-key-trong-frontend
- **Series / tập:** SEC-10 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`, Chặng 1 SEC; quy trình `series/tech-shorts/production-lemo.md`)
- **Pillar:** SEC
- **Format:** code-in-60s / explainer có code Python
- **Level:** beginner
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–90 s (lời đọc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style Lemo ứng viên:** `instruction-manual` (chọn sau script; được đổi nếu STYLE.md không hợp, ghi lý do trong TREATMENT; phải khác mọi style đã dùng trong chuỗi — liệt kê ở brief ALG-20 và SEC-01 — và khác nhau giữa SEC-02..10 (kể cả SEC-02..06: halftone-dossier, spy-titles, briefing-board, visual-investigation, glass-product))
- **Topic research-library:** `api-key-frontend`

## Ý chính (1 câu) — backlog, CHƯA phải sự thật đã xác nhận
> Mã và request chạy ở phía client (trình duyệt/app) có thể bị người dùng quan sát: bundle JavaScript tải về máy, DevTools xem được request. Nên API key bí mật không để trong frontend; để ở server (backend/proxy) hoặc dùng loại khoá được thiết kế công khai kèm giới hạn phạm vi.

## Hook dự kiến
Mọi thứ trong code frontend đều nằm trên máy người dùng, kể cả API key.

## Khán giả
Sinh viên IT và dev mới đi làm; người quan tâm công nghệ.

## Khẳng định dự kiến (cần researcher kiểm chứng bằng nguồn hạng A/B)
1. Mã JavaScript frontend được gửi tới trình duyệt người dùng và người dùng xem được; request mạng cũng xem được trong công cụ dev của trình duyệt (MDN; OWASP).
2. Không lưu secret/credentials trong mã phía client (OWASP Secrets Management Cheat Sheet / ASVS; kiểm đúng tên mục).
3. Cách làm thường dùng: gọi API qua backend của mình, backend giữ key (OWASP); thêm xác thực/uỷ quyền và giới hạn tốc độ ở backend.
4. Một số dịch vụ có loại khoá công khai (publishable) dùng ở client với giới hạn phạm vi; chỉ nêu khái niệm chung nếu có nguồn, không gán cho nhà cung cấp cụ thể nếu chưa kiểm.
5. Nếu key đã lộ: thu hồi/xoay key (OWASP Secrets Management) — chỉ nêu nếu có nguồn.
6. Demo an toàn: Python mô phỏng 'bundle' là chuỗi JS giả chứa key GIẢ (dạng `demo-key-0000`), tìm chuỗi bằng regex để cho thấy ai cũng đọc được; so sánh với backend proxy giữ key trong biến môi trường. KHÔNG dùng key thật, KHÔNG hướng dẫn săn key trên site thật.

## Ngoài phạm vi
Chi tiết secret scanning, obfuscation, key rotation tự động, dịch vụ/nhà cung cấp cụ thể, vụ lộ key có thật.

## Code ví dụ
Python 3 stdlib: chuỗi bundle giả + regex tìm `demo-key-...`; hàm proxy giả đọc key từ `os.environ` và chỉ trả kết quả cho client. Output thật, assert, key giả ghi rõ là ví dụ giả định.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không. Nội dung bảo mật? **có** (chỉ phòng thủ).
- Mọi số liệu/tên tham số/phiên bản phải có ID nguồn; không có nguồn thì bỏ hoặc ghi rõ ví dụ giả định.

## Quy tắc chuỗi (bắt buộc, `series/tech-shorts/style.md`)
- Mở đầu hiện đủ thông tin từ frame đầu (không cận cảnh cắt chữ/số/code). Không chip mã tập. Số viết bằng chữ số trên hình và phụ đề (VO vẫn đọc thành chữ qua `pronunciation.tsv` của tập). Code ví dụ **Python 3**, chạy được, lưu ở `research/code/`.
- Giọng Hải Đăng, outro cố định tự thêm. Chỉ bản vi. Bố cục căn giữa x=540.
- **Chỉ giáo dục & phòng thủ (luật 9).** Không payload nhắm mục tiêu thật, không hướng dẫn tấn công từng bước, không tên công ty/sản phẩm/CVE nếu chưa kiểm chứng.
- Dùng lại nguồn từ `research-library/` (xem `topic-map.md`, tập SEC-01 `topic sql-injection`), nhưng nguồn tài liệu sống phải mở lại.
- **YÊU CẦU CỦA NGƯỜI DÙNG (2026-12-07): từ tiếng Anh chuyên ngành phải được phát âm chuẩn tiếng Anh** (xem mục "Phát âm tiếng Anh" trong `series/tech-shorts/style.md`). Cột VO của script giữ nguyên chữ Latin của thuật ngữ (cookie, token, session, hash, password…), KHÔNG phiên âm kiểu Việt ("cúc ki", "tâu cần"). Từ viết tắt (XSS, CSRF, SQL, JWT…) đọc **tên chữ cái tiếng Anh**. Mọi thuật ngữ tiếng Anh phải có dòng trong `pronunciation.tsv` của tập và được kiểm bằng ASR tiếng Anh (`language="en"`) trên đoạn đọc riêng.
