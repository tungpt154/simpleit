# Script (vi) — Một câu query khiến database quá tải

- **ID:** 2026-113-exp03-mot-cau-query-khien-database-qua-tai
- **Phiên bản:** v1.1 (đã áp 8 đề xuất minor của fact-check, 2026-12-09)
- **Số từ (VO, chưa tính outro):** ~263 từ viết → **Ước lượng:** 80–90 s (nhiều số và thuật ngữ; chưa đo). Phải tổng hợp thử bằng `scripts/tts/render.py --voice "Hải Đăng" --outro --verify 3` sau fact-check. Nếu vượt 82 s thì cắt nhịp 7 và nhịp 4 trước (chỉ xoá/rút ngắn).
- **Ý chính:** Query lọc theo cột không có index buộc database quét cả bảng; bảng lớn dần thì công việc tăng theo. `EXPLAIN` cho thấy kế hoạch, thêm index đúng cột đổi SCAN thành SEARCH. Index không miễn phí và không phải lúc nào cũng được dùng.
- **Tình huống:** giả định/mô phỏng (SQLite 3.54.0, Python 3.9.6, dữ liệu giả, `research/code/`). Không tên công ty, không sự cố có thật.

## Phương án hook
1. "Một trang đơn hàng chạy rất nhanh. Rồi dữ liệu lớn dần, và database bắt đầu quá tải." Hình: bảng 1.000 → 1.000.000 dòng, thanh số bước dài ra.
2. "Cùng một câu query. Bảng lớn gấp 10, số bước tăng gần gấp 10." Hình: 3.032 → 30.041 → 300.050 → 3.000.044.
3. "Query này không sai gì cả. Nó chỉ thiếu một cái index." Hình: câu SQL và dòng `SCAN orders`.

**Chọn:** #1 — lý do: tình huống cụ thể, đúng format sự cố; nội dung chứng minh bằng số mô phỏng ở nhịp 3. #2 là phương án dự phòng (được chứng minh trực tiếp bằng E1). #3 bị loại vì "không sai gì cả" dễ bị hiểu là index luôn là lời giải, trái với nhịp 8–9.

## Kịch bản

Thời điểm là ước lượng theo số từ; sẽ chốt theo `vo.json`.

