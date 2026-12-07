# b-tree — Vì sao database dùng B-tree cho index

- **Tập dùng:** ALG-17 (`2026-084`) · **Cập nhật:** 2026-12-06 · **Trạng thái:** research xong; FACT-CHECK GATE của tập đã `passed` (2026-12-06, fact-checker độc lập — xem `fact-check.md` của tập). Gate kiểm các khẳng định dùng trong tập, không phải mọi dòng trong file này; dùng lại vẫn theo quy tắc ở README.
- **Một câu:** B-tree là cây nhiều nhánh cân bằng, mỗi nút là một trang đĩa, nên rất thấp (vài tầng cho hàng triệu/tỉ khoá), hỗ trợ equality, range và thứ tự; nhiều database phổ biến dùng nó cho index.

## Khẳng định (chờ fact-check)

| # | Khẳng định | Nguồn | Hạng | Truy cập | Từ tập |
|---|---|---|---|---|---|
| K1 | PostgreSQL: `CREATE INDEX` mặc định tạo B-tree; B-tree xử lý equality/range (`< <= = >= >`, BETWEEN, IN, IS NULL); lấy theo thứ tự được; hash chỉ equality | https://www.postgresql.org/docs/current/indexes-types.html (PG 19) | A | 2026-12-06 | alg17 S1 |
| K2 | PostgreSQL btree = "multi-way balanced tree"; mỗi tầng là danh sách liên kết đôi; leaf trỏ tới dòng bảng; >99% trang là leaf; page split lan lên, root split thêm tầng; không nêu "B+tree", fan-out | https://www.postgresql.org/docs/current/btree.html | A | 2026-12-06 | alg17 S2 |
| K3 | InnoDB (MySQL 8.4): trừ spatial (R-tree), mọi index là B-tree; trang mặc định 16KB; trang 1/2 đến 15/16 đầy; clustered index chứa dòng, secondary chứa primary key | https://dev.mysql.com/doc/refman/8.4/en/innodb-physical-structure.html ; .../innodb-index-types.html | A | 2026-12-06 | alg17 S3, S4 |
| K4 | MySQL: B-tree dùng với `= > >= < <= BETWEEN`, LIKE prefix hằng; hash chỉ bằng, không range/ORDER BY | https://dev.mysql.com/doc/refman/8.4/en/index-btree-hash.html | A | 2026-12-06 | alg17 S5 |
| K5 | SQLite: mỗi table/index là một b-tree; interior K khoá + K+1 con trỏ; table b-tree lưu data ở lá, index b-tree chỉ khoá; page size 512-65536 (luỹ thừa 2); dùng chữ "b-tree" | https://www.sqlite.org/fileformat2.html | A | 2026-12-06 | alg17 S6 |
| K6 | PostgreSQL trang thường 8 kB (đổi được lúc build) | https://www.postgresql.org/docs/current/storage-page-layout.html | A | 2026-12-06 | alg17 S7 |
| K7 | Tự chạy (fan-out GIẢ ĐỊNH, cây đầy): 1e6 khoá: nhị phân 20 tầng, F=100 → 3, F=500 → 3; 1e9: 30 / 5 / 4; 8192/16 = 512 → 4 tầng | `episodes/2026-084-alg17-vi-sao-database-dung-b-tree/research/code/btree_levels.py` + `output.txt` | A (tự chạy) | 2026-12-06 | alg17 E1 |

## Sắc thái
- Cây thật không đầy (1/2–15/16), khoá dài giảm fan-out: tầng thực ≥ tính toán lý tưởng; fan-out là giả định, không phải của sản phẩm.
- Không nói "B+tree" như sự thật về engine cụ thể; docs PG/SQLite đọc được không dùng chữ này.
- Không nói "N lần đọc đĩa": cache/buffer pool.
- Hash/R-tree vẫn tồn tại cho nhu cầu riêng.

## Không được nói (không có nguồn)
- Người/năm phát minh, nghĩa chữ "B"; chiều cao thật của index production; benchmark; LSM; Oracle/SQL Server/MongoDB; engine nào là B+tree; số khoá min/max mỗi nút.

## Code dùng lại
`episodes/2026-084-alg17-vi-sao-database-dung-b-tree/research/code/btree_levels.py` (Python 3.9.6).
