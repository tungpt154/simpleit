# Fact-check — 2026-084-alg17-vi-sao-database-dung-b-tree

- **Script đã kiểm:** script.vi.md (v1, 2026-12-06)
- **Người/agent kiểm:** fact-checker (độc lập với người viết)
- **Ngày:** 2026-12-06
- **Kết quả:** **passed** (0 blocker, 0 major, 6 minor, 2 nit). Các minor nên sửa trước storyboard; không chặn gate.

Nguồn đã **tự mở lại** ngày 2026-12-06: S1 (PostgreSQL indexes-types), S2 (PostgreSQL btree.html, trang ghi PostgreSQL 19.0), S3 (MySQL 8.4 innodb-physical-structure), S5 (MySQL 8.4 index-btree-hash), S6 (SQLite fileformat2, mục 1.6), S7 (PostgreSQL storage-page-layout). S4 không dùng trong script nên không mở lại.

## Khẳng định

V = verified, P = partially, U = unsupported, W = wrong.

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức độ | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "1 triệu bản ghi: nhị phân cân bằng 20 tầng; giả định 100 nhánh/nút chỉ 3 tầng" | nhịp 1 | FACT (tính) + ASSUMPTION | E1 | P | **minor m2** | Chạy lại: `1000000 \| 20 \| 3 \| 3` khớp. Có nhãn "giả định" ở VO và hình. Lưu ý đếm biên ở m2. |
| 2 | "PostgreSQL mặc định tạo index B-tree" | nhịp 2 | FACT | S1 | V | — | S1: "By default, the CREATE INDEX command creates B-tree indexes". |
| 3 | "Index của InnoDB trong MySQL, trừ index không gian, cũng là B-tree" | nhịp 2 | FACT | S3 | V | — | S3: "With the exception of spatial indexes, InnoDB indexes are B-tree data structures" (spatial dùng R-tree). |
| 4 | "SQLite cũng vậy" / hình "SQLite: mỗi bảng và mỗi index là một b-tree" | nhịp 2 | FACT | S6 | P | **minor m3** | Câu VO đứng sau câu về "index", nên đọc là "index của SQLite là b-tree": đúng (index b-tree, S6). Không làm mờ nghiêm trọng khác biệt table/index. Nhưng chữ trên hình "mỗi bảng ... là một b-tree" quá rộng: S6 nói một table b-tree cho mỗi **rowid table**; WITHOUT ROWID table dùng index b-tree; virtual table không có b-tree. Xem m3. |
| 5 | Nhãn "một số database phổ biến, không phải tất cả" | nhịp 2 | diễn đạt | — | V | — | Đúng mức, không nói "tất cả". Không dùng "B+tree" ở đâu (đã grep: không có), đúng vì S2/S6 không dùng chữ đó. |
| 6 | "Đó là lý do nhiều database dùng B-tree cho index" | nhịp 2 | FACT (quy kết) | S2, S6 suy luận | P | **minor m1** | Không tài liệu nào nói "vì thế mà chọn". Là suy luận có căn cứ; mạnh vì dùng mạo "lý do" (số ít, duy nhất) và câu đứng ngay trước ba dẫn chứng tên engine, dễ nghe như trích dẫn. Xem m1. |
| 7 | "Database lưu dữ liệu thành các trang kích thước cố định, ví dụ 8 kB ở PostgreSQL" / "thường 8 kB" | nhịp 3 | FACT | S7, S6 | V | — | S7: "Every table and index is stored as an array of pages of a fixed size (usually 8 kB, although a different page size can be selected when compiling the server)". "Ví dụ" + "thường" là đủ. S3 cho thấy InnoDB mặc định 16KB, SQLite 512 đến 65536 B: VO không nói chung "8 kB" cho mọi DB, đúng. |
| 8 | "Có thể hiểu mỗi nút là một trang" | nhịp 3 | giải thích suy luận | S2, S6, S7 | V (có nhãn) | — | S6: interior page chứa K khoá + K+1 con trỏ; S2: leaf/internal page; trang nào cũng là "page". "Có thể hiểu" + nhãn "Giải thích" đạt chuẩn tách sự thật/suy luận. |
| 9 | "Một trang chứa được nhiều khoá, nên mỗi nút có nhiều nhánh" | nhịp 3 | suy luận | S6 | V (suy luận hợp lý) | — | Khớp S6 (K khoá + K+1 con trỏ trên một trang). |
| 10 | "100 mũ 3 là 1 triệu, nên 3 tầng. Nhị phân chỉ có 2 nhánh, cần 20 tầng." | nhịp 4 | FACT (tính) + ASSUMPTION | E1 | P | **minor m2** | `levels(1e6,100)=3`, `ceil_log2(1e6)=20` khớp. Xem m2 về mô hình "F^h >= N". |
| 11 | "Số tầng chính là số trang phải đi qua từ gốc đến lá" | nhịp 4 | FACT (mô hình) | S2, E1 | V (có điều kiện) | nit n1 | Đúng với giả định mỗi nút một trang và không cache (không nói "đọc đĩa", tốt). Câu "chính là" đúng cho mô hình ở nhịp 3 đã nêu; caveat nhịp 6 kế tiếp. Không sai. |
| 12 | Hàng `1000000000 \| 30 \| 5 \| 4`; "1 tỉ khoá, giả định 500 nhánh, B-tree chỉ cần 4 tầng. Nhị phân 30." | nhịp 5 | FACT (tính) + ASSUMPTION | E1 | V | — | Chạy lại: khớp. `500^3 = 1.25e8 < 1e9 <= 500^4`; `2^30 = 1.07e9`. Hình nhấn cột F=500 nhưng bảng còn `5` ở F=100: đã có nhãn "fan-out 100 và 500 là giả định". |
| 13 | "Cây còn tự cân bằng, chỉ cao thêm khi nút gốc đầy, nên chiều cao tăng chậm" | nhịp 5 | FACT + suy luận | S2 | P | **minor m4** | S2: "When the root page finally cannot fit a new downlink, a root page split ... adds a new level". "Multi-way balanced tree" cũng có. Đúng là chỉ root split mới thêm tầng. "Tăng chậm" là suy luận hợp lý nhưng định tính, S2 không nêu tốc độ; không số liệu nào đi kèm. Chấp nhận với chỉnh nhẹ. |
| 14 | "Số này tính cho cây đầy và là giả định ... cây thật có thể nhiều tầng hơn" | nhịp 6 | caveat | S3, S2 | V | — | Caveat đầy đủ, đúng hướng ("có thể", không "chắc"). |
| 15 | "Ở InnoDB, trang đầy từ khoảng một nửa đến 15/16" | nhịp 6 | FACT | S3 | P | **minor m5** | S3: "If index records are inserted in a sequential order ..., the resulting index pages are about 15/16 full. If records are inserted in a random order, the pages are from 1/2 to 15/16 full." Nói về **clustered index** và theo **kiểu chèn**. VO gộp thành "trang đầy từ một nửa đến 15/16" mà bỏ điều kiện; bản thân khoảng giá trị đúng, không gộp sai nguồn khác (chỉ nguồn InnoDB, không áp cho PostgreSQL/SQLite, tốt). Xem m5. |
| 16 | "Khoá dài thì ít nhánh hơn, nên cây thật có thể nhiều tầng hơn" | nhịp 6 | suy luận | S2 (entry ≤ ~1/3 trang), S6 | V (suy luận có nhãn) | — | Hợp lý: trang cố định, khoá dài → ít mục/trang. Có nhãn "giải thích" ở script. "Có thể" giữ đúng độ chắc. |
| 17 | "B-tree giữ khoá theo thứ tự, nên tìm bằng, tìm khoảng và sắp xếp đều dùng được" | nhịp 7 | FACT | S1, S5 | V | — | S1: "equality and range queries on data that can be sorted"; "can also be used to retrieve data in sorted order. This is not always faster than a simple scan and sort"; S5: `= > >= < <= BETWEEN`. "Dùng được" (không "luôn nhanh hơn") đúng mức. "Sắp xếp" = trả dữ liệu theo thứ tự (ORDER BY); xem n2. |
| 18 | "Hash index chỉ so sánh bằng" | nhịp 7 | FACT | S1, S5 | V | — | S1: "such indexes can only handle simple equality comparisons"; S5: không dùng cho range, không tăng tốc ORDER BY. |
| 19 | Tóm lại: "nhiều nhánh, mỗi nút một trang, nên ít trang phải đi qua và hỗ trợ cả tìm khoảng" / hình "mỗi nút một trang → cây thấp" | nhịp 8 | tóm tắt | S1, S2, S6, E1 | P | nit n1 | Ở nhịp 3 nói "có thể hiểu", đến nhịp 8 thành khẳng định trần. Chấp nhận như tóm tắt mô hình đã nêu; nên thêm "trong mô hình này" nếu còn chỗ. |
| 20 | Không OPINION/EXPERIENCE/UNVERIFIED | toàn script | — | — | V | — | Đúng. Không có khuyến nghị chủ quan. |