| # | Thời điểm | VO (lời đọc) | On-screen (chữ/code) | Visual gợi ý | Nhãn |
|---|---|---|---|---|---|
| 1 | 0–8s | Một trang đơn hàng chạy rất nhanh. Rồi dữ liệu lớn dần, và database bắt đầu quá tải. Đây là tình huống giả định, mô phỏng bằng SQLite 3.54. | "Tình huống giả định / mô phỏng" · "SQLite 3.54" · trang "Đơn hàng của khách", đồng hồ tải đỏ dần kèm nhãn "Đồng hồ tải: hình minh hoạ" | Trang đơn hàng cạnh bảng `orders` dài ra; nhãn mô phỏng hiện trọn từ frame đầu | ASSUMPTION (tình huống giả định); FACT [E1] (phiên bản) |
| 2 | 8–15s | Trang chỉ chạy một câu query: tính số đơn và tổng tiền của một khách, lọc theo cột customer_id. Cột này chưa có index. | `SELECT count(*), sum(total) FROM orders WHERE customer_id = ?` · "customer_id: chưa có index" | Câu SQL hiện trọn, highlight `customer_id` | FACT [E1] (query trong code mô phỏng) |
| 3 | 15–27s | Với 1.000 dòng thì ổn. Cứ bảng lớn gấp 10, số bước lại tăng gần gấp 10. Con số này đếm lệnh máy ảo của SQLite, không phải số dòng. | Bảng: 1.000 → 3.032 · 10.000 → 30.041 · 100.000 → 300.050 · 1.000.000 → 3.000.044 · chú thích "số bước VM của SQLite · mô phỏng" | Thanh ngang dài ra gấp 10 mỗi hàng, đủ 4 hàng ngay từ đầu nhịp | FACT [E1] |
| 4 | 27–33s | Mà trang này gọi query liên tục. Mỗi lần gọi là một lần quét lại cả bảng, nên chi phí cộng dồn lại. | "Mỗi lần gọi = 1 lần quét cả bảng" · "Gọi nhiều → chi phí cộng dồn" | Nhiều mũi tên gọi cùng đổ vào bảng, đồng hồ tải tăng | FACT [S1, S3] (quét cả bảng mỗi lần); ASSUMPTION (chi phí cộng dồn khi gọi nhiều, suy luận trong tình huống giả định) |
| 5 | 33–42s | Nguyên nhân nằm ở kế hoạch thực thi. Lệnh EXPLAIN QUERY PLAN báo SCAN: SQLite phải đi qua toàn bộ bảng, vì cột lọc chưa có index. | `EXPLAIN QUERY PLAN ...` → `SCAN orders` | Khung output có `SCAN orders` được highlight, chú thích "quét toàn bộ bảng" | FACT [S1, S4, E1] |
| 6 | 42–52s | Thêm index trên customer_id, kế hoạch đổi thành SEARCH: chỉ duyệt một tập con của các dòng. Ở 1 triệu dòng, chỉ còn vài chục bước, kết quả vẫn y hệt. | `CREATE INDEX idx_orders_customer ON orders(customer_id)` · `SEARCH orders USING INDEX idx_orders_customer (customer_id=?)` · 3.000.044 → 77 bước · "Kết quả hai cách giống nhau" | `SCAN` chuyển thành `SEARCH`; thanh số bước co lại còn rất ngắn | FACT [S1, E1] |
| 7 | 52–57s | Bảng nhỏ thì quét hết cũng chấp nhận được. Chuyện chỉ lộ ra khi dữ liệu lớn dần. | "N = 1.000: 3.032 bước · chấp nhận được" | Hàng đầu của bảng số sáng lên | FACT [S4, E1] |
| 8 | 57–68s | Nhưng index không miễn phí. Ghi dữ liệu thì index cũng phải cập nhật theo. Và trong lần chạy mô phỏng của mình, file to hơn. | "Index: thêm việc khi ghi, thêm dung lượng" · "100.000 dòng: file 3.324 → 4.472 KiB (một lần chạy, mô phỏng)" | Hai cột không index / có index; số hiện nhỏ, có nhãn "một lần chạy, không phải benchmark" | FACT [S3] (overhead khi ghi); FACT [E1] (một lần chạy, định tính) |
| 9 | 68–79s | Và có index chưa chắc được dùng. Ở SQLite, bọc cột trong hàm lower thì kế hoạch quay lại SCAN. Một cách là tạo index trên chính lower(email), và kế hoạch trở lại SEARCH. | `CREATE INDEX idx_email ON orders(email)` · `WHERE lower(email) = ?` → `SCAN` · `CREATE INDEX ... ON orders(lower(email))` → `SEARCH` · "Ví dụ SQLite; engine khác có thể khác" | Hai khung plan trước/sau, chú thích giới hạn | FACT [E1] (chỉ có bằng chứng ở SQLite; S2 chỉ cho "indexed expression") |
| 10 | 79–86s | Gợi ý của mình: query chậm dần theo dữ liệu thì đừng đoán. Chạy EXPLAIN trước, rồi mới chọn index. | "Gợi ý của mình: chậm dần theo dữ liệu → EXPLAIN trước" | Thẻ takeaway lớn, tâm x=540 | OPINION |
| 11 | 86–90s | Bạn từng gặp query nào như vậy chưa? Kể ở bình luận nhé. | "Bạn từng gặp chưa?" · "Tình huống giả định / mô phỏng · Giọng đọc tạo bằng TTS (AI)" | Câu hỏi giữa khung; outro cố định tự thêm sau nhịp này | OPINION (câu hỏi gợi comment) |

Nhãn: `FACT [S#]` · `OPINION` · `EXPERIENCE` · `ASSUMPTION` · `[UNVERIFIED]` (không có nhịp nào cần xử lý).

Mã nguồn: S1–S5 trong `research/sources.md`; E1 = `research/code/missing_index_demo.py` + `output.txt`.

## Code trên màn hình
Chuỗi plan và số bước lấy từ `research/code/output.txt` (không gõ tay). Phần SQL giữ nguyên bên trong Python 3.

