# Storyboard — ALG-17 "Vì sao nhiều database dùng B-Tree cho index?"

Công cụ: Lemo-Opuscar, style `iso-infographic` (lý do và treatment: `video/TREATMENT.md`). 1080×1920, 24 fps (ngoại lệ Lemo), 76,14 s (lời đọc 75,26 s kể cả outro + 1,2 s giữ khung cuối). Mốc từng nhịp theo `assets/audio/vo.vi/vo.json`; mốc từng từ theo `video/timeline.json`.

## Chữ trên màn hình (nguồn cho delta fact-check)

Cột "Nguồn": **S** = nguyên văn bảng "Kịch bản" của `script.vi.md` (sau delta); **C** = chạy từ `research/code/` bởi `video/tools/make_onscreen.py` (có assert); **MỚI** = chữ mới của phim, cần delta fact-check.

| Nhịp | Chữ | Nguồn |
|---|---|---|
| 1 | `Vì sao nhiều database dùng B-Tree cho index?` (2 dòng) | S (tiêu đề) |
| 1 | `1.000.000 khoá · fan-out là ví dụ giả định` | S |
| 1 | `Nhị phân cân bằng:` + `20 tầng`; `Nhiều nhánh (giả định 100 nhánh/nút):` + `3 tầng` (nhãn hai cột xuống dòng) | S |
| 1 | `1 khối ~ 1 trang (mô hình)` (chú giải hai tháp, ba dòng; sửa theo delta d1: là mô hình "mỗi nút là một trang", nhịp 3–4) | **MỚI** |
| 2 | `PostgreSQL:` `CREATE INDEX mặc định = B-tree` (xuống dòng trước `=`) | S |
| 2 | `MySQL InnoDB:` `trừ spatial, index là B-tree` | S |
| 2 | `SQLite:` `index là b-tree` | S |
| 2 | `docs PostgreSQL 19, MySQL 8.4, SQLite` · `một số database phổ biến, không phải tất cả` | S |
| 3 | `trang cố định (PostgreSQL: thường 8 kB)` · `Giải thích: mỗi nút ~ một trang` | S |
| 3 | `K khoá` · `K+1 con trỏ` (hai nhãn tách từ `K khoá, K+1 con trỏ`) | S (tách đôi) |
| 4 | 9 dòng code `levels`, `ceil_log2` (nguyên văn `btree_levels.py` dòng 4–12) | C |
| 4 | `100^3 = 1.000.000 → 3 tầng` · `2^20 ≈ 1.000.000 → 20 tầng` (mũi tên vẽ bằng nét) | S + C |
| 4 | Bảng đầu ra: hàng tiêu đề + `1000000 \| 20 \| 3 \| 3` (mỗi ô một cột) | C |
| 4 | `cây đầy lý tưởng · fan-out giả định` | S |
| 5 | Bảng thêm hàng `1000000000 \| 30 \| 5 \| 4` | C |
| 5 | `chỉ thêm tầng khi nút gốc đầy` · `fan-out 100 và 500 là giả định, không phải số của sản phẩm nào` (hai dòng) | S |
| 5 | Hai bục đối xứng quanh x=540. Bục trái: `3 tầng` + `1.000.000 khoá`, rồi `4 tầng` + `1.000.000.000 khoá` (cột F=500 của bảng: 1.000.000 → 3, 1.000.000.000 → 4; sửa theo d2/m1). Bục phải: `500 nhánh/nút` + `fan-out giả định` (số 500 từ C/cột F=500) | **MỚI** (số lấy từ C) |
| 6 | `InnoDB (clustered, chèn ngẫu nhiên):` `trang đầy 1/2 đến 15/16` · `MySQL 8.4 docs` | S |
| 6 | `khoá dài → ít nhánh/nút → có thể nhiều tầng hơn` (hai dòng, mũi tên vẽ bằng nét) | S |
| 6 | `số tầng tính cho cây đầy · giả định` (sửa theo d3; nhãn san hô; lấy từ lời đọc "số này tính cho cây đầy và là giả định") | **MỚI** |
| 7 | `B-tree: = < > BETWEEN ORDER BY` · `Hash: chỉ =` · `docs PostgreSQL, MySQL` | S |
| 8 | `Nhiều nhánh + mỗi nút một trang` / `→ cây thấp, ít trang phải đi qua` · `Số liệu là ví dụ giả định, không phải đo thực tế` | S |
| 9 | `Follow kênh và ấn thích` / `để không bỏ lỡ video mới!` · `Giọng đọc tạo bằng TTS (AI)` | outro cố định |

