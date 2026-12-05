# Script (vi) — SQL Injection xảy ra như thế nào?

- **ID:** 2026-063-sec01-sql-injection-xay-ra-the-nao
- **Phiên bản:** v1.1 (2026-11-28: áp dụng nguyên văn minor M1, M2, M3 của fact-check; chỉ thêm chữ ở nhịp 4, nhịp 8 và Ghi chú)
- **Số từ (VO):** 313 âm tiết (đếm theo từ cách nhau bởi dấu cách, 9 nhịp; chưa tính outro cố định) → **Ước lượng:** ≈ 70 s VO + ≈ 3 s outro ≈ 73 s (270 âm tiết/phút). Lưu ý: "SQL" đọc 3 âm, "Injection" 3 âm... nên thời lượng thật có thể dài hơn 2–4 s; đo lại sau khi TTS.
- **Ý chính:** Nối dữ liệu người dùng vào chuỗi SQL làm dữ liệu bị hiểu thành câu lệnh (SQL injection); truy vấn có tham số giữ dữ liệu tách khỏi cấu trúc câu lệnh.
- **Style Lemo:** `living-screencast` (editor + terminal chạy `python3`; nhân vật pixel là chương trình đang chạy truy vấn).

## Phương án hook
1. "Mật khẩu sai, nhưng vẫn đăng nhập được, chỉ vì một chuỗi gõ vào ô mật khẩu." (kết quả bất ngờ, được demo chứng minh: True với mật khẩu không đúng)
2. "Chỉ một dấu nháy đơn trong ô mật khẩu cũng làm câu truy vấn đổ vỡ." (chứng minh bằng `it's` → lỗi cú pháp [S6]; nhẹ hơn, ít "đã đời")
3. "Bạn ghép mật khẩu vào câu SQL bằng f-string? Thử một chuỗi này xem." (hỏi thẳng vào thói quen của người xem; kết quả đến chậm hơn)

**Chọn:** #1 (ghép thêm câu "demo trên dữ liệu mô phỏng" và tên lỗi) — lý do: có kết quả cụ thể ngay 0–3 s, mọi vế đều được demo S6 chứng minh, không số liệu hay vụ việc bịa; ghi rõ là demo nên không gây hiểu nhầm là sự cố thật.

