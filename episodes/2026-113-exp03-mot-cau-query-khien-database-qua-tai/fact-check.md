# Fact-check — 2026-113-exp03-mot-cau-query-khien-database-qua-tai

- **Script đã kiểm:** script.vi.md (v1)
- **Người/agent kiểm:** fact-checker (độc lập)
- **Ngày:** 2026-12-09
- **Kết quả:** passed (0 blocker, 0 major, 8 minor)

Nguồn đã mở lại 2026-12-09: S1 (eqp.html), S2 (optoverview.html), S3 (indexes-intro). S4/S5 (PostgreSQL) chỉ dùng cho ý phụ, không ảnh hưởng verdict. Code chạy lại: `python3 -I missing_index_demo.py`.

## Khẳng định

| # | Khẳng định | Vị trí | Loại | Nguồn | Verdict | Mức | Đề xuất |
|---|---|---|---|---|---|---|---|
| 1 | "Đây là tình huống giả định, mô phỏng bằng SQLite 3.54" | VO+hình n1 | ASSUMPTION/FACT | E1 | verified (sqlite 3.54.0, py 3.9.6 khi chạy lại) | — | Giữ nhãn hiện từ frame đầu |
| 2 | Hook: "database bắt đầu quá tải" / tiêu đề "khiến database quá tải" | VO n1, tiêu đề | ASSUMPTION | — | partially: E1 chỉ đo số bước VM, không đo tải/CPU/QPS. "Đồng hồ tải đỏ dần" là minh hoạ | minor | Ghi rõ đồng hồ tải là hình minh hoạ, không phải số đo; giữ nhãn giả định ở n1 (đã có) |
| 3 | Query `SELECT count(*), sum(total) FROM orders WHERE customer_id = ?`; cột chưa có index | VO+hình n2 | FACT | E1 | verified | — | — |
| 3b | VO n2 "lấy đơn hàng của một khách" | VO n2 | FACT | E1 | partially: query thực là count/sum (tổng hợp), không lấy danh sách đơn | minor | Đổi "tính số đơn và tổng tiền của một khách" |
| 4 | 1.000 → 3.032; 10.000 → 30.041; 100.000 → 300.050; 1.000.000 → 3.000.044 bước VM | hình n3, code | FACT | E1 | verified (chạy lại, giống hệt, xác định) | — | — |
| 5 | "Bảng lớn gấp 10, số bước tăng gần gấp 10" | VO n3 | FACT | E1 | verified (tỉ lệ 9,9 / 10,0 / 10,0) — chỉ đúng cho cột "không index" | — | Hình n3 không nên trộn cột "có index" vào hàng này |
| 6 | "Con số này đếm lệnh máy ảo của SQLite, không phải số dòng" | VO n3 | FACT | E1/code | verified (progress handler mỗi 1 lệnh VM) | — | — |
| 7 | "Mỗi lần gọi là một lần quét lại cả bảng" | VO n4 | FACT | S1, S3 | verified (SCAN = full-table scan [S1]; S3 "scan the entire table, row by row") | — | — |
| 8 | "Trang này gọi query liên tục … nên tải chồng lên nhau" | VO n4, hình "Gọi nhiều → tải chồng" | ASSUMPTION | — | ok là suy luận trong tình huống giả định (không nguồn về CPU/QPS); nhãn ASSUMPTION có trong bảng nhưng người xem không thấy nhãn | minor | Phần VO không hedge; chấp nhận được vì n1 đã nói giả định. Nên đổi "nên tải chồng lên nhau" → "nên chi phí cộng dồn lại" hoặc rút về đúng câu FACT như ghi chú scriptwriter. Không dùng số QPS/CPU |
| 9 | `EXPLAIN QUERY PLAN` báo `SCAN orders`: "SQLite phải đi qua toàn bộ bảng, vì cột lọc chưa có index" | VO+hình n5 | FACT | S1, E1 | verified (S1: "SCAN is used for a full-table scan") | — | — |
| 10 | Sau `CREATE INDEX idx_orders_customer ON orders(customer_id)` plan thành `SEARCH orders USING INDEX idx_orders_customer (customer_id=?)`; "chỉ duyệt một tập con các dòng" | VO+hình n6 | FACT | S1, E1 | verified (S1: "only a subset of the table rows are visited") | — | — |
| 11 | "Ở 1 triệu dòng, chỉ còn vài chục bước" (3.000.044 → 77); "kết quả vẫn y hệt" | VO+hình n6 | FACT | E1 | verified (77; assert r1==r2) | — | — |
| 12 | "Bảng nhỏ thì quét hết cũng bình thường" / "N=1.000: 3.032 bước · bình thường" | VO+hình n7 | FACT/OPINION nhẹ | S4, E1 | verified ở mức định tính (0,023 ms ở E1; PG docs: bảng nhỏ planner không đọc index). "Bình thường" là đánh giá, không có ngưỡng | minor | Có thể đổi "chấp nhận được" và giữ nhãn mô phỏng; không gắn ngưỡng |
| 13 | "Mỗi lần ghi dữ liệu, index cũng phải cập nhật" | VO n8 | FACT | S3 | partially: S3 nói index "adds overhead to data manipulation operations"; "mỗi lần ghi" hơi tuyệt đối (UPDATE cột không nằm trong index không đụng index) | minor | Đổi "mỗi lần thêm hoặc sửa dữ liệu liên quan, index cũng phải cập nhật" hoặc "ghi dữ liệu làm index phải cập nhật theo" |
| 14 | "…và file to hơn. Trong lần chạy mô phỏng của mình, cả hai đều tăng" | VO n8 | FACT | E1 | verified (file 3.324 → 4.472 KiB xác định, chạy lại giống hệt; insert tăng ở cả 2 lần chạy) | — | — |
| 15 | Hình: "100.000 dòng: insert 39 → 74 ms" | hình n8 | FACT | E1 | partially: số ms không xác định. Chạy lại ra 56 → 78 ms (output.txt gốc 39 → 74). Chiều tăng giữ nguyên, độ lớn dao động | minor | Chỉ hiện KiB (xác định) kèm nhãn; nếu giữ ms thì đổi thành "khoảng" hoặc lấy số từ output.txt kèm "một lần chạy, không phải benchmark" (đã có nhãn). Không nêu "gấp đôi" |
| 16 | "Có index chưa chắc được dùng. Ở SQLite, bọc cột trong hàm lower thì kế hoạch quay lại SCAN" | VO+hình n9 | FACT | E1; S2 (không đủ) | verified bằng E1 (index thường trên email, `lower(email)=?` → `SCAN orders USING COVERING INDEX idx_email`). S2 không nêu tường minh hàm bọc cột chặn index; chỉ nêu bảng dạng điều kiện dùng được index và "indexed expression". Nhãn nguồn [S2] cho vế này chưa chuẩn | minor | Đổi nhãn: vế SCAN → [E1] (+S2 chỉ cho "indexed expression"); hình n9 nên hiện `CREATE INDEX idx_email ON orders(email)` để người xem hiểu đã có index nhưng không dùng; phạm vi "chỉ SQLite" đã nêu đủ (đạt) |
| 17 | "Phải tạo index trên chính lower(email) thì mới SEARCH" | VO n9 | FACT | S2, E1 | partially: E1 đúng (`SEARCH ... idx_email_lower (<expr>=?)`); "phải … thì mới" tuyệt đối vì còn cách khác (vd. collation NOCASE) | minor | Đổi "Tạo index trên chính lower(email) thì kế hoạch mới trở lại SEARCH" hoặc "một cách là…" |
| 18 | `SCAN orders USING COVERING INDEX idx_email` = vẫn duyệt hết dòng | code n9 | FACT | S1 | verified (S1: SCAN dù có dùng index vẫn visit mọi dòng) | — | — |
| 19 | "Bài học: … đừng đoán. Chạy EXPLAIN trước, rồi mới chọn index." | VO+hình n10 | OPINION | — | ok là khuyến nghị quy trình, đã gắn nhãn OPINION; không chứa khẳng định kỹ thuật sai | minor | Hình/VO chưa có cụm đánh dấu kiểu "Theo kinh nghiệm/Gợi ý của mình"; thêm "Gợi ý của mình:" thay "Bài học:" để người xem thấy đây là quan điểm |
| 20 | "Giọng đọc tạo bằng TTS (AI)", câu hỏi comment | hình n11 | OPINION | — | ok | — | — |