## Soi các điểm được yêu cầu

1. **"Đó là lý do…"**: quy kết hơi mạnh (m1), không sai nghiêm trọng vì nhịp 3–7 thực sự đưa ra cơ chế (cây thấp theo trang, khoá có thứ tự). Nhưng nguồn chỉ nói *cái gì* (engine dùng B-tree), không nói *vì sao chọn*; "lý do" số ít bỏ qua các lý do khác (khả năng chèn/xoá với cân bằng, range scan, cache). Mức minor vì có nhãn "giải thích" và nhịp 3–7 làm rõ.
2. **"SQLite cũng vậy"**: VO không sai (index b-tree có thật). Hình "mỗi bảng và mỗi index" là chỗ cần chỉnh (m3). Table b-tree lưu dữ liệu ở lá, index b-tree chỉ khoá: video không nói, và không cần.
3. **"Mỗi nút là một trang" + "8 kB"**: gắn nhãn đúng ("Có thể hiểu", "ví dụ", "thường"). Đạt.
4. **Số tầng đầy / fan-out giả định / "chính là"**: số khớp code. "Chính là" đúng trong mô hình, đã chặn bằng nhãn "cây đầy lý tưởng · fan-out giả định" và caveat nhịp 6. Điểm nhỏ m2 (đếm biên).
5. **"Chiều cao tăng chậm"**: chấp nhận (m4).
6. **15/16**: chỉ nguồn InnoDB, không gộp sang engine khác; chỉ thiếu điều kiện clustered/ngẫu nhiên (m5). "Khoá dài ít nhánh hơn": suy luận hợp lý, có nhãn.
7. **Nhịp 7**: đúng. "Sắp xếp" nên hiểu là "lấy dữ liệu theo thứ tự", không phải "mọi sắp xếp nhanh hơn"; script không nói "luôn nhanh hơn".