## Kịch bản

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–7s | Mật khẩu sai, nhưng vẫn đăng nhập được, chỉ vì một chuỗi gõ vào ô mật khẩu. Đây là demo trên dữ liệu mô phỏng, và lỗi này có tên: SQL Injection. | "Demo · dữ liệu mô phỏng" · "SQL Injection" · terminal hiện `True` | Khung hình đầu thấy trọn editor (trái/trên) và terminal (dưới), cả hai mép. Terminal đã chạy `python3 demo.py`, dòng cuối `-> True` ngay cạnh dòng mật khẩu `' OR '1'='1`. Mascot pixel (chương trình) đứng cạnh terminal, gật đầu như "cho qua". Chữ tiêu đề căn x=540. | FACT [S6, S1] |
| 2 | 7–15s | Bảng users mô phỏng chỉ có một tài khoản: alice, với mật khẩu mô phỏng. Hàm đăng nhập ghép tên và mật khẩu thẳng vào câu SQL bằng f-string. Nhập đúng thì True, nhập sai thì False. | Nhãn "dữ liệu mô phỏng" · code f-string (3 dòng + `db.execute(q)`) · `True` / `False` | Editor gõ dần 4 dòng code f-string (bản chia dòng ≤ 27 ký tự). Terminal chạy 2 lần: mật khẩu đúng → `True`, mật khẩu sai → `False`. Mascot cầm câu SQL ghép từ 3 mảnh. | FACT [S6, S4] |
| 3 | 15–21s | Giờ gõ vào ô mật khẩu chuỗi sách giáo khoa này, trên bảng dữ liệu mô phỏng. Kết quả vẫn là True, dù không biết mật khẩu. | `' OR '1'='1` · "dữ liệu mô phỏng" · `True` | Terminal: dòng nhập mật khẩu hiện chuỗi `' OR '1'='1` (gõ từng ký tự), Enter, kết quả `True` sáng lên. Mascot ngạc nhiên. Chỉ trên bảng giả trong bộ nhớ, ghi nhãn "SQLite trong bộ nhớ". | FACT [S6] |
| 4 | 21–28s | Vì sao? Dấu nháy đóng chuỗi mật khẩu quá sớm, phần còn lại thành một vế OR luôn đúng, nên cả điều kiện đúng. Chuỗi mình gõ không còn là dữ liệu: nó bị hiểu thành câu lệnh. | `... AND password = ''` / `    OR '1'='1'` | Editor: in câu SQL sau khi ghép, chia 2 dòng; phần `''` rồi `OR '1'='1'` được tô màu khác (màu "lệnh") so với phần tên/mật khẩu (màu "dữ liệu"). Mascot đọc ra vế `OR` như một lệnh. | FACT [S6, S1, S2] |
| 5 | 28–35s | Chỉ một dấu nháy đơn, như trong chữ it's, cũng làm câu lệnh lỗi cú pháp, vì nó đóng chuỗi sớm. Nghĩa là dữ liệu đang quyết định hình dạng câu lệnh. | `it's` → `OperationalError` · "dữ liệu mô phỏng" | Terminal chạy với mật khẩu `it's`, dòng đỏ `OperationalError: near "s": syntax error` (nếu quá dài thì chia 2 dòng). Mascot bối rối, câu SQL gãy đôi ở dấu nháy. | FACT [S6, S2] |
| 6 | 35–42s | Trong Python, cách phòng chính là truy vấn có tham số. Sửa lại: viết dấu hỏi chấm thay chỗ giá trị, rồi truyền tên và mật khẩu riêng, ở đối số thứ hai. | `# DUNG: tham so hoa` · 4 dòng SQL với `?` · `db.execute(q, (n, p))` | Editor: xoá f-string, gõ lại bản tham số hoá; `?` và `(n, p)` được highlight. Mascot nhận hai "hộp dữ liệu" tách khỏi câu lệnh. Phòng thủ nằm ngay sau demo. | FACT [S4, S2, S3] |
| 7 | 42–51s | Chạy lại đúng chuỗi đó, kết quả là False. Dấu nháy giờ chỉ là một ký tự trong mật khẩu. Cấu trúc câu lệnh được định nghĩa riêng, giá trị được gắn vào sau, nên chỉ được coi là dữ liệu. | `' OR '1'='1` → `False` · "cấu trúc" tách "giá trị" | Terminal chạy lại cùng chuỗi: `False`. Mascot: câu lệnh nằm ở khay trái, giá trị ở khay phải, không lẫn. Chữ "cấu trúc" và "giá trị" hiện hai bên trục x=540. | FACT [S6, S3, S2] |
| 8 | 51–59s | Đừng chỉ dựa vào việc escape ký tự thủ công: theo MITRE, nó có thể giúp nhưng không làm ứng dụng an toàn. Tham số hoá chặn dữ liệu đổi cú pháp, nhưng không quyết định ai được truy cập. | "Escape thủ công: có thể giúp, chưa đủ" · "Nguồn: MITRE CWE-89" | Thẻ ghi chú trên terminal: dấu ✗ cạnh "chỉ escape", dấu ✓ cạnh "tham số hoá" (không dựa vào màu). Ghi nguồn nhỏ CWE-89. | FACT [S5, S3] |
| 9 | 59–68s | Tóm lại: đừng nối dữ liệu người dùng vào câu SQL. Tài liệu Python nói rõ: luôn dùng placeholder thay vì định dạng chuỗi. Theo mình, hãy tập thói quen đó từ truy vấn đầu tiên. | "Luôn dùng placeholder" · "Theo mình: tập thói quen từ truy vấn đầu tiên" · "Nguồn: Python sqlite3 docs" | Editor còn đúng 1 dòng `db.execute(q, (n, p))` đóng khung; mascot gật đầu. Dòng nhãn quan điểm hiện riêng bên dưới. Sau đó outro cố định tự nối (không viết). | FACT [S4] · OPINION |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (phải xử lý trước fact-check)

Đếm âm tiết theo nhịp (VO): 31 + 35 + 26 + 38 + 32 + 33 + 41 + 40 + 37 = **313**.