Hình không chữ cần xét: (a) tháp 20 khối và 3 khối là mô hình "mỗi nút = một trang, số tầng = số trang phải đi qua" (nhịp 4), khối nhỏ (ô khoá) chỉ minh hoạ, số ô trên một trang không mang ý nghĩa số liệu (5 ô trên trang cây nhiều nhánh, 1 ô trên trang nhị phân); (b) nhịp 3: 5 khoá + 6 trụ con trỏ chỉ minh hoạ "K khoá, K+1 con trỏ"; (c) nhịp 5: gốc đầy tách đôi, khối gốc mới hạ xuống (đúng "root split thêm một tầng", S2); (d) nhịp 6: khay 16 ô đầy 8 → 15 ô (1/2 → 15/16) và hai tháp nhỏ, tháp phải có thêm một khối xám bóng ("có thể nhiều tầng hơn", không nói bao nhiêu); (e) nhịp 7: dãy khoá xếp tăng dần với một khoảng tô màu (tìm khoảng) so với khối rải, một ô khoanh (hash chỉ `=`).

## Bảng nhịp (thời gian theo `vo.json`)

| # | Giờ | Cảnh | Chuyển động chính |
|---|---|---|---|
| 1 | 0–7,28 | Hai tháp trên một tấm bảng; khung 0 đủ chữ/số | Vòng bạc hà chạy 20 khối (tăng tốc) rồi 3 khối; đẩy vào ×1,03 |
| 2 | 7,58–18,3 | Ba thẻ database | Mỗi thẻ vào ở tên engine; lặng thật 10,24–10,54 trước thẻ đầu |
| 3 | 18,6–29,3 | Một trang nổi lên; khoá hổ phách; K+1 trụ xuống K+1 trang con | Nổi lên, khoá bật, trụ mọc |
| 4 | 29,62–38,66 | Thẻ code, hai dòng tính, bảng hàng 1000000 | Code gõ từng dòng; hai hàm tô nền theo lời đọc |
| 5 | 38,96–47,44 | Bảng thêm hàng 1000000000; tháp 3 → 4 tầng; gốc đầy tách đôi | Khối thứ 4 rơi ở "4 tầng"; lặng 44,47–44,88 rồi gốc tách và khối gốc mới rơi |
| 6 | 47,74–59,02 | Khay trang đầy dao động 1/2 → 15/16; khoá dài | Lặng 55,14–55,74 trước "Khoá dài" |
| 7 | 59,32–66,36 | Khoá có thứ tự vs hash | Khoảng tô màu ở "tìm khoảng"; một ô hash khoanh ở "chỉ so sánh bằng" |
| 8 | 66,66–71,86 | Hai tháp lần cuối, tháp nhị phân xám đi | Focus + context, kéo lùi nhẹ |
| 9 | 72,46–76,14 | Outro + nhãn TTS | Tĩnh |

Chuyển cảnh: bảng mới trượt lên từ dưới, bảng cũ trượt lên rời khung (0,4 s); khung đang chuyển được phép tràn vùng an toàn. Chữ không tràn ngoài x 180–900, y 250–1470 (phụ đề đáy ≤ 1440).
Căn giữa (ngoại lệ nhịp 5): nhãn hai cột dưới bục căn theo trục cột 359,5 và 719,5 (đối xứng quanh 539,5); bbox cụm nhãn có thể lệch tới ~9 px do hai nhãn khác bề rộng chữ. Ngoài ra không có chỗ lệch có chủ ý; tiêu đề, hai cột nhãn (đối xứng ±168 quanh 540), phụ đề, thẻ, outro đều canh theo tâm nét mực x=540. Bên trong thẻ database và thẻ code, chữ canh trái trong thẻ (thẻ vẫn ở tâm 540).
