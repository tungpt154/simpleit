# Sources — 2026-084-alg17-vi-sao-database-dung-b-tree

Thư viện: chưa có topic `b-tree` trước tập này (topic-map ghi `b-tree`, chưa nghiên cứu). Mọi trang dưới đây được mở và đọc ngày 2026-12-06.

**Phiên bản:** PostgreSQL docs trang "current" lúc truy cập là **PostgreSQL 19** (trang tự ghi 19.0); MySQL Reference Manual **8.4**; SQLite file format doc (trang `fileformat2.html`, không ghi số phiên bản); Python 3.9.6 cho code.

| ID | Hạng | Tiêu đề | URL | Truy cập | Hỗ trợ khẳng định |
|----|------|---------|-----|----------|-------------------|
| S1 | A | PostgreSQL 19 Docs — 11.2 Index Types | https://www.postgresql.org/docs/current/indexes-types.html | 2026-12-06 | "By default, the CREATE INDEX command creates B-tree indexes"; B-tree xử lý equality và range trên dữ liệu sắp xếp được (`< <= = >= >`, `BETWEEN`, `IN`, `IS NULL`); có thể lấy dữ liệu theo thứ tự ("not always faster than a simple scan and sort"); Hash index "can only handle simple equality comparisons" |
| S2 | A | PostgreSQL 19 Docs — 65.1 B-Tree Indexes (Introduction, B-Tree Structure) | https://www.postgresql.org/docs/current/btree.html | 2026-12-06 | "standard btree (multi-way balanced tree)"; nhiều tầng, mỗi tầng là danh sách liên kết đôi các trang; leaf page trỏ tới dòng bảng, internal page trỏ xuống tầng dưới; "typically, over 99% of all pages are leaf pages"; page split lan lên, root split thêm 1 tầng; entry không quá ~1/3 trang. Trang KHÔNG nói "B+tree", không nêu fan-out/chiều cao |
| S3 | A | MySQL 8.4 Reference Manual — 17.6.2.2 / physical structure of an InnoDB index | https://dev.mysql.com/doc/refman/8.4/en/innodb-physical-structure.html | 2026-12-06 | "With the exception of spatial indexes, InnoDB indexes are B-tree data structures"; index record nằm ở leaf page; page mặc định 16KB (`innodb_page_size`); clustered index chèn tuần tự → trang ~15/16 đầy, chèn ngẫu nhiên → 1/2 đến 15/16 |
| S4 | A | MySQL 8.4 Reference Manual — 17.6.2.1 Clustered and Secondary Indexes | https://dev.mysql.com/doc/refman/8.4/en/innodb-index-types.html | 2026-12-06 | Clustered index lưu dữ liệu dòng, thường trùng primary key; secondary index chứa cột primary key để tra clustered index |
| S5 | A | MySQL 8.4 Reference Manual — Comparison of B-Tree and Hash Indexes | https://dev.mysql.com/doc/refman/8.4/en/index-btree-hash.html | 2026-12-06 | B-tree dùng được với `= > >= < <= BETWEEN` và `LIKE 'abc%'` (hằng không bắt đầu bằng wildcard); hash chỉ so sánh bằng, không dùng cho range/ORDER BY; B-tree dùng được leftmost prefix của khoá. Trang không liệt kê engine nào dùng B-tree |
| S6 | A | SQLite — Database File Format, mục 1.2 Pages và 1.6 B-tree Pages | https://www.sqlite.org/fileformat2.html | 2026-12-06 | Page size là luỹ thừa 2 từ 512 đến 65536; mỗi rowid table có một table b-tree, mỗi index có một index b-tree (WITHOUT ROWID table dùng index b-tree; virtual table không có b-tree); interior page chứa K khoá + K+1 con trỏ trang con; table b-tree lưu toàn bộ dữ liệu ở leaf, index b-tree chỉ lưu khoá; trang dùng thuật ngữ "b-tree", KHÔNG nói "B+tree"; "page-oriented storage devices" |
| S7 | A | PostgreSQL 19 Docs — 65.6 Database Page Layout (storage-page-layout) | https://www.postgresql.org/docs/current/storage-page-layout.html | 2026-12-06 | Bảng và index lưu thành mảng trang cố định, "usually 8 kB" (có thể đổi lúc biên dịch) |
| E1 | A (tự chạy) | `research/code/btree_levels.py` + `output.txt` | (nội bộ) | 2026-12-06 | Số tầng cây cân bằng đầy theo fan-out giả định: N=1.000.000: nhị phân 20, F=100 → 3, F=500 → 3; N=1.000.000.000: nhị phân 30, F=100 → 5, F=500 → 4 |

## Đã thử nhưng không đọc được
- Bayer & McCreight 1972 (Acta Informatica, doi 10.1007/BF00288683): Springer chuyển hướng đăng nhập, không đọc được. Comer 1979 "The Ubiquitous B-Tree" (ACM): 403. Vì vậy **không** ghi năm/tác giả phát minh làm khẳng định đã kiểm chứng.
- PostgreSQL `btree-implementation.html`: 404.
