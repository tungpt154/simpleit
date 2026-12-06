# Script (vi) — Vì sao nhiều database dùng B-Tree cho index?

- **ID:** 2026-084-alg17-vi-sao-database-dung-b-tree
- **Phiên bản:** v1 (2026-12-06)
- **Số từ (VO):** 266 từ viết (đếm từ cách nhau bởi dấu cách trong cột VO; số như "100", "15/16" tính 1 từ; chưa tính outro). **Ước lượng:** ≈ 80–90 s lời đọc, chưa đo thật (xem "Độ dài lời đọc" trong `series/tech-shorts/style.md`). VO có ~13 con số và nhiều tên viết tắt (B-tree, InnoDB, PostgreSQL, SQLite, kB) nên **rủi ro vượt 82 s**: cắt theo mục "Thứ tự cắt".
- **Ý chính:** B-tree là cây nhiều nhánh mà mỗi nút là một trang, nên với cùng số khoá thì ít tầng hơn nhiều so với cây nhị phân cân bằng, tức ít trang phải đi qua; khoá lại được giữ theo thứ tự nên hỗ trợ cả tìm khoảng.
- **Mọi fan-out (100, 500) là ví dụ giả định** (nói ở nhịp 1, 4, 5 và nhãn trên hình), không phải số của sản phẩm nào.

## Phương án hook
1. **(con số tính bằng code)** "Tìm 1 khoá trong 1 triệu bản ghi. Cây nhị phân cân bằng cần 20 tầng. Cây nhiều nhánh, giả định 100 nhánh mỗi nút, chỉ cần 3 tầng." Chứng minh ở nhịp 4–5 [E1]. Rủi ro: người xem hiểu 3 là số thật của database; đã chặn bằng chữ "giả định" trong VO và nhãn trên hình, cộng caveat nhịp 6.
2. **(câu hỏi)** "Cây nhị phân cần 20 bước, cây này chỉ 3. Vì sao?" Chứng minh ở nhịp 3–4. Rủi ro: "bước" mơ hồ, dễ bị hiểu là "lần đọc đĩa"; đã chọn nói "tầng" và "trang".
3. **(phản trực giác)** "Cây có 1 tỉ khoá mà chỉ cao 4 tầng." Chứng minh ở nhịp 5 [E1]. Rủi ro: dễ nghe như số thật; phải nói "giả định 500 nhánh".

**Chọn:** #1. Lý do: cụ thể, so sánh trực tiếp 20 và 3, hiện trọn trên frame đầu, nhãn giả định có ngay. #2 dùng cho caption; #3 để dành.

## Kịch bản

