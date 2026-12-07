# Brief — HTTPS có bảo vệ mọi thứ?

- **ID:** 2026-094-sec08-https-co-bao-ve-moi-thu
- **Series / tập:** SEC-08 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`, Chặng 1 SEC; quy trình `series/tech-shorts/production-lemo.md`)
- **Pillar:** SEC
- **Format:** code-in-60s / explainer có code Python
- **Level:** beginner
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–90 s (lời đọc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style Lemo ứng viên:** `circuit-board` (đổi từ blueprint vì ALG-05, ALG-12 đã dùng; chọn sau script; được đổi nếu STYLE.md không hợp, ghi lý do trong TREATMENT; phải khác mọi style đã dùng trong chuỗi — liệt kê ở brief ALG-20 và SEC-01 — và khác nhau giữa SEC-02..10 (kể cả SEC-02..06: halftone-dossier, spy-titles, briefing-board, visual-investigation, glass-product))
- **Topic research-library:** `https-tls`

## Ý chính (1 câu) — backlog, CHƯA phải sự thật đã xác nhận
> HTTPS = HTTP trên TLS: bảo vệ dữ liệu trên đường truyền (bí mật, toàn vẹn, xác thực server qua chứng chỉ) khỏi bên thứ ba trên đường đi. Nó không sửa lỗi ứng dụng (SQL injection, XSS, thiếu kiểm quyền), không làm trang web 'đáng tin', và dữ liệu vẫn ở dạng rõ tại hai đầu cuối.

## Hook dự kiến
Ổ khoá trên trình duyệt chỉ cho biết đường truyền được bảo vệ, không cho biết trang web an toàn.

## Khán giả
Sinh viên IT và dev mới đi làm; người quan tâm công nghệ.

## Khẳng định dự kiến (cần researcher kiểm chứng bằng nguồn hạng A/B)
1. HTTPS là HTTP chạy trên TLS (RFC 9110 mục về https URI; RFC 8446 TLS 1.3; MDN).
2. TLS cung cấp mã hoá, toàn vẹn và xác thực server bằng chứng chỉ trên đường truyền (RFC 8446 mục 1; MDN).
3. HTTPS không ngăn lỗi ở tầng ứng dụng: SQL injection, XSS, CSRF, thiếu kiểm quyền vẫn xảy ra qua kết nối HTTPS (OWASP; liên hệ SEC-01..04).
4. Chứng chỉ hợp lệ chỉ xác nhận tên miền thuộc về bên giữ chứng chỉ, không đảm bảo nội dung/chủ site lương thiện (MDN / CA/B Forum nếu có nguồn).
5. Dữ liệu được giải mã ở hai đầu: server và trình duyệt thấy dạng rõ.
6. Demo an toàn: Python `ssl`/`socket` kết nối tới một host công khai ổn định chỉ để in phiên bản TLS và chủ thể chứng chỉ (không cần mạng nếu dùng local self-signed), hoặc sơ đồ không code; KHÔNG hướng dẫn chặn/giải mã lưu lượng người khác.

## Ngoài phạm vi
Chi tiết handshake, cipher suite, HSTS, certificate pinning, Let's Encrypt/ACME, tấn công MITM chi tiết.

## Code ví dụ
Python 3 stdlib `ssl` + `socket` hoặc `http.client`: kết nối HTTPS, in `version()` và chủ thể chứng chỉ của một host công khai ổn định; ghi rõ ngày chạy. Nếu không có mạng ổn định thì dùng demo local với chứng chỉ tự ký tạo bằng công cụ có sẵn và ghi rõ.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không. Nội dung bảo mật? **có** (chỉ phòng thủ).
- Mọi số liệu/tên tham số/phiên bản phải có ID nguồn; không có nguồn thì bỏ hoặc ghi rõ ví dụ giả định.

## Quy tắc chuỗi (bắt buộc, `series/tech-shorts/style.md`)
- Mở đầu hiện đủ thông tin từ frame đầu (không cận cảnh cắt chữ/số/code). Không chip mã tập. Số viết bằng chữ số trên hình và phụ đề (VO vẫn đọc thành chữ qua `pronunciation.tsv` của tập). Code ví dụ **Python 3**, chạy được, lưu ở `research/code/`.
- Giọng Hải Đăng, outro cố định tự thêm. Chỉ bản vi. Bố cục căn giữa x=540.
- **Chỉ giáo dục & phòng thủ (luật 9).** Không payload nhắm mục tiêu thật, không hướng dẫn tấn công từng bước, không tên công ty/sản phẩm/CVE nếu chưa kiểm chứng.
- Dùng lại nguồn từ `research-library/` (xem `topic-map.md`, tập SEC-01 `topic sql-injection`), nhưng nguồn tài liệu sống phải mở lại.
- **YÊU CẦU CỦA NGƯỜI DÙNG (2026-12-07): từ tiếng Anh chuyên ngành phải được phát âm chuẩn tiếng Anh** (xem mục "Phát âm tiếng Anh" trong `series/tech-shorts/style.md`). Cột VO của script giữ nguyên chữ Latin của thuật ngữ (cookie, token, session, hash, password…), KHÔNG phiên âm kiểu Việt ("cúc ki", "tâu cần"). Từ viết tắt (XSS, CSRF, SQL, JWT…) đọc **tên chữ cái tiếng Anh**. Mọi thuật ngữ tiếng Anh phải có dòng trong `pronunciation.tsv` của tập và được kiểm bằng ASR tiếng Anh (`language="en"`) trên đoạn đọc riêng.