## Đơn giản hoá

- "Cây nhị phân cân bằng 20 tầng" so với B-tree: so sánh số tầng trong cây đầy lý tưởng, không so tốc độ thực. VO không nói "nhanh hơn X lần". Chấp nhận.
- Mô hình bỏ qua cache, chi phí ghi, chia/hợp nhất trang: ngoài phạm vi, đã ghi trong script ("Bỏ khỏi hình/VO"). Chấp nhận. Không nói "B-tree nhanh cho mọi truy vấn".
- Không dùng "B+tree" (đúng vì nguồn không dùng).

## Code

- File: `research/code/btree_levels.py`, `output.txt`, `README.md` · Python 3.9.6, `python3 -I`, chạy lại 2026-12-06.
- Chạy lại: rc 0, mọi assert qua, in `OK`; output bảng khớp `output.txt` và hình (`1000 | 10 | 2 | 2`, `1000000 | 20 | 3 | 3`, `1000000000 | 30 | 5 | 4`).
- Dòng 4–12 trên hình (hàm `levels`, `ceil_log2`): dòng dài nhất 31 ký tự, ≤ 34 đúng như script nêu. ASCII đạt.
- Đoạn fan-out 8192/16 = 512 trong file code là giả định bổ sung, script đã bỏ khỏi hình/VO, đúng.
- Kiểm thêm tay: `100^3 - 1 = 999.999` (xem m2); `2^20 - 1 = 1.048.575 >= 1e6`; `2^30 - 1 = 1.073.741.823 >= 1e9`.

## Hook & tiêu đề

Hook #1 (20 vs 3 tầng, có nhãn "giả định") được nhịp 3–5 chứng minh bằng code, không clickbait. Tiêu đề "Vì sao nhiều database dùng B-Tree cho index?" có "nhiều", không nói "tất cả"; nội dung trả lời bằng một cơ chế (chiều cao theo trang) và một cơ chế phụ (thứ tự). Nên nói rõ là "một lý do chính" (m1).

## Bảo mật, PII, ẩn danh