## Code
- File: `research/code/missing_index_demo.py` · Môi trường: macOS, Python 3.9.6, SQLite 3.54.0 · Kết quả chạy lại: số bước VM (3.032/53, 30.041/71, 300.050/89, 3.000.044/77), kết quả query, mọi plan SCAN/SEARCH, kích thước file (3.324/4.472 KiB) trùng 100% với `output.txt`. Chỉ thời gian ms khác (insert 56/78 ms so với 39/74 ms; đúng như README đã cảnh báo) · Khớp lời nói: có.
- Code khối "Code trên màn hình" của script khớp output (plan, cột số bước, 3 dòng lower/email).
- Lưu ý: dữ liệu mục C dùng email chữ hoa/thường lẫn lộn; hợp lý cho ví dụ, không ảnh hưởng.

## Phạm vi lower/LIKE
Mọi phát biểu về lower/LIKE chỉ gắn SQLite ("Ở SQLite", chú thích "Ví dụ SQLite; engine khác có thể khác"); không có phát biểu nào lan sang PostgreSQL trong VO/hình. Đạt. Nhắc: S5 chỉ chứng minh index biểu thức dùng được ở PostgreSQL, không chứng minh index thường bị bỏ qua ở đó; đừng thêm ý đó.

## Hook & tiêu đề
- Được nội dung chứng minh: phần lớn có. Chu trình dữ liệu lớn dần → số bước tăng theo (E1) được chứng minh; "quá tải" là giả định (n4) không có số đo tải. Tiêu đề "một câu query khiến database quá tải" chấp nhận được vì n1 ghi giả định ngay từ đầu, nhưng không được hiển thị đồng hồ tải như số liệu thật (mục 2, 8).