Thời điểm ước lượng ở ~3,3 từ/s; storyboard lấy thời điểm thật từ `vo.json`. Không hiện mã tập. Style Lemo đề xuất: `iso-infographic` (quyết sau script, theo brief).

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–9s | Tìm 1 khoá trong cỡ 1 triệu bản ghi. Cây nhị phân cân bằng cần 20 tầng. Cây nhiều nhánh, giả định 100 nhánh mỗi nút, chỉ cần 3 tầng. | Tiêu đề: `Vì sao nhiều database dùng B-Tree cho index?`<br>Hai cột: `Nhị phân cân bằng: 20 tầng` · `Nhiều nhánh (giả định 100 nhánh/nút): 3 tầng`<br>Nhãn: "1.000.000 khoá · fan-out là ví dụ giả định" | `compare`: hai cây, một cao hẹp 20 tầng, một thấp rộng 3 tầng | FACT [E1] · ASSUMPTION (fan-out 100) |
| 2 | 9–19s | Đó là một lý do nhiều database dùng B-tree cho index. PostgreSQL mặc định tạo index B-tree. Index của InnoDB trong MySQL, trừ index không gian, cũng là B-tree. SQLite cũng vậy. | Ba thẻ: `PostgreSQL: CREATE INDEX mặc định = B-tree` · `MySQL InnoDB: trừ spatial, index là B-tree` · `SQLite: index là b-tree`<br>SourceTag: docs PostgreSQL 19, MySQL 8.4, SQLite<br>Nhãn: "một số database phổ biến, không phải tất cả" | `statement`: ba thẻ lần lượt hiện | FACT [S1, S3, S6] |
| 3 | 19–30s | Vì sao cây thấp? Database lưu dữ liệu thành các trang kích thước cố định, ví dụ 8 kB ở PostgreSQL. Có thể hiểu mỗi nút là một trang. Một trang chứa được nhiều khoá, nên mỗi nút có nhiều nhánh. | `trang cố định (PostgreSQL: thường 8 kB)`<br>Sơ đồ: một nút = một trang, K khoá, K+1 con trỏ<br>Nhãn: "Giải thích: mỗi nút ~ một trang" | `diagram`: một khối trang chứa nhiều khoá, nhiều mũi tên xuống | FACT [S6, S7] · giải thích suy luận từ [S2, S6, S7] (nhãn "giải thích") |
| 4 | 30–43s | Với 100 nhánh mỗi nút, 100 mũ 3 là 1 triệu, nên 3 tầng. Nhị phân chỉ có 2 nhánh, cần 20 tầng. Trong mô hình này, số tầng là số trang phải đi qua từ gốc đến lá. | Code (xem mục Code): hàm `levels`, `ceil_log2`<br>Dòng: `100^3 = 1.000.000 → 3 tầng` · `2^20 ≈ 1.000.000 → 20 tầng`<br>Bảng đầu ra, hàng `1000000 \| 20 \| 3 \| 3`<br>Nhãn: "cây đầy lý tưởng · fan-out giả định" | `code` + `table`: gõ hàm, hàng 1000000 sáng lên, cột F=100 nhấn | FACT [E1] · ASSUMPTION |
| 5 | 43–55s | Với 1 tỉ khoá và giả định 500 nhánh mỗi nút, B-tree chỉ cần 4 tầng. Cây nhị phân cần 30. Cây còn tự cân bằng, chỉ cao thêm một tầng khi nút gốc đầy. | Bảng đầu ra, hàng `1000000000 \| 30 \| 5 \| 4` (cột F=500 nhấn)<br>Dòng: `chỉ thêm tầng khi nút gốc đầy`<br>Nhãn: "fan-out 100 và 500 là giả định, không phải số của sản phẩm nào" | `table` + `diagram`: gốc đầy → tách → thêm 1 tầng | FACT [E1, S2] · ASSUMPTION |
| 6 | 55–68s | Lưu ý: số này tính cho cây đầy và là giả định. Ở clustered index của InnoDB, chèn ngẫu nhiên thì trang đầy từ khoảng một nửa đến 15/16. Khoá dài thì ít nhánh hơn, nên cây thật có thể nhiều tầng hơn. | `InnoDB (clustered, chèn ngẫu nhiên): trang đầy 1/2 đến 15/16`<br>`khoá dài → ít nhánh/nút → có thể nhiều tầng hơn`<br>SourceTag: MySQL 8.4 docs | `statement`: thanh trang đầy dao động từ 1/2 đến 15/16 | FACT [S3] · giải thích suy luận [S2] (nhãn "giải thích") |
| 7 | 68–77s | B-tree còn giữ khoá theo thứ tự, nên tìm bằng, tìm khoảng và lấy dữ liệu theo thứ tự đều dùng được. Hash index chỉ so sánh bằng. | Hai cột: `B-tree: =  <  >  BETWEEN  ORDER BY` · `Hash: chỉ =`<br>SourceTag: docs PostgreSQL, MySQL | `compare`: hai cột, dấu tick/gạch | FACT [S1, S5] |
| 8 | 77–84s | Tóm lại, trong mô hình này: nhiều nhánh, mỗi nút một trang, nên ít trang phải đi qua và hỗ trợ cả tìm khoảng. | Dòng lớn: `Nhiều nhánh + mỗi nút một trang → cây thấp, ít trang phải đi qua`<br>Nhãn nhỏ: "Số liệu là ví dụ giả định, không phải đo thực tế" | `takeaway` | FACT [S1, S2, S6, E1] · ASSUMPTION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]`. Tập này không có OPINION, EXPERIENCE hay UNVERIFIED. "Có thể hiểu mỗi nút là một trang" và "khoá dài thì ít nhánh hơn" là giải thích suy luận, đã ghi như giải thích.

Câu outro cố định do `render.py` tự thêm sau nhịp 8, không nằm trong bảng.

## Thứ tự cắt nếu `vo.json` > 82 s (chỉ xoá/rút ngắn, không thêm khẳng định)
1. Nhịp 2: bỏ câu "SQLite cũng vậy." (giữ trên hình).
2. Nhịp 5: bỏ câu "Cây còn tự cân bằng, chỉ cao thêm một tầng khi nút gốc đầy." (giữ trên hình).
3. Nhịp 3: bỏ "ví dụ 8 kB ở PostgreSQL" (giữ trên hình).
4. Nhịp 4: bỏ câu "Nhị phân chỉ có 2 nhánh, cần 20 tầng." (giữ trên hình).
Không cắt: "giả định" ở nhịp 1 và 5, caveat nhịp 6 ("cây đầy", "giả định", "có thể nhiều tầng hơn"), "Có thể hiểu" ở nhịp 3, "hash chỉ so sánh bằng".

## Code trên màn hình
Python 3, ASCII, mỗi dòng ≤ 34 ký tự. Trích **nguyên văn** từ `research/code/btree_levels.py` (dòng 4–12; có assert, chạy được, Python 3.9.6) [E1]:

```python
def levels(n, fanout):
    h, cap = 0, 1
    while cap < n:
        cap *= fanout
        h += 1
    return max(h, 1)

def ceil_log2(n):
    return (n - 1).bit_length()