- [x] Không PII, credentials, tên công ty/khách hàng. Chỉ tên sản phẩm có docs chính thức.
- [x] Ẩn danh: không áp dụng (không có EXPERIENCE).
- [x] Bảo mật: không áp dụng.

## Lỗi và đề xuất (nguyên văn thay thế)

### Minor
- **m1 — Nhịp 2 "Đó là lý do…".** Thay VO: "Đó là một lý do nhiều database dùng B-tree cho index." (hoặc "Cấu trúc này giúp giải thích vì sao nhiều database dùng B-tree cho index."). Giữ nhãn "giải thích" ở nhịp 2 hoặc ghi "ba tài liệu chỉ nêu các engine dùng B-tree, không nêu lý do chọn".
- **m2 — Nhịp 1/4/5 đếm biên "100^3 = 1 triệu → 3 tầng".** Mô hình `F^h >= N` coi F^h là sức chứa. Nếu đếm chặt (mỗi nút tối đa 99 khoá thì 3 tầng chứa 100^3 − 1 = 999.999 khoá), thì đúng 1.000.000 khoá cần 4 tầng. Hạng mục là mô hình xấp xỉ, nhãn "cây đầy lý tưởng" đã có, nên chỉ minor. Sửa gọn: thêm chữ "xấp xỉ"/"cỡ": nhịp 1 "Tìm 1 khoá trong cỡ 1 triệu bản ghi" hoặc nhãn hình "sức chứa ~ fan-out^số tầng", và README/code ghi rõ mô hình "F^h = sức chứa xấp xỉ". Không cần đổi số 3, 4.
- **m3 — Nhịp 2, thẻ SQLite.** Thay "mỗi bảng và mỗi index là một b-tree" bằng "index và bảng (rowid) đều lưu bằng b-tree" hoặc chỉ "SQLite: index là b-tree". Lý do: S6 có WITHOUT ROWID (dùng index b-tree) và virtual table (không có b-tree). `sources.md` S6 cũng nên sửa "mỗi table/index có một b-tree" cho đúng.
- **m4 — Nhịp 5 "chiều cao tăng chậm".** Giữ, nhưng đổi: "chỉ cao thêm một tầng khi nút gốc đầy" và bỏ "nên chiều cao tăng chậm" hoặc thay "nên thường tăng rất chậm" (cắt cũng ổn, là mục cắt số 2).
- **m5 — Nhịp 6 điều kiện 15/16.** Thay VO: "Ở clustered index của InnoDB, chèn ngẫu nhiên thì trang đầy từ khoảng một nửa đến 15/16." Hình: `InnoDB (clustered, chèn ngẫu nhiên): trang đầy 1/2 đến 15/16`. Nếu thấy dài thì nói "Ở InnoDB, trang không nhất thiết đầy: có thể chỉ đầy từ một nửa." và để số 15/16 trên hình kèm điều kiện.
- **m6 — Nhịp 3 vs S3 (kích thước trang).** Chỉ lưu ý: VO "8 kB ở PostgreSQL" và nhịp 6 nói InnoDB; người xem có thể ngộ nhận 8 kB phổ biến. Nhãn "(PostgreSQL: thường 8 kB)" đã đủ; có thể thêm SourceTag "InnoDB mặc định 16 KB" nếu chỗ. Không bắt buộc.

### Nit
- **n1** — Nhịp 4 "chính là" và nhịp 8 "mỗi nút một trang → cây thấp" là khẳng định trong mô hình; có thể thêm "trong mô hình này".
- **n2** — Nhịp 7: nói "lấy dữ liệu theo thứ tự" thay "sắp xếp" nếu muốn khỏi hiểu là "sort nhanh hơn".

## Delta sau gate (2026-12-06, scriptwriter; chỉ làm mềm/làm rõ, không có khẳng định mới)

