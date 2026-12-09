# Sources — 2026-113-exp03-mot-cau-query-khien-database-qua-tai

Tài liệu sống, mở và đọc ngày 2026-12-09. Topic thư viện `missing-index` chưa có file; chỉ lấy ý B-tree từ `topics/b-tree.md` (ALG-17), không giải thích lại.

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A | SQLite — EXPLAIN QUERY PLAN | https://www.sqlite.org/eqp.html | 2026-12-09 | "SCAN" dùng cho full-table scan; "SEARCH" nghĩa là chỉ một tập con dòng được duyệt. Không index: `SCAN t1`; sau `CREATE INDEX i1 ON t1(a)`: `SEARCH t1 USING INDEX i1 (a=?)`. Lưu ý: `SCAN ... USING INDEX` vẫn duyệt mọi dòng; định dạng output có thể đổi giữa bản phát hành |
| S2 | A | SQLite — The SQLite Query Optimizer Overview | https://www.sqlite.org/optoverview.html | 2026-12-09 | Dạng điều kiện dùng được index (`=`, `IN`, `<`, `IS`, `LIKE`…); LIKE có wildcard đầu thì không tối ưu bằng index; index biểu thức ("indexed expression") hoạt động như cột; planner ước tính khối lượng công việc và chọn phương án ít nhất, đôi khi chọn full-table scan khi index không đủ selective; tra cứu qua index = 2 lần binary search (index rồi bảng); cần chạy `ANALYZE` để thống kê cập nhật |
| S3 | A | PostgreSQL 19 Docs — 11.1 Indexes: Introduction | https://www.postgresql.org/docs/current/indexes-intro.html | 2026-12-09 | Không có index thì hệ thống phải quét cả bảng từng dòng để tìm dòng khớp; có index thì chỉ đi vài tầng cây tìm kiếm; index phải đồng bộ với bảng nên "adds overhead to data manipulation operations"; index ít/không dùng nên bỏ |
| S4 | A | PostgreSQL 19 Docs — 14.1 Using EXPLAIN | https://www.postgresql.org/docs/current/using-explain.html | 2026-12-09 | `EXPLAIN` cho xem query plan; Seq Scan = quét tuần tự; có các loại scan node (sequential, index, bitmap index); đơn vị cost là tuỳ ý (quy ước theo đọc trang đĩa); bảng nhỏ thì planner không đọc index; ví dụ `unique1 < 7000` vẫn Seq Scan dù có index (docs không nêu lý do tường minh) |
| S5 | A | PostgreSQL 19 Docs — 11.7 Indexes on Expressions | https://www.postgresql.org/docs/current/indexes-expressional.html | 2026-12-09 | `WHERE lower(col1) = 'value'` dùng được index nếu định nghĩa trên `lower(col1)`; index biểu thức tốn chi phí duy trì ("relatively expensive to maintain") |
| E1 | A (tự chạy) | `research/code/missing_index_demo.py` + `output.txt` | (local) | 2026-12-09 | Mọi số mô phỏng: SQLite 3.54.0, Python 3.9.6; xem README trong thư mục code |

Phiên bản: SQLite 3.54.0 (chạy thật); PostgreSQL docs bản 19 ("current") ngày 2026-12-09. Ví dụ code chỉ chạy trên SQLite.

## Không tìm được nguồn (phải bỏ khỏi script)
- Sự cố thật/postmortem công khai: không dùng (brief yêu cầu tình huống giả định; không tên công ty). Không research case study.
- "Query chậm gây quá tải tuyến tính/chính xác theo N" cho DB nói chung: docs không nêu công thức; chỉ nói "scan whole table" (S3) và đo của E1 trên SQLite. Không phát biểu "O(N)" cho PostgreSQL như trích docs; với SQLite, S2 chỉ nêu full scan là O(N) trong ngữ cảnh automatic index (mục 14), có thể nói "tăng theo số dòng" thay vì dẫn O(N).
- "Index lookup là O(log N)" chung chung: S2 chỉ nói binary search; B-tree xem ALG-17 (`topics/b-tree.md`).
- PostgreSQL docs không nói tường minh "planner chọn Seq Scan vì nhiều dòng trả về" và không nói index thường không giúp `lower(col)` (chỉ nói index biểu thức giúp được). Chỉ khẳng định điều này ở mức SQLite theo E1 và S2 (LIKE wildcard đầu).
- Tỉ lệ cụ thể "index làm ghi chậm X lần / tốn Y% dung lượng": không có nguồn; chỉ E1 (một lần chạy) và S3 (định tính).
- Số liệu quy mô thật (CPU %, QPS, thời gian outage): không có nguồn → dùng giả định, ghi "mô phỏng".
