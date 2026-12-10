# Storyboard — EXP-03 "Một câu query khiến database quá tải"

Công cụ: **Lemo-Opuscar, style `thermal-camera`** (Canvas 2D, 1080×1920, **30 fps theo STYLE.md §5**; ngoại lệ so với 24 fps của các tập Lemo khác). Lý do chọn và khác demo: `video/TREATMENT.md`. Style không trùng tập 097–116 (đã đối chiếu `TREATMENT.md` từng tập: telestrator, screencast, circuit-board, iso-infographic, blueprint, hologram-hud, whiteboard, sketchnote, security-xray…).
Mốc thời gian lấy từ `assets/audio/vo.vi/vo.json` và `video/timeline.json`. Tâm bố cục x=540, đo trên mp4 (`video/tools/measure.py`).

## Chữ trên màn hình (nguồn cho delta fact-check)

Cờ "Tình huống giả định / mô phỏng" hiện **suốt phim** (y 262–314). Phụ đề = đúng cột VO của `script.vi.md` v1.1 (số bằng chữ số). Số và plan lấy từ `research/code/onscreen_thermal.py` (đọc `output.txt`, có assert).

| Nhịp | Chữ trên hình | Nguồn / trạng thái |
|---|---|---|
| mọi | "Tình huống giả định / mô phỏng" | script n1 (có sẵn) |
| mọi (trừ n8) | "Thang màu minh hoạ: số bước VM, SQLite 3.54" · "ít" · "nhiều" | **MỚI** (nhãn thang; đơn vị = số bước VM, E1; nói rõ không phải °C) |
| 1 | "Đơn hàng của khách" (thẻ trang, ảnh thường) | script n1 |
| 1 | "Bảng orders: 1.000 → 1.000.000 dòng" | **MỚI** (số có trong E1, n3) |
| 1 | "Đồng hồ tải: hình minh hoạ" | script n1 + fact-check mục 2 |
| 2 | SQL 3 dòng: `SELECT count(*), sum(total)` / `FROM orders` / `WHERE customer_id = ?` | script n2, **chỉ ngắt dòng** |
| 2 | "customer_id: chưa có index" | script n2 |
| 3 | bảng 1.000 → 3.032 · 10.000 → 30.041 · 100.000 → 300.050 · 1.000.000 → 3.000.044 | script n3, E1 |
| 3 | "Số bước VM của SQLite · mô phỏng" | script n3 |
| 3 | "Thanh vẽ theo thang log" | **MỚI** (mô tả độ dài thanh) |
| 4 | "Mỗi lần gọi = 1 lần quét cả bảng" · "Gọi nhiều → chi phí cộng dồn" | script n4 (v1.1) |
| 4 | "Chi phí cộng dồn: hình minh hoạ" (đồng hồ) | fact-check mục 2, 8 |
| 5 | `EXPLAIN QUERY PLAN ...` · `SCAN orders` | script n5 |
| 5 | "Quét toàn bộ bảng" | script n5 (chú thích, viết hoa chữ đầu) |
| 6 | `CREATE INDEX idx_orders_customer` / `ON orders(customer_id)` (một lệnh ngắt 2 dòng) | script n6 |
| 6 | `SEARCH orders` / `USING INDEX idx_orders_customer` / `(customer_id=?)` (plan ngắt 3 dòng) | script n6, E1 |
| 6 | "3.000.044 → 77 bước" · "Kết quả hai cách giống nhau" | script n6, E1 |
| 7 | bảng số (hàng 1.000 sáng, 3 hàng còn lại mờ) · "N = 1.000: 3.032 bước · chấp nhận được" | script n7 (v1.1) |
| 8 | "Index: thêm việc khi ghi, thêm dung lượng" | script n8 |
| 8 | nhãn cột "không index" · "có index" | **MỚI** |
| 8 | "100.000 dòng: file 3.324 → 4.472 KiB" · "(một lần chạy, mô phỏng)" | script n8 (v1.1, bỏ ms), E1 |
| 9 | `CREATE INDEX idx_email` / `ON orders(email)` · `WHERE lower(email) = ?` · `SCAN orders USING COVERING` / `INDEX idx_email` | script n9 (v1.1), E1 |
| 9 | `CREATE INDEX idx_email_lower` / `ON orders(lower(email))` · `SEARCH orders USING COVERING` / `INDEX idx_email_lower (<expr>=?)` | script n9, E1 |
| 9 | nhãn nửa cửa sổ "SCAN" · "SEARCH" · "Ví dụ SQLite; engine khác có thể khác" | **MỚI** (hai nhãn); câu giới hạn có trong script |
| 10 | "Gợi ý của mình" · "chậm dần theo dữ liệu" · "→ EXPLAIN trước" | script n10 (v1.1) |
| 11 | "Bạn từng gặp chưa?" · "Giọng đọc tạo bằng TTS (AI)" | script n11 |
| outro | "Follow kênh và ấn thích" / "để không bỏ lỡ video mới!" | `series/dinh-sinh/outro.vi.txt` |