| Mã | Thay đổi | Hướng |
|---|---|---|
| m1 | Nhịp 2 VO: "Đó là lý do" thành "Đó là một lý do nhiều database dùng B-tree cho index." | làm mềm |
| m2 | Nhịp 1 VO: "trong 1 triệu" thành "trong cỡ 1 triệu bản ghi". `research/code/README.md` ghi mô hình "F^h >= N, sức chứa xấp xỉ" (và biên 100^3 - 1). Số 3, 4 giữ nguyên | làm mềm/làm rõ |
| m3 | Nhịp 2 thẻ SQLite: "mỗi bảng và mỗi index là một b-tree" thành "SQLite: index là b-tree". Dòng S6 trong `research/sources.md` sửa: rowid table có table b-tree, mỗi index có index b-tree, WITHOUT ROWID/virtual table là ngoại lệ (đúng nội dung S6 đã kiểm) | thu hẹp |
| m4 | Nhịp 5 VO: bỏ "nên chiều cao tăng chậm"; giữ "chỉ cao thêm một tầng khi nút gốc đầy" [S2]. Mục cắt số 2 sửa theo | xoá |
| m5 | Nhịp 6 VO: "Ở clustered index của InnoDB, chèn ngẫu nhiên thì trang đầy từ khoảng một nửa đến 15/16"; hình: "InnoDB (clustered, chèn ngẫu nhiên): trang đầy 1/2 đến 15/16" [S3] | làm rõ điều kiện |
| n1 | Nhịp 4: "Số tầng chính là" thành "Trong mô hình này, số tầng là"; nhịp 8: "Tóm lại, trong mô hình này: ..." | làm mềm |
| n2 | Nhịp 7 VO: "sắp xếp" thành "lấy dữ liệu theo thứ tự" (hình vẫn `ORDER BY`) | làm rõ |
| tts | `pronunciation.tsv`: thêm "clustered", "cỡ 1 triệu" (ear?) | kỹ thuật |

Cụm bị cắt vì độ dài: chưa có (chưa đo `vo.json`).

## Kết luận

Gate: **passed**. Không blocker/major. Scriptwriter nên sửa m1, m3, m5 trước storyboard (ngắn, an toàn). Không có thay đổi nào cần thêm khẳng định mới.

## Delta chữ trên hình (2026-12-06, fact-checker; phim đã dựng)

Đã đối chiếu: bảng "Chữ trên màn hình" trong `storyboard.md`, `video/onscreen.json`, `video/film.js` (mọi chuỗi vẽ), `video/out/cues.json`, `research/code/output.txt`, khung hình `video/out/f/` (0 s, 41 s, 58 s), và mở lại S6 (SQLite fileformat2 mục 1.6: "An interior page contains K keys together with K+1 pointers to child b-tree pages"). Kết quả: **không blocker/major; gate giữ `passed`**. Có 3 minor và 2 nit nên sửa nếu còn dựng lại.

