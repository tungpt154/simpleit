# Brief — Một câu query khiến database quá tải

- **ID:** 2026-113-exp03-mot-cau-query-khien-database-qua-tai
- **Series / tập:** EXP-03 (chuỗi 210 tập — `backlog/ke_hoach_210_video_cong_nghe.md`)
- **Pillar:** EXP
- **Format:** incident-story (Sự cố → Triệu chứng → Nguyên nhân → Bài học)
- **Level:** intermediate
- **Primary language:** vi (chỉ bản vi)
- **Độ dài mục tiêu:** 60–90 s (tối đa 100 s, tính cả outro)
- **Giọng đọc:** VieNeu v3 Turbo, Hải Đăng
- **Style dự kiến (Lemo-Opuscar):** thermal-camera (đề xuất; khác các tập lân cận. motion-producer được đổi nếu STYLE.md không hợp, phải ghi lý do)
- **Topic trong thư viện research:** missing-index

## Ý chính (1 câu)
> Truy vấn lọc theo cột không có index buộc database quét toàn bộ bảng (full scan); khi bảng lớn dần và query được gọi nhiều, tải tăng theo kích thước dữ liệu, còn EXPLAIN cho thấy kế hoạch; thêm index đúng cột đổi full scan thành tra cứu.

## Khán giả
Kỹ sư phần mềm và người quan tâm công nghệ; từng gặp hoặc sắp gặp tình huống này.

## Ví dụ thực tế mở đầu
Một trang chạy nhanh lúc bảng còn ít dòng, nhưng khi dữ liệu lớn dần thì database quá tải (mô phỏng).

## Khẳng định dự kiến (cần researcher kiểm chứng)
1. **Tình huống giả định/tổng hợp**, KHÔNG phải sự kiện có thật; phải ghi rõ trên video ("Tình huống giả định/mô phỏng") và trong publish.md. Không tên công ty, không sự cố có thật.
2. Không có index phù hợp thì engine phải đọc toàn bộ bảng (full/sequential scan); chi phí tăng theo số dòng (nguồn: tài liệu PostgreSQL hoặc SQLite về EXPLAIN/index).
3. `EXPLAIN` / `EXPLAIN QUERY PLAN` cho thấy full scan so với dùng index; index có chi phí ghi và dung lượng (nêu đúng sắc thái).
4. Đo trước–sau bằng mô phỏng có thật; index không phải lúc nào cũng được dùng (ví dụ hàm bọc cột, selectivity thấp) — chỉ nêu nếu có nguồn.
5. Chủ đề B-tree đã có ở ALG-17; không giải thích sâu ở đây.
N. Mọi con số trên màn hình là của **mô phỏng/ví dụ** do chính tập chạy, ghi rõ "mô phỏng"; không nêu số liệu như đo thực. Số nào lấy từ tài liệu thì có ID nguồn.

## Ngoài phạm vi
Các chủ đề có tập riêng trong kế hoạch; tên công ty/sự cố thật.

## Code ví dụ
Python 3 + sqlite3 (có sẵn): tạo bảng N dòng, chạy cùng query không index và có index, in `EXPLAIN QUERY PLAN` và số dòng/thời gian (dùng đếm thao tác hoặc thời gian đo, ghi môi trường). Số trên hình lấy từ output; ưu tiên số xác định (số dòng được quét) hơn thời gian.

## Quy tắc chuỗi (bắt buộc, `series/tech-shorts/style.md`, `series/tech-shorts/production-lemo.md`)
- Mở đầu hiện đủ thông tin từ frame đầu (không cận cảnh cắt chữ/số/code). Không chip mã tập. Số viết bằng chữ số trên hình và phụ đề (VO đọc thành chữ qua `pronunciation.tsv` của tập). Code ví dụ **Python 3** (SQL/shell giữ nguyên bên trong nếu chủ đề cần), chạy được, lưu ở `research/code/`.
- Thuật ngữ tiếng Anh đọc đúng tiếng Anh (en_check.py), mọi thuật ngữ vào `pronunciation.tsv` và danh sách nghe của publish.md.
- Giọng Hải Đăng, outro cố định tự thêm. Chưa có bản tiếng Anh. Bố cục căn giữa x=540.
- Dùng lại nguồn từ `research-library/` (xem `topic-map.md`), nhưng nguồn tài liệu sống phải mở lại.
