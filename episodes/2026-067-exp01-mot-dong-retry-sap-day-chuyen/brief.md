# Brief — Một dòng retry khiến hệ thống sập dây chuyền

- **ID:** 2026-067-exp01-mot-dong-retry-sap-day-chuyen
- **Series / tập:** EXP-01 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** EXP
- **Format:** incident-story (Sự cố → Triệu chứng → Nguyên nhân → Bài học)
- **Level:** intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–90 s (tối đa 100 s, tính cả outro)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style dự kiến (Lemo-Opuscar):** dark-keynote (UI sinh ra không giới hạn: số request tăng dần; đóng băng; bài học)
- **Topic trong thư viện research:** retry-storm (có research liên quan ở ds06, ds08)

## Ý chính (1 câu)
> Retry không giới hạn nhân lưu lượng lên một dịch vụ đang lỗi, làm nó khó hồi phục; retry cần giới hạn số lần, giãn cách (backoff + jitter) và đi kèm timeout.

## Khán giả
Dev đã viết vòng lặp retry; muốn hiểu vì sao retry có thể làm sự cố tệ hơn.

## Ví dụ thực tế mở đầu
Một dịch vụ chỉ lỗi vài giây, nhưng lưu lượng gấp nhiều lần bình thường kéo dài hàng phút (mô phỏng).

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. **Tình huống giả định/tổng hợp**, KHÔNG phải sự kiện có thật; phải ghi rõ trên video (publish-notes: dòng EXP).
2. Cơ chế: mỗi client thử lại k lần khi lỗi thì tải đưa vào dịch vụ lỗi có thể lên tới (k+1) lần (suy ra từ định nghĩa; mô phỏng chứng minh).
3. Retry đồng bộ theo cùng nhịp gây "thundering herd"; backoff + jitter giãn tải (AWS Builders' Library "Timeouts, retries, and backoff with jitter"; Google SRE book về cascading failures).
4. Giới hạn retry (số lần/ngân sách), timeout, và không retry lỗi không thể khắc phục (nguồn).
5. Mọi con số trên màn hình là của **mô phỏng** do chính tập chạy và phải ghi "mô phỏng"; không nêu số liệu như đo thực.

## Ngoài phạm vi
Chi tiết cài đặt backoff (SWE-11), circuit breaker (SYS-15), tên công ty/sự cố thật.

## Code ví dụ
Python: mô phỏng rời rạc xác định (hạt giống cố định): N client, dịch vụ lỗi trong T giây, so retry ngay lập tức / vô hạn vs retry có giới hạn + backoff + jitter; in tải theo giây. Số lấy từ output.

## Quy tắc chuỗi (bắt buộc, `series/tech-shorts/style.md`)
- Mở đầu hiện đủ thông tin từ frame đầu (không cận cảnh cắt chữ/số/code). Không chip mã tập. Số viết bằng chữ số trên hình và phụ đề (VO vẫn đọc thành chữ qua `pronunciation.tsv` của tập). Code ví dụ **Python 3**, chạy được, lưu ở `research/code/`.
- Giọng Hải Đăng, outro cố định tự thêm. Tập này **chưa có** bản tiếng Anh. Bố cục căn giữa x=540.
- Dùng lại nguồn từ `research-library/` (xem `topic-map.md`), nhưng nguồn tài liệu sống phải mở lại.
