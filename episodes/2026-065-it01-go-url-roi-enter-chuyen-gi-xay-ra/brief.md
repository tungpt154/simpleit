# Brief — Gõ URL rồi Enter: chuyện gì xảy ra?

- **ID:** 2026-065-it01-go-url-roi-enter-chuyen-gi-xay-ra
- **Series / tập:** IT-01 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** IT
- **Format:** explainer (luồng nhiều bước)
- **Level:** beginner
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–90 s (tối đa 100 s, tính cả outro)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style dự kiến (Lemo-Opuscar):** game-show (mỗi bước là một vòng có thẻ: DNS → kết nối TCP → TLS → HTTP → hiển thị)
- **Topic trong thư viện research:** url-to-page (có research liên quan ở ds31, ds33)

## Ý chính (1 câu)
> Từ URL tới trang hiển thị là chuỗi bước: tách URL, hỏi DNS lấy địa chỉ, mở kết nối TCP, (nếu https) bắt tay TLS, gửi HTTP request nhận response, trình duyệt phân tích và vẽ trang.

## Khán giả
Sinh viên IT / dev mới; chuẩn bị phỏng vấn.

## Ví dụ thực tế mở đầu
Bạn gõ một URL và nhấn Enter: trước khi thấy chữ nào, có ít nhất 4 lần "bắt tay" trên mạng.

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. URL gồm scheme, host, path... (RFC 3986).
2. DNS đổi tên miền thành địa chỉ IP (RFC 1034/1035).
3. TCP mở kết nối bằng bắt tay ba bước (RFC 9293).
4. https dùng TLS để mã hoá phiên HTTP (phiên bản TLS hiện hành: kiểm số RFC cho đúng).
5. HTTP request/response (RFC 9110); trình duyệt phân tích HTML và hiển thị (WHATWG/MDN, hạng A/B).
6. Nuance cần nói đúng: thực tế có cache, kết nối tái sử dụng, HTTP/3 chạy trên QUIC (không dùng TCP) → nói "thường", không khẳng định tuyệt đối.
7. Không đưa số mili giây cụ thể trừ khi tự đo hoặc có nguồn.

## Ngoài phạm vi
Chi tiết từng giao thức (IT-02/03/05/28), CDN, proxy, HTTP/2-3 sâu.

## Code ví dụ
Python tuỳ chọn: `socket.getaddrinfo`, mở socket, gửi HTTP/1.1 tối thiểu tới `example.com` (RFC 2606) hoặc server cục bộ để kết quả ổn định; không đưa số đo mạng lên màn hình.

## Quy tắc chuỗi (bắt buộc, `series/tech-shorts/style.md`)
- Mở đầu hiện đủ thông tin từ frame đầu (không cận cảnh cắt chữ/số/code). Không chip mã tập. Số viết bằng chữ số trên hình và phụ đề (VO vẫn đọc thành chữ qua `pronunciation.tsv` của tập). Code ví dụ **Python 3**, chạy được, lưu ở `research/code/`.
- Giọng Hải Đăng, outro cố định tự thêm. Tập này **chưa có** bản tiếng Anh. Bố cục căn giữa x=540.
- Dùng lại nguồn từ `research-library/` (xem `topic-map.md`), nhưng nguồn tài liệu sống phải mở lại.