## Bảo mật, PII, ẩn danh
- [x] Không có thông tin nhạy cảm / PII (dữ liệu giả, email `*.test`, không tên công ty).
- [x] Ẩn danh: không áp dụng (không EXPERIENCE; nhãn giả định có).
- [x] Bảo mật: không áp dụng (không nội dung tấn công).
- Không nêu cách CREATE INDEX an toàn trên production (đúng, không có nguồn).

## Tổng kết
- Blocker: 0 · Major: 0 · Minor: 8 (mục 2, 3b, 8, 12, 13, 15, 16/17, 19)
- Gate: passed. Các sửa minor là đề xuất cho scriptwriter, không bắt buộc để qua gate; nên làm trước khi tổng hợp TTS (3b, 13, 17, 19 chạm VO; 15 chạm hình).
- Chưa kiểm được: thời lượng VO (phải đo TTS, mục "cắt nhịp 7 và 4 nếu >82 s").

## Cập nhật sau gate (2026-12-09, motion-producer — bước 0 trước khi dựng)

Áp 8 đề xuất minor của bảng "Khẳng định" vào `script.vi.md` (v1.1) và vào chữ trên hình. Chỉ đổi từ / xoá / rút gọn / hiện thêm nhãn; không thêm khẳng định kỹ thuật mới. Gate vẫn `passed`; mục dưới là delta cần người kiểm lại nếu muốn chắc.