| # | Chữ/hình mới | Vị trí | Verdict | Mức | Ghi chú / đề xuất |
|---|---|---|---|---|---|
| D1 | `1 khối = 1 trang` (chú giải giữa hai tháp) | nhịp 1, 0,0 s | P | minor d1 | Là mô hình ở nhịp 3 ("Có thể hiểu mỗi nút là một trang") nhưng ở nhịp 1 hiện như khẳng định trần, áp cả tháp nhị phân (thực tế database không lưu cây nhị phân mỗi nút một trang; đây là mô hình so sánh). Chấp nhận vì nhịp 4 nói "Trong mô hình này" và nhịp 8 "trong mô hình này". Sửa an toàn: `1 khối ~ 1 trang (mô hình)` hoặc thêm `mô hình` vào dòng ghi chú trên cùng. |
| D2 | `3 tầng` rồi `4 tầng` dưới tháp trái | nhịp 5, 39,3 s đến 42,3 s | V (số) · P (nhãn) | minor d2 | Số đúng: F=500, 1.000.000 → 3 và 1.000.000.000 → 4 khớp `output.txt` (`1000000 \| 20 \| 3 \| 3`, `1000000000 \| 30 \| 5 \| 4`). Vấn đề: tháp không ghi N. Trong lúc VO nói "Với 1 tỉ khoá ... chỉ cần" (khoảng 39,3 đến 42,3 s) hình hiện `3 tầng` trong khi ô sáng của bảng là `4`, người xem có thể hiểu 1 tỉ khoá = 3 tầng. Sửa: thêm nhãn nhỏ dưới tháp (`1.000.000 khoá` rồi `1.000.000.000 khoá`) hoặc chỉ hiện `3 tầng` mờ/đến khi thành `4`; hoặc bắt đầu tháp ở 4 sau "chỉ cần". Không sai số, sai ngữ cảnh. |
| D3 | `tính cho cây đầy · giả định` | nhịp 6, 47,8 s đến cuối nhịp | V | nit d3 | Khớp VO "số này tính cho cây đầy và là giả định". Chữ đứng trơ trọi trên đầu khối InnoDB, không nói "số" nào; khi ở sát dòng `trang đầy 1/2 đến 15/16` có thể bị đọc nhầm là nhãn của dòng đó. Nếu sửa: `số tầng tính cho cây đầy · giả định`. |
| D4 | `K khoá` / `K+1 con trỏ` | nhịp 3 | V | — | S6: "K keys together with K+1 pointers to child b-tree pages". Hình vẽ 5 khoá, 6 trụ (K+1) khớp. Nguồn là SQLite; nhãn là chung cho "một nút = một trang", có nhãn "Giải thích". Chấp nhận. |
| D5a | Số ô khoá trên mỗi trang (1 ô cho tháp nhị phân, 5 ô cho tháp nhiều nhánh) | nhịp 1, 3, 5, 8 | V | nit d5 | 5 ô/trang trong khi chữ nói "100 nhánh"/"500 nhánh": chỉ minh hoạ, và `fan-out` đã có nhãn giả định ngay bên cạnh. Không bị hiểu thành số liệu nếu giữ nhãn; không cần sửa. 1 ô/trang ở tháp nhị phân đúng bản chất (1 khoá, 2 nhánh). |
| D5b | Khay 16 ô đầy dao động rồi 8 (1/2) → 15 (15/16) | nhịp 6, 51,7 s đến 54,8 s | P | **minor d5b** | Điểm kết 8/16 và 15/16 đúng S3; nhãn `InnoDB (clustered, chèn ngẫu nhiên): trang đầy 1/2 đến 15/16` có đủ điều kiện (clustered, chèn ngẫu nhiên). Tuy nhiên hoạt hình dao động qua 3, 6, 5, 9, 7, 11, 9 ô (`film.js` mảng `seq`): 3/16, 5/16, 6/16, 7/16 nằm dưới cận 1/2 của nguồn, đúng lúc nhãn "1/2 đến 15/16" đang hiện. Nguồn không nói trang có thể đầy dưới 1/2 trong trường hợp này, nên hình mâu thuẫn nhãn trong vài giây. Sửa: giới hạn dao động trong 8 đến 15 ô (ví dụ 12, 9, 14, 8, 15), không đi dưới 8. |
| D5c | Khối xám bóng trên tháp phải "có thể nhiều tầng hơn" | nhịp 6, từ 58,3 s | V | nit d5c | Dòng chữ là "có thể", ghost chỉ một tầng, không có số. Chấp nhận. Hai tháp nhỏ không ghi "khoá ngắn/khoá dài" nên người xem tự suy; hiểu được từ VO "khoá dài thì ít nhánh hơn". Có thể đọc "+1 tầng" thành số cụ thể: nếu muốn, làm ghost mờ hơn hoặc nhấp nháy. |
| D6 | Phần chữ còn lại | cả phim | V | — | So từng chuỗi trong `film.js` với bảng "Kịch bản": khớp nguyên văn sau delta (tiêu đề; nhãn hai cột; ba thẻ database, `docs PostgreSQL 19, MySQL 8.4, SQLite`, `một số database phổ biến, không phải tất cả`; `trang cố định (PostgreSQL: thường 8 kB)`; `Giải thích: mỗi nút ~ một trang`; code 9 dòng và bảng từ `output.txt`; `100^3 = 1.000.000 → 3 tầng`; `2^20 ≈ 1.000.000 → 20 tầng`; `cây đầy lý tưởng · fan-out giả định`; `chỉ thêm tầng khi nút gốc đầy`; `fan-out 100 và 500 là giả định, không phải số của sản phẩm nào`; `khoá dài → ít nhánh/nút → có thể nhiều tầng hơn`; `MySQL 8.4 docs`; nhịp 7; nhịp 8; outro cố định). Phụ đề `cues.json` khớp VO sau delta ("cỡ 1 triệu", "Đó là một lý do", "Trong mô hình này"). Không có chữ nào ngoài script ngoài ba chữ MỚI (D1, D2, D3). Không có "B+tree", không tên công ty/PII. |

Lưu ý bên lề: `output.txt` có hai dòng thừa (fan-out 512 từ trang 8192 byte). Không lên hình và script đã bỏ, nên bỏ qua.

Kết luận delta: **passed**. Nên sửa trước khi publish: d5b (hoạt hình dưới 1/2), d2 (nhãn N dưới tháp), d1 (thêm "mô hình"). Hai nit d3, d5c tuỳ chọn.