Không còn số ms ở bất kỳ đâu. Không có °C. Không có mã tập.

## Khung và cảnh

Khung cố định: cờ y 262–314 · vùng trên y 346–585 · **cửa sổ đo (hộp vùng)** x 180–900, y 600–984, lưới 30×15 ô (mỗi ô = một phần của bảng, không phải một dòng; màu = mức việc, không phải nhiệt độ) · vùng dưới y 1005–1160 · thang màu y 1176–1244 · phụ đề đáy ≤ y 1440. Hộp vùng có viền trắng 2 px ngoài x 178–902 (tràn safe 2 px mỗi bên, đối xứng, là viền khung chứ không phải chữ).

| # | Nhịp | Giây | Hình | Máy quay | Nhãn |
|---|---|---|---|---|---|
| 1 | 1 | 0–8,3 | thẻ trang (ảnh thường) · lưới mọc dày dần · vạch quét 1,5 s đưa lưới sang ảnh nhiệt · đồng hồ tải đỏ dần | khoá | ASSUMPTION |
| 2 | 2 | 8,6–15,6 | khối SQL, hộp trắng quanh `customer_id` | khoá | FACT E1 |
| 3 | 3 | 15,9–23,1 | bảng 4 mức hiện từng hàng theo lời; lưới đổi quy mô và một vạch quét mỗi hàng | khoá | FACT E1 |
| 4 | 4 | 23,4–28,9 | 5 vạch quét lặp, nhiệt cộng dồn, đồng hồ minh hoạ | khoá | FACT S1,S3 + ASSUMPTION |
| 5 | 5 | 29,2–36,9 | `EXPLAIN QUERY PLAN` → `SCAN orders`; vạch quét chậm 3 s | đẩy chậm ×1,0 → 1,12 | FACT S1,E1 |
| 6 | 6 | 37,2–45,2 | `CREATE INDEX` → màn chắn (clack, lặng) → `SEARCH`; lưới nguội, bộ theo dõi nhảy tới một ô; "3.000.044 → 77 bước" | đẩy vào ô ×1,65 | FACT S1,E1 |
| 7 | 7 | 45,5–49,6 | bảng nhỏ (chỉ phần góc trái-trên), bảng số mờ trừ hàng 1.000 | kéo ra ×1,0 | FACT E1 |
| 8 | 8 | 49,9–55,8 | hai cột ô, chiều cao ∝ KiB từ 0; nhãn KiB | khoá, hai cột cạnh nhau | FACT S3, E1 |
| 9 | 9 | 56,1–65,5 | nửa trái: index thường, `lower()` → `SCAN` nóng; nửa phải: index trên `lower(email)` → `SEARCH` | khoá, cửa sổ chia đôi cùng thang | FACT E1 |
| 10 | 10 | 65,8–71,3 | thẻ "Gợi ý của mình" (viền xanh nhạt = màu phán quyết duy nhất) | khoá | OPINION |
| 11 | 11–12 | 71,6–77,8 | câu hỏi; nhãn TTS; câu outro; lưới nguội với một ô ấm có bộ theo dõi (kết) | khoá | OPINION |

Chuyển cảnh: nội dung vùng trên đổi bằng mờ dần ngắn (HUD của máy ảnh), cửa sổ đo đổi trạng thái bằng vạch quét hoặc màn chắn; không cross-dissolve giữa ảnh thường và ảnh nhiệt. Ngoại lệ có chủ ý: khối giải thích (thẻ, SQL, plan) nằm cạnh trên của cửa sổ, không cận cảnh cắt ngang; cú đẩy ×1,65 ở n6 chỉ xảy ra **sau khi** lưới đã hiện trọn ở n5.

Kết phim: không quét ngược về ảnh thường (khác demo); bộ theo dõi giữ một ô ấm đến hết.
