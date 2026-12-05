# Brief — Gọi API không có timeout nguy hiểm thế nào?

- **ID:** 2026-064-swe01-goi-api-khong-co-timeout
- **Series / tập:** SWE-01 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** SWE
- **Format:** code-in-60s (before/after)
- **Level:** beginner
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–90 s (tối đa 100 s, tính cả outro)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style dự kiến (Lemo-Opuscar):** dark-keynote (phần tử sống: vòng quay chờ không bao giờ xong; con số thời gian chờ chạy mãi)
- **Topic trong thư viện research:** timeout (có research liên quan ở ds05)

## Ý chính (1 câu)
> Một request không đặt timeout có thể chờ vô hạn; chờ lâu giữ luồng/kết nối và có thể làm cạn tài nguyên, nên mọi lời gọi mạng cần timeout rõ ràng.

## Khán giả
Dev mới đi làm viết `requests.get(url)`.

## Ví dụ thực tế mở đầu
Chương trình treo im lặng vì `requests.get` không có timeout (demo với server cục bộ không bao giờ trả lời).

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. Tài liệu `requests` khuyên đặt timeout cho gần như mọi request; không đặt thì chương trình có thể treo vô hạn (kiểm tra nguyên văn trong tài liệu).
2. Tham số `timeout` của `requests` là (connect, read); **không** phải giới hạn tổng thời gian của cả request (nuance quan trọng, kiểm trong tài liệu).
3. Chờ không giới hạn giữ luồng/kết nối; khi nhiều request cùng chờ thì cạn tài nguyên, có thể gây lỗi dây chuyền (nguồn khái niệm: Google SRE / AWS Builders' Library; tập EXP-02/EXP-01 sẽ kể chuyện).
4. Chọn giá trị timeout: không có con số "chuẩn"; phụ thuộc dịch vụ (đừng đưa số cụ thể như khuyến nghị).

## Ngoài phạm vi
Retry/backoff (SWE-11), circuit breaker, async, giá trị timeout "chuẩn".

## Code ví dụ
Python: server socket cục bộ chấp nhận kết nối nhưng không trả lời; `requests.get(url)` (không timeout, cho chạy bằng thread/`subprocess` có giới hạn để demo không treo thật) vs `timeout=(3, 5)` ném `Timeout`; số giây tự đo, ghi môi trường.

## Quy tắc chuỗi (bắt buộc, `series/tech-shorts/style.md`)
- Mở đầu hiện đủ thông tin từ frame đầu (không cận cảnh cắt chữ/số/code). Không chip mã tập. Số viết bằng chữ số trên hình và phụ đề (VO vẫn đọc thành chữ qua `pronunciation.tsv` của tập). Code ví dụ **Python 3**, chạy được, lưu ở `research/code/`.
- Giọng Hải Đăng, outro cố định tự thêm. Tập này **chưa có** bản tiếng Anh. Bố cục căn giữa x=540.
- Dùng lại nguồn từ `research-library/` (xem `topic-map.md`), nhưng nguồn tài liệu sống phải mở lại.