## Delta chữ trên hình lần 2 (2026-12-06, fact-checker; sau QA + delta lần 1)

Đã đối chiếu `storyboard.md` (bảng chữ), `video/onscreen.json`, `video/film.js` (S1, S5, S6 và mọi `TX/TC/RUNS`), `video/timeline.json`, `video/out/cues.json`, `research/code/output.txt`. Kết quả: **không blocker/major; gate giữ `passed`**. Còn 2 nit.

| # | Chữ/hình | Verdict | Mức | Ghi chú |
|---|---|---|---|---|
| E1 | Bục phải `500 nhánh/nút` + `fan-out giả định` (từ 39,26 s) | V | — | 500 = cột F=500 của `output.txt`; nhãn "giả định" nằm ngay dưới số, cộng `fan-out 100 và 500 là giả định, không phải số của sản phẩm nào` cùng nhịp. Không gắn engine nào; VO nhịp 5 "giả định 500 nhánh mỗi nút". Không bị hiểu là số của engine. Hình dưới là gốc 5 ô tách đôi (minh hoạ, không mang số). |
| E2 | Bục trái `3 tầng` + `1.000.000 khoá` (39,26 đến ~42,1 s) rồi `4 tầng` + `1.000.000.000 khoá` (từ ~42,3 s) | V · d2 đã khắc phục | nit e2 | Số khớp `output.txt` (F=500: 1e6 → 3; 1e9 → 4). Có nhãn N nên không còn đọc nhầm 1 tỉ = 3 tầng. Nit: 39,26 đến 41,7 s VO nói "1 tỉ khoá" trong khi bục hiện 1.000.000; chấp nhận (nhãn đúng với hình, bảng cùng lúc sáng hàng 1e9, rồi đổi sang 4 tầng khi VO nói "4 tầng"). Tuỳ chọn: đổi thời điểm chuyển sớm hơn một chút (~41,8 s). |
| E3 | `1 khối ~ 1 trang (mô hình)` (3 dòng, nhịp 1) | V · d1 đã khắc phục | — | Nhãn "mô hình" có; khớp nhịp 3 "Có thể hiểu mỗi nút là một trang". |
| E4 | `số tầng tính cho cây đầy · giả định` (nhịp 6, 47,84 s) | V · d3 đã khắc phục | — | Nay nói rõ là "số tầng"; khớp VO "số này tính cho cây đầy và là giả định". Nằm trong thẻ san hô riêng, không còn dính dòng 1/2–15/16. |
| E5 | Khay 16 ô cạnh nhãn `trang đầy 1/2 đến 15/16` | V | nit e5 | Dãy `seq` = 12, 9, 14, 10, 13, 11, 9, 8, rồi 15 (từ 54,82 s). Min 8 (=1/2), max 15 (=15/16) khi nhãn hiện; không có giá trị dưới 8 hay trên 15 (d5b đã khắc phục). Nit: khay có 0 ô trong ~0,25 s (51,85 đến 52,10 s) vì nhãn hiện trước ô đầu tiên (51,70+0,40 s); và 0 ô từ 47,74 đến 52,10 s khi nhãn chưa hiện (không mâu thuẫn). Nếu dựng lại: đặt mốc đầu ở `b6_inno` hoặc +0,1. |
| E6 | Phần chữ còn lại | V | — | So từng chuỗi `film.js`/`onscreen.json` với script: khớp (tiêu đề, nhãn hai cột 20/3 tầng, ba thẻ, nguồn docs PostgreSQL 19/MySQL 8.4/SQLite, `trang cố định (PostgreSQL: thường 8 kB)`, code 9 dòng và bảng khớp `output.txt`, `100^3`, `2^20`, `chỉ thêm tầng khi nút gốc đầy`, nhịp 6 caveat, `khoá dài → ít nhánh/nút → có thể nhiều tầng hơn`, nhịp 7–9, outro, nhãn TTS). Phụ đề `cues.json` khớp VO. Không có chữ nói quá nguồn, không PII/tên công ty, không nội dung bảo mật nhạy cảm. Hai dòng thừa 512 trong `output.txt` không lên hình. |

Kết luận delta lần 2: **passed** (`gates.fact_check` giữ `passed`). Mọi d1, d2, d3, d5b từ lần 1 đã xử lý; chỉ còn nit e2, e5 tuỳ chọn.