## Code trên màn hình
Mọi dòng ≤ 27 ký tự, lấy từ `research/notes.md`; bản chạy được: `research/code/demo.py`, output: `research/code/output.txt`.
```text
# SAI: noi chuoi f-string
q = (f"SELECT * FROM users"
 f" WHERE name = '{n}'"
 f" AND password = '{p}'")
db.execute(q)
```
```text
# DUNG: tham so hoa
q = ("SELECT * FROM users"
 " WHERE name = ?"
 " AND password = ?")
db.execute(q, (n, p))
```
```text
... AND password = ''
    OR '1'='1'
```
Input demo (chỉ trên bảng giả): `' OR '1'='1` → `True` (f-string) / `False` (tham số hoá). Input `it's` → f-string: `OperationalError: near "s": syntax error`; tham số hoá: `False`.

## Takeaway (1 câu)
Đừng nối dữ liệu người dùng vào câu SQL: dùng placeholder để dữ liệu luôn chỉ là dữ liệu.

## Ghi chú cho fact-checker
- Chỗ đã đơn giản hoá:
  - "Dấu nháy đóng chuỗi mật khẩu quá sớm, phần còn lại thành một vế OR luôn đúng": chính xác hơn là do thứ tự ưu tiên toán tử `AND` trước `OR`, điều kiện thành `(name='alice' AND password='') OR '1'='1'`, nên đúng với mọi dòng (notes, S6). VO không nêu ưu tiên toán tử để giữ ngắn; cân nhắc có chấp nhận không.
  - "Dữ liệu bị hiểu thành câu lệnh" diễn đạt lại ý "control/data plane" của S1; "dữ liệu đang quyết định hình dạng câu lệnh" diễn đạt lại S2 ("change the structure of ... SQL statement").
  - "Cấu trúc câu lệnh được định nghĩa riêng, giá trị được gắn vào sau" theo S3; "chỉ được coi là dữ liệu" theo S2 (bind variables báo DB input là data). Không đi vào cơ chế bên trong sqlite3.
  - "Dấu nháy giờ chỉ là một ký tự trong mật khẩu": suy ra từ output tham số hoá (S6) và S2/S3; kiểm lại có quá mức không.
  - Câu đóng "luôn dùng placeholder thay vì định dạng chuỗi" là nguyên văn ý S4 ("Always use placeholders instead of string formatting"), không phải tuyên bố tuyệt đối của tập.
  - Nhịp 8: "escape ký tự thủ công... có thể giúp nhưng không làm ứng dụng an toàn" theo đúng S5; "không quyết định quyền truy cập" theo S3 (binding không quyết định ai được truy cập; VO: "Tham số hoá chặn dữ liệu đổi cú pháp, nhưng không quyết định ai được truy cập"). VO không nói tham số hoá "giải quyết mọi thứ", không nói nhanh hơn, không nói "cách duy nhất".
  - Nhịp 9: câu "Theo mình, hãy tập thói quen đó từ truy vấn đầu tiên" là OPINION; trên hình ghi "Theo mình".
- Chỗ chưa chắc / ngoài nguồn:
  - Không có số liệu, vụ việc, CVE nào; không nói mức phổ biến (không có nguồn, đã bỏ).
  - Chuỗi `' OR '1'='1` chỉ dùng trên bảng giả SQLite in-memory; không UNION/blind/công cụ/ORM/WAF.
  - Hiển thị `True`/`False`, `OperationalError` đã khớp `output.txt` (Python 3.9.6, SQLite 3.54.0); storyboard cần dùng bản chia dòng ≤ 27 ký tự, không dùng dòng nguyên của `demo.py`.
  - "Nhân vật pixel là chương trình" và mô tả giao diện editor/terminal chỉ là phong cách, không nêu tên sản phẩm; mọi tên lệnh thật (python3, demo.py) phải khớp tài liệu khi dựng.
  - "Mật khẩu giả" ở nhịp 2 thay cho `s3cret`; mật khẩu plaintext chỉ có trong demo đồ chơi (không nói về hash trong VO vì không có nguồn).
  - Ghi chú storyboard (M3): mọi frame hiện bảng demo có mật khẩu plaintext phải mang nhãn "dữ liệu mô phỏng"; dòng lỗi dài `OperationalError: near "s": syntax error` phải chia 2 dòng (`OperationalError:` / `near "s": syntax error`).
  - Thời lượng ước lượng chưa tính việc TTS đọc "SQL"/"Injection"/"f-string" dài hơn; cần đo lại.
