# Brief — JWT có thực sự an toàn?

- **ID:** 2026-093-sec07-jwt-co-thuc-su-an-toan
- **Series / tập:** SEC-07 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`, Chặng 1 SEC; quy trình `series/tech-shorts/production-lemo.md`)
- **Pillar:** SEC
- **Format:** code-in-60s / explainer có code Python
- **Level:** beginner
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–90 s (lời đọc ≤ 82 s, tổng cả outro ≤ 88 s, tối đa 100 s)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style Lemo ứng viên:** `security-xray` (chọn sau script; được đổi nếu STYLE.md không hợp, ghi lý do trong TREATMENT; phải khác mọi style đã dùng trong chuỗi — liệt kê ở brief ALG-20 và SEC-01 — và khác nhau giữa SEC-02..10 (kể cả SEC-02..06: halftone-dossier, spy-titles, briefing-board, visual-investigation, glass-product))
- **Topic research-library:** `jwt`

## Ý chính (1 câu) — backlog, CHƯA phải sự thật đã xác nhận
> JWT không tự động an toàn: payload chỉ được mã hoá base64url (ai cũng đọc được), tính toàn vẹn nhờ signature. Server phải xác minh signature bằng thuật toán/khoá mong đợi (không tin header của token), kiểm claim như exp, iss, aud, và đặt thời hạn hợp lý; không để dữ liệu nhạy cảm trong payload.

## Hook dự kiến
Một JWT trông như chuỗi bí ẩn, nhưng ai cầm nó cũng đọc được nội dung bên trong.

## Khán giả
Sinh viên IT và dev mới đi làm; người quan tâm công nghệ.

## Khẳng định dự kiến (cần researcher kiểm chứng bằng nguồn hạng A/B)
1. JWT gồm ba phần header.payload.signature mã hoá base64url; payload với JWS thông thường KHÔNG được mã hoá, chỉ được ký (RFC 7519, RFC 7515; jwt.io chỉ làm tham khảo, ưu tiên RFC).
2. Xác minh signature trước khi tin claim; thuật toán phải do server quyết định, không tin tuyệt đối trường `alg` của token (RFC 8725 JWT Best Current Practices).
3. Kiểm claim `exp`, và `iss`/`aud` khi áp dụng (RFC 7519 mục 4.1, RFC 8725).
4. Không đặt dữ liệu nhạy cảm vào payload của JWT chỉ ký (RFC 8725 / OWASP JWT Cheat Sheet).
5. Token đã phát hành khó thu hồi sớm nếu server không lưu trạng thái: chỉ nêu nếu có nguồn (OWASP), nói thận trọng.
6. Demo an toàn: Python stdlib (base64, json, hmac, hashlib) tự tạo và kiểm HS256 với khoá GIẢ; cho thấy đổi payload làm signature sai; KHÔNG hướng dẫn tạo token giả để vượt xác thực, KHÔNG demo alg=none khai thác. Thư viện bên thứ ba (PyJWT) chỉ nêu nếu đã kiểm API.

## Ngoài phạm vi
OAuth/OIDC, JWK/JWE chi tiết, refresh token, so sánh session vs JWT, tấn công cụ thể, thư viện cụ thể có CVE.

## Code ví dụ
Python 3 stdlib: encode HS256 token với khoá giả `demo-secret` và verify bằng `hmac.compare_digest`; in payload đọc được chỉ bằng base64 decode; sửa 1 ký tự payload → verify False; kiểm exp. Output thật, assert.

## Ràng buộc
- Nội dung kinh nghiệm cần ẩn danh? không. Nội dung bảo mật? **có** (chỉ phòng thủ).
- Mọi số liệu/tên tham số/phiên bản phải có ID nguồn; không có nguồn thì bỏ hoặc ghi rõ ví dụ giả định.

## Quy tắc chuỗi (bắt buộc, `series/tech-shorts/style.md`)
- Mở đầu hiện đủ thông tin từ frame đầu (không cận cảnh cắt chữ/số/code). Không chip mã tập. Số viết bằng chữ số trên hình và phụ đề (VO vẫn đọc thành chữ qua `pronunciation.tsv` của tập). Code ví dụ **Python 3**, chạy được, lưu ở `research/code/`.
- Giọng Hải Đăng, outro cố định tự thêm. Chỉ bản vi. Bố cục căn giữa x=540.
- **Chỉ giáo dục & phòng thủ (luật 9).** Không payload nhắm mục tiêu thật, không hướng dẫn tấn công từng bước, không tên công ty/sản phẩm/CVE nếu chưa kiểm chứng.
- Dùng lại nguồn từ `research-library/` (xem `topic-map.md`, tập SEC-01 `topic sql-injection`), nhưng nguồn tài liệu sống phải mở lại.
- **YÊU CẦU CỦA NGƯỜI DÙNG (2026-12-07): từ tiếng Anh chuyên ngành phải được phát âm chuẩn tiếng Anh** (xem mục "Phát âm tiếng Anh" trong `series/tech-shorts/style.md`). Cột VO của script giữ nguyên chữ Latin của thuật ngữ (cookie, token, session, hash, password…), KHÔNG phiên âm kiểu Việt ("cúc ki", "tâu cần"). Từ viết tắt (XSS, CSRF, SQL, JWT…) đọc **tên chữ cái tiếng Anh**. Mọi thuật ngữ tiếng Anh phải có dòng trong `pronunciation.tsv` của tập và được kiểm bằng ASR tiếng Anh (`language="en"`) trên đoạn đọc riêng.
