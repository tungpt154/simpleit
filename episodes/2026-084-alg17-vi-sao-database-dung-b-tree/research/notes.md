# Notes — ALG-17: Vì sao nhiều database dùng B-Tree cho index?

## Khẳng định đã có nguồn
1. Trong PostgreSQL, `CREATE INDEX` mặc định tạo B-tree [S1]. InnoDB (MySQL 8.4): mọi index là B-tree, trừ spatial dùng R-tree [S3]. SQLite: mỗi bảng và mỗi index là một b-tree [S6]. => cách nói an toàn: "nhiều database phổ biến (PostgreSQL, MySQL InnoDB, SQLite) dùng B-tree cho index" — mỗi tên có tài liệu chính thức. Không nói "tất cả".
2. B-tree là cây nhiều nhánh cân bằng ("multi-way balanced tree") [S2]; interior page có K khoá và K+1 con trỏ [S6]. Mỗi nút là một trang kích thước cố định: PostgreSQL thường 8 kB [S7], InnoDB mặc định 16KB [S3], SQLite 512-65536 byte [S6]. Thiết kế cho "page-oriented storage devices" [S6].
3. Vì sao hợp lý (suy luận có căn cứ, nhãn đây là giải thích, không phải trích nguyên văn): mỗi nút = một trang nên một lần đọc trang đưa nhiều khoá lên bộ nhớ; nhánh nhiều nên cây thấp; số tầng = số trang tối thiểu phải đọc từ gốc đến lá. Con số: E1 (giả định fan-out): 1 triệu khoá — nhị phân cân bằng 20 tầng, fan-out 100 hoặc 500 chỉ 3 tầng; 1 tỉ khoá — 30 so với 5 (F=100) hoặc 4 (F=500). Dữ liệu đã sắp xếp nên hỗ trợ range, thứ tự: S1, S5.
4. B-tree xử lý equality và range (`< <= = >= > BETWEEN`) [S1, S5]; hash chỉ so sánh bằng, không dùng cho range, ORDER BY [S1, S5]. Đây là lý do thực tế B-tree là mặc định. Vẫn có index khác (hash, R-tree) cho nhu cầu riêng [S1, S3].
5. Cây tự giữ cân bằng: chèn đầy trang thì split, lan lên, root split thêm 1 tầng [S2]. Cây chỉ cao thêm khi gốc đầy, nên chiều cao tăng rất chậm.
6. Trong PostgreSQL B-tree, hơn 99% trang là leaf [S2] (nói "thường").
7. Biến thể: SQLite phân biệt table b-tree (dữ liệu ở lá) và index b-tree (chỉ khoá) [S6]. InnoDB: record index nằm ở leaf page [S3]; clustered index lưu cả dòng, secondary index chứa primary key để tra tiếp [S4].

## Ví dụ mở đầu (đề xuất)
Ví dụ giả định, không phải sự cố có thật: bảng 1 triệu (hoặc 1 tỉ) dòng, tìm theo một khoá. Cho 20 (hoặc 30) lần so sánh/đọc theo cây nhị phân so với 3 (hoặc 4-5) trang với B-tree fan-out giả định. Ghi rõ "fan-out giả định".

## Hiểu lầm và sắc thái (cho scriptwriter)
- "B" không có nghĩa "binary". Nguồn không giải thích chữ B; đừng nói B là gì ("balanced"/tên tác giả: không kiểm chứng được).
- "B+tree": brief gợi ý "nhiều engine dùng B+tree". Tài liệu PostgreSQL và SQLite đọc được KHÔNG dùng chữ B+tree; chỉ có mô tả dạng dữ liệu ở lá (SQLite table b-tree). Nên nói "thường là biến thể, dữ liệu/trỏ ở lá" hoặc bỏ. Không khẳng định "InnoDB dùng B+tree" bằng nguồn này.
- Số tầng tính từ cây ĐẦY lý tưởng. Cây thật các trang chỉ ~1/2 đến 15/16 đầy (InnoDB, S3) nên fan-out hiệu dụng thấp hơn và tầng có thể nhiều hơn một chút. Thêm: entry không vượt ~1/3 trang (S2), khoá dài giảm fan-out.
- Fan-out 100/500/512 là giả định, không phải số của PostgreSQL/MySQL. Không nói "PostgreSQL có fan-out 500".
- Không nói "3 lần đọc đĩa": các tầng trên thường nằm trong cache/buffer; nguồn không nêu số. Dùng "số trang phải đi qua".
- Nhị phân cân bằng 20 tầng là so sánh toán học về số bước; một mảng đã sắp xếp trên đĩa vẫn tìm nhị phân được, điểm yếu là chèn/xoá giữa (suy luận, không có nguồn): đừng nói "cây nhị phân không dùng được".
- B-tree không nhanh cho mọi truy vấn: `LIKE '%x'`, hàm trên cột... (MySQL S5 chỉ nêu LIKE wildcard đầu không dùng index). "Dùng index thứ tự không phải lúc nào cũng nhanh hơn scan + sort" (S1).
- Index tốn chi phí ghi và chỗ: chỉ có nguồn gián tiếp (page split, S2); không có số liệu.

## Không tìm được nguồn (phải bỏ hoặc ghi giả định)
- Ai phát minh B-tree, năm nào, "B" là gì (paper Bayer-McCreight và Comer không mở được).
- Chiều cao thực tế của index trong production, số trang/độ sâu thật của bất kỳ sản phẩm.
- Chứng minh chiều cao tối đa; số khoá tối thiểu/tối đa mỗi nút (PostgreSQL docs không nêu).
- Benchmark so với cây nhị phân/LSM; việc "nhiều database NoSQL dùng LSM" (không nghiên cứu).
- Oracle, SQL Server, MongoDB, v.v.: chưa đọc tài liệu, không nêu tên.
- Nói chính xác engine nào là B+tree.