```text
SELECT count(*), sum(total) FROM orders WHERE customer_id = ?

EXPLAIN QUERY PLAN ...            -> SCAN orders
CREATE INDEX idx_orders_customer ON orders(customer_id)
EXPLAIN QUERY PLAN ...            -> SEARCH orders USING INDEX idx_orders_customer (customer_id=?)

N            khong index    co index
1.000        3.032          53
10.000       30.041         71
100.000      300.050        89
1.000.000    3.000.044      77        (so buoc VM cua SQLite, mo phong)

WHERE lower(email) = ?             -> SCAN orders USING COVERING INDEX idx_email
CREATE INDEX idx_email_lower ON orders(lower(email))
WHERE lower(email) = ?             -> SEARCH orders USING COVERING INDEX idx_email_lower (<expr>=?)
```

Hiển thị cột SCAN/SEARCH theo output gốc; nếu cần rút gọn thì giữ nguyên chữ `SCAN`/`SEARCH` và tên index.

## Takeaway (1 câu)
Query chậm dần theo dữ liệu thì chạy EXPLAIN trước, rồi mới chọn index.

## Thuật ngữ cho pronunciation.tsv
query, index, database, EXPLAIN QUERY PLAN, SCAN, SEARCH, SQLite, customer_id, lower, email, TTS. Số: 3.54, 1.000, 10, 1 triệu, vài chục. Chạy `en_check.py` cho query, index, database, SQLite, EXPLAIN, SCAN, SEARCH, lower, email. Tất cả vào danh sách nghe của `publish.md`.

## Ghi chú cho fact-checker
- Chỗ đã đơn giản hoá: "tăng gần gấp 10" suy từ 3.032 → 30.041 → 300.050 → 3.000.044 (tỉ lệ 9,9 / 10,0 / 10,0). "Vài chục bước" = 53–89 bước trong E1 (77 ở 1 triệu dòng). "Chỉ duyệt một tập con của các dòng" bám định nghĩa SEARCH ở [S1]. "Đi qua toàn bộ bảng" bám SCAN [S1] và [S3].
- Đơn vị mô phỏng là số bước VM của SQLite (progress handler), đã nói rõ trong VO nhịp 3. Không nói O(N) hay O(log N). Không nêu số dòng đã quét theo 3×N.
- Nhịp 4: "tải chồng lên nhau khi gọi nhiều" là suy luận trong tình huống giả định, không có nguồn về CPU/QPS thực; đã gắn ASSUMPTION. Nếu fact-check thấy quá mạnh thì rút thành "mỗi lần gọi là một lần quét lại cả bảng".
- Nhịp 8: chi phí ghi và dung lượng chỉ nói định tính. Số 39 → 74 ms và 3.324 → 4.472 KiB là một lần chạy, nằm trên hình với nhãn "một lần chạy, mô phỏng"; VO không nêu tỉ lệ. [S3] chỉ nói "adds overhead to data manipulation operations". Có nguy cơ người xem hiểu "gấp đôi" là quy luật, storyboard nên giữ chữ nhỏ và nhãn rõ.
- Nhịp 9: bằng chứng hàm bọc cột làm mất index chỉ ở SQLite (E1, mục C, index thường trên email); VO và hình đã giới hạn "Ở SQLite". [S5] (PostgreSQL) chỉ hỗ trợ ý "index biểu thức dùng được cho `lower(col)`", [S2] hỗ trợ "indexed expression" cho SQLite. Output `SCAN ... USING COVERING INDEX` vẫn là duyệt mọi dòng [S1].
- Nhịp 10 là OPINION (lời khuyên quy trình), không phải khẳng định kỹ thuật.
- Không nêu cách tạo index an toàn trên production (không có nguồn). Không nói B-tree (đã có ALG-17).
- Phiên bản "SQLite 3.54" khớp E1 (3.54.0); output EXPLAIN của SQLite có thể đổi giữa các bản [S1].
- Chưa chắc: thời lượng lời đọc (phải đo TTS). Chưa có khẳng định nào cần `[UNVERIFIED]`.