| # (mục gốc) | Trước | Sau | Loại thay đổi |
|---|---|---|---|
| 2, 8 (đồng hồ tải) | "đồng hồ tải đỏ dần" không nhãn | VO không đổi; hình ghi nhãn **"Đồng hồ tải: hình minh hoạ"** (nhịp 1) và **"Chi phí cộng dồn: hình minh hoạ"** (nhịp 4) | nhãn thêm (làm rõ) |
| 3b | VO n2 "lấy đơn hàng của một khách" | "tính số đơn và tổng tiền của một khách" | đổi từ cho khớp query `count(*), sum(total)` |
| 8 | VO n4 "nên tải chồng lên nhau"; hình "Gọi nhiều → tải chồng" | "nên chi phí cộng dồn lại"; hình "Gọi nhiều → chi phí cộng dồn" | đổi từ (rút khẳng định) |
| 12 | VO/hình n7 "bình thường" | "chấp nhận được" | đổi từ |
| 13 | VO n8 "Mỗi lần ghi dữ liệu, index cũng phải cập nhật" | "Ghi dữ liệu thì index cũng phải cập nhật theo" | bỏ tuyệt đối "mỗi lần" |
| 14, 15 | VO n8 "…file to hơn. Trong lần chạy mô phỏng của mình, cả hai đều tăng." (chạm số ms); hình "insert 39 → 74 ms · file …" | VO: "Ghi dữ liệu thì index cũng phải cập nhật theo. Và trong lần chạy mô phỏng của mình, file to hơn." Hình chỉ hiện "100.000 dòng: file 3.324 → 4.472 KiB (một lần chạy, mô phỏng)"; **bỏ hẳn số ms** | xoá (số không xác định) |
| 16 | nhãn nguồn [S2, S5, E1]; hình không có index thường | nhãn nguồn n9 chỉ [E1] (S2 chỉ cho "indexed expression"); hình hiện thêm `CREATE INDEX idx_email ON orders(email)` | đổi nhãn + hiện thêm dòng có trong E1 |
| 17 | VO "Phải tạo index trên chính lower(email) thì mới SEARCH" | "Một cách là tạo index trên chính lower(email), và kế hoạch trở lại SEARCH" | bỏ tuyệt đối |
| 19 | VO/hình "Bài học:" | "Gợi ý của mình:" (VO) / "Gợi ý của mình" (tiêu đề thẻ, hình) | đổi nhãn quan điểm |

Còn lại từ bảng gốc: mục 5 (hình n3 không trộn cột "có index" vào hàng "không index") đã tuân thủ: bảng số 4 mức chỉ có số bước "không index"; số "77" chỉ hiện ở nhịp 6.

### Cắt giảm độ dài VO
Không phải cắt. Đo `vo.json` sau khi áp sửa: lời đọc nhịp 1–11 kết thúc ở **74,4 s** (≤ 82 s), tổng gồm outro **77,8 s** (≤ 88 s). Không xoá nhịp/cụm nào ngoài các mục ở bảng trên.

### Chữ mới của phim trên hình cần delta fact-check
(chi tiết ở bảng "Chữ trên màn hình" đầu `storyboard.md`) Nhãn thang màu "Thang màu minh hoạ: số bước VM của SQLite 3.54" · "ít" / "nhiều"; "Bảng orders: 1.000 → 1.000.000 dòng"; "Thanh vẽ theo thang log"; "Quét toàn bộ bảng"; nhãn cột "không index" / "có index"; nhãn "SCAN" / "SEARCH" dưới hai nửa cửa sổ; "Đơn hàng của khách" (thẻ trang, ảnh thường); câu outro hiện trên hình; khối SQL ngắt thành 3 dòng và plan ngắt dòng (không đổi chữ).
Điểm cần mắt người xác nhận: hình lưới ô là **ẩn dụ**; mỗi ô là một phần của bảng, không phải một dòng; màu = mức việc (số bước VM), không phải nhiệt độ (không có °C nào); độ dài thanh ở n3 theo thang log và ở n8 (hai cột tập tin) theo KiB tuyến tính từ 0.

## Delta chữ trên hình (2026-12-09, fact-checker, độc lập)

Phương pháp: đọc storyboard "Chữ trên màn hình", đối chiếu `research/code/output.txt` (python 3.9.6, sqlite 3.54.0), trích frame mp4 tại 6/20/27/34/43/52/62/75 s.

| Chữ trên hình | Đối chiếu | Verdict |
|---|---|---|
| "Thang màu minh hoạ: số bước VM, SQLite 3.54" · ít/nhiều | output.txt: sqlite 3.54.0; đơn vị = VMsteps (E1). Không có °C trên hình | OK |
| "Bảng orders: 1.000 → 1.000.000 dòng" | N=1.000..1.000.000 khớp mục A | OK |
| Bảng số 3.032 / 30.041 / 300.050 / 3.000.044 | khớp output.txt | OK |
| "3.000.044 → 77 bước" | N=1M: 3.000.044 và 77 khớp | OK |
| "Thanh vẽ theo thang log" | frame 20 s: thanh 3.032 ngắn, 3.000.044 đầy, tăng đều theo bậc, đúng thang log; có nhãn | OK |
| "Quét toàn bộ bảng" cho SCAN orders | đúng nghĩa SCAN (full table scan) | OK |
| nhãn cột "không index" / "có index"; "100.000 dòng: file 3.324 → 4.472 KiB" | khớp mục B; tỉ lệ cột (~0,75) khớp 3.324/4.472; không còn ms | OK |
| nhãn "SCAN" / "SEARCH" nhịp 9; plan idx_email, idx_email_lower | khớp mục C; có câu "Ví dụ SQLite; engine khác có thể khác" | OK |
| "Đơn hàng của khách" | thẻ minh hoạ, nằm dưới cờ "giả định / mô phỏng" | OK |
| Outro "Follow kênh và ấn thích / để không bỏ lỡ video mới!" | khớp `series/dinh-sinh/outro.vi.txt` | OK |
| 8 minor lần 1 | "Gợi ý của mình", "chấp nhận được", "chi phí cộng dồn", bỏ ms, nhãn minh hoạ: đã áp đúng; n8 phụ đề "Ghi dữ liệu thì index cũng phải cập nhật theo" đúng | OK |

