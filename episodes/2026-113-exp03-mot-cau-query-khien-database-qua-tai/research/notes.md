# Notes — EXP-03: Một câu query khiến database quá tải

Tình huống GIẢ ĐỊNH/mô phỏng. Không tên công ty, không sự cố thật. Mọi con số trên hình lấy từ E1 và ghi "mô phỏng".

## Ví dụ mở đầu (giả định)
Một trang "đơn hàng của khách" (query `WHERE customer_id = ?`) chạy nhanh khi bảng nhỏ. Dữ liệu lớn dần, cùng query được gọi nhiều lần → mỗi lần phải quét cả bảng. Cách kể theo mô phỏng E1, không dùng số thời gian như "sự cố đã xảy ra".

## Ý chính và nguồn
1. Không có index phù hợp thì database phải quét cả bảng từng dòng (PostgreSQL: scan the entire table, row by row [S3]; SQLite: "SCAN" = full-table scan [S1]). Có index thì chỉ tìm đúng phần cần ("walk a few levels deep into a search tree" [S3]; "SEARCH" = chỉ một tập con dòng được duyệt [S1]). Cây tìm kiếm = B-tree, xem ALG-17, không giải thích ở đây.
2. `EXPLAIN` cho thấy kế hoạch [S4]; SQLite: `EXPLAIN QUERY PLAN` ra `SCAN orders` trước, `SEARCH orders USING INDEX idx_orders_customer (customer_id=?)` sau [S1, E1].
3. Mô phỏng E1 (SQLite 3.54.0, dữ liệu giả, số bước VM xác định): cùng query, không index / có index:
   - 1.000 dòng: 3.032 / 53 bước
   - 10.000 dòng: 30.041 / 71
   - 100.000 dòng: 300.050 / 89
   - 1.000.000 dòng: 3.000.044 / 77
   Không index: bước tăng ~tuyến tính theo N (xấp xỉ 3 bước/dòng); có index: gần như phẳng (vài chục bước). Kết quả hai cách giống nhau (assert trong code). Thời gian tham khảo (phụ thuộc máy, không nêu như benchmark): 1.000.000 dòng ~25,7 ms vs ~0,007 ms.
   - Cẩn thận: "VM steps" là lệnh bytecode của SQLite, không phải số dòng. Muốn nói "quét N dòng" thì dựa vào định nghĩa SCAN [S1] (N là kích thước bảng đã biết), không dùng 3×N như "số dòng".
4. Sắc thái chi phí: index phải đồng bộ khi ghi, "adds overhead" [S3]; index ít dùng nên bỏ [S3]. E1 (một lần chạy, 100.000 dòng): insert 39 → 74 ms; file 3.324 → 4.472 KiB. Chỉ dùng định tính, không nêu "chậm gấp đôi" như quy luật.
5. Index không phải lúc nào cũng được dùng:
   - SQLite: `LIKE` với wildcard đầu không dùng index [S2]; E1: `lower(email)=?` và `email LIKE '%…'` với index thường → vẫn `SCAN` (kể cả "USING COVERING INDEX", vì SCAN vẫn duyệt mọi dòng [S1]); tạo index biểu thức `lower(email)` → `SEARCH` [S2 (indexed expression), S5 (PostgreSQL), E1].
   - Planner có thể chọn full scan nếu index không đủ chọn lọc (SQLite [S2] mục 4.2/6 nói trong ngữ cảnh OR/skip-scan); PostgreSQL ví dụ bảng nhỏ và `unique1 < 7000` vẫn Seq Scan [S4]. Nói "planner so sánh chi phí ước tính nên đôi khi bỏ qua index" là an toàn; không khẳng định ngưỡng %.
   - Thống kê cũ có thể làm planner sai: SQLite khuyên chạy `ANALYZE` sau thay đổi lớn [S2].

## Hiểu lầm / sắc thái cho scriptwriter
- "Thêm index là xong, luôn nhanh hơn": sai. Index tốn ghi và dung lượng [S3]; phải đúng cột và đúng dạng điều kiện [S2].
- Index trên cột không đảm bảo được dùng khi cột bị bọc hàm/biểu thức (xem E1) — chỉ nói với ví dụ SQLite đã chạy; engine khác có thể khác.
- Bảng nhỏ: full scan là bình thường và có thể là lựa chọn tốt (PostgreSQL docs [S4]; E1 N=1.000 chỉ 3.032 bước). Vấn đề là khi N lớn dần.
- `SEARCH` không phải "tức thời": vẫn có chi phí (tra index rồi tra bảng, 2 lần binary search [S2]).
- Plan output của SQLite có thể đổi giữa bản [S1]; script ghi "SQLite 3.54".
- Fix thật trong production (CREATE INDEX trên bảng lớn có khoá/ảnh hưởng ghi, CONCURRENTLY…) KHÔNG có nguồn đã đọc ở đây → không nói.

## Không tìm được nguồn
Xem mục cuối của `sources.md`.

## Gợi ý khung (cho scriptwriter, không bắt buộc)
Hook: bảng lớn dần, cùng query tốn bước tăng gấp 10 theo N (mô phỏng) → EXPLAIN SCAN → thêm index → SEARCH → lưu ý: index không miễn phí và không lúc nào cũng được dùng. Nhớ ghi "Tình huống giả định/mô phỏng" trên video và trong publish.md. Thuật ngữ cho pronunciation.tsv: query, index, full scan, EXPLAIN, SQLite, database, B-tree, planner.