```

Đầu ra trên hình lấy nguyên từ `research/code/output.txt` [E1]:

```
N | binary(F=2) | F=100 | F=500
1000 | 10 | 2 | 2
1000000 | 20 | 3 | 3
1000000000 | 30 | 5 | 4
```

Quy ước: `fanout` = số nhánh con tối đa mỗi nút (GIẢ ĐỊNH, không phải số của sản phẩm nào); `levels` = số tầng của cây đầy lý tưởng, tức số trang tối thiểu từ gốc đến lá. Hàng `1000` có thể không hiện trên hình nếu muốn gọn (ngoài VO).

Bỏ khỏi hình/VO (không có nguồn hoặc ngoài phạm vi): "B" là gì, người/năm phát minh, B+tree theo từng engine, số tầng/độ sâu thật của sản phẩm nào, "N lần đọc đĩa", cache/buffer, benchmark, LSM, Oracle/SQL Server/MongoDB, "cây nhị phân không dùng được", fan-out gán cho engine cụ thể, đoạn code tính fan-out từ trang 8192 byte (giả định bổ sung, không cần).

## Takeaway (1 câu)
B-tree nhiều nhánh, mỗi nút là một trang, nên cây thấp và ít trang phải đi qua; khoá được giữ theo thứ tự nên tìm khoảng cũng dùng được (số tầng trong video là ví dụ giả định).

## Ghi chú cho TTS
Xem `pronunciation.tsv` (chưa nghe thử, đánh dấu `ear?`). Cần kiểm `tts_text` ở nhịp 1 (1 triệu, 20, 100), nhịp 3 (8 kB), nhịp 4 (100 mũ 3), nhịp 5 (1 tỉ, 500), nhịp 6 (15/16), và cách đọc B-tree, InnoDB, SQLite, PostgreSQL.

## Ghi chú cho fact-checker
- **Tên engine (nhịp 2):** chỉ PostgreSQL, MySQL InnoDB, SQLite, mỗi tên có docs chính thức [S1, S3, S6]. Không nói "tất cả database". InnoDB: "trừ spatial index" [S3]. SQLite: nói "cũng vậy" (b-tree cho bảng và index) [S6]; xin xác nhận cách nói ngắn này không làm sai (SQLite table b-tree lưu dữ liệu ở lá, index b-tree chỉ khoá).
- **"Đó là lý do" (nhịp 2):** nối nhịp 1 với lý do chọn B-tree; lý do được giải thích ở nhịp 3–7 (suy luận có căn cứ, không phải trích nguyên văn một tài liệu). Xin xét có phải quy kết quá mạnh không.
- **Không** khẳng định engine nào là B+Tree; không dùng chữ B+tree trong VO/hình.
- **Nhịp 3:** "8 kB ở PostgreSQL" là "usually 8 kB" [S7] (VO dùng "ví dụ", hình ghi "thường"). "Mỗi nút là một trang" là giải thích suy luận (S6: interior page K khoá + K+1 con trỏ; S2: nút là trang; S6 "page-oriented storage devices"), VO mở bằng "Có thể hiểu". "Một trang chứa được nhiều khoá, nên mỗi nút có nhiều nhánh" là suy luận.
- **Nhịp 4–5:** số tầng tính bằng `levels` trên cây ĐẦY lý tưởng [E1]; 1 triệu: nhị phân 20, F=100 → 3 (F=500 cũng 3, không nói trong VO); 1 tỉ: 30 và F=500 → 4 (F=100 → 5, chỉ hiện trên hình ở bảng). "Nhị phân chỉ có 2 nhánh" = F=2. VO nói "số trang phải đi qua", KHÔNG nói "lần đọc đĩa". "Chính là" ở cuối nhịp 4 đúng cho cây đầy lý tưởng; caveat nhịp 6 kế tiếp.
- **Nhịp 5:** "chỉ cao thêm khi nút gốc đầy" [S2: root split thêm 1 tầng]; "tăng chậm" là suy luận từ đó.
- **Nhịp 6:** "một nửa đến 15/16" là InnoDB, chỉ ở clustered index tuỳ kiểu chèn [S3] (ngẫu nhiên 1/2–15/16, tuần tự ~15/16); VO nói gộp "trang đầy từ khoảng một nửa đến 15/16" — xin xác nhận không sai. "Khoá dài thì ít nhánh hơn" là suy luận từ S2 (entry ≤ ~1/3 trang), không có nguồn trực tiếp.
- **Nhịp 7:** B-tree xử lý `< <= = >= > BETWEEN`, lấy dữ liệu theo thứ tự [S1, S5]; hash chỉ equality, không dùng cho range, ORDER BY [S1, S5]. VO nói "sắp xếp" cho ORDER BY; S1 lưu ý "not always faster than scan and sort" (VO không khẳng định luôn nhanh hơn).
- **Phạm vi:** không nói B-tree nhanh cho mọi truy vấn; không đề cập chi phí ghi/chỗ (chỉ nguồn gián tiếp).
- **[UNVERIFIED]:** không có.