### Đánh giá ẩn dụ màu/nhiệt
Không gây hiểu sai nghiêm trọng: cờ "giả định / mô phỏng" suốt phim, thang ghi rõ đơn vị là số bước VM, không °C, có nhãn "hình minh hoạ" cho đồng hồ. Còn hai điểm minor (không chặn):
- M1. Trên hình không có chữ nói "mỗi ô ≠ một dòng"; người xem có thể hiểu lưới 30x15 là các dòng thật (nhãn "1.000 → 1.000.000 dòng" nằm ngay dưới lưới). Đề xuất: thêm chú thích nhỏ "Mỗi ô = một phần của bảng" (hoặc "Mỗi ô: một phần bảng, không phải một dòng").
- M2. Thang màu ít/nhiều không nói tuyến tính hay log, trong khi thanh nhịp 3 dùng log. Frame 43 s: ô "nóng" cam hiện ở nhịp SEARCH (77 bước) dễ gợi ý 77 bước vẫn "ấm"; đó là bộ theo dõi/điểm đánh dấu. Đề xuất: ghi "màu tương đối theo từng cảnh" hoặc để ô được theo dõi tối/viền sáng thay vì cam.

### Kết luận
Chữ trên hình: **passed** (không blocker/major; số khớp output.txt). 2 minor tuỳ chọn M1, M2 như trên. `gates.fact_check` giữ nguyên `passed`.

## Sửa theo phản hồi người nghe 2026-12-09

Chỉ đổi cách phát âm, chữ của script/VO/phụ đề/hình KHÔNG đổi (srt giữ nguyên chữ, chỉ mốc thời gian dịch theo lời đọc mới).
- SCAN: chữ HOA bị đọc/ASR nghe "scrn". Đổi cột tts thành `scan` (chữ thường): ASR tiếng Việt nghe đúng "scan" ở nhịp 5 và 9 (3/3 hạt giống), en_check PASS. Áp ở nhịp 5 và 9 (VO chỉ có hai chỗ). SEARCH đã là `search` từ trước, ASR nghe đúng "search" (nhịp 9; nhịp 6 đã ổn).
- "file to hơn" (nhịp 8): "to" bị đọc như tiếng Anh (ASR nghe thù/tù/too old/tool, 0/6 với cách ghi "file"/"file,"/"tờ o"/"tooo"). Đổi cột tts của "file" thành `phai lơ`: "to" ra thanh ngang đúng, ASR-vi nghe "... phải lơ to hơn" ở 5/6 hạt giống; "phai" đứng một mình bị nghe thành "phải" nên không dùng. Chọn hạt giống 3 (nghe "to hơn", ít lệch ở các từ khác).
- Render lại chỉ nhịp 5 (seed 1), 8 (seed 3), 9 (seed 3); các nhịp khác giữ nguyên file wav. Độ dài VO 77,84 s -> 78,32 s; video 79,83 s (<= 88 s). True peak -2,3 dBTP (<= -1,5). Tâm x=540 (đo -0,5 px ở mọi khung nghỉ); check layout SẠCH. Đã xem khung 33 s (nhịp 5), 53 s (nhịp 8), 62 s (nhịp 9).
- Còn nợ: người nghe phải nghe lại "scan" (nhịp 5, 9) và "phai lơ to hơn" (nhịp 8); ASR không thay tai người. Gates không đổi.
