# Storyboard — 2026-077-alg10-khong-dung-so-thuc-de-tinh-tien

- **Công cụ:** lemo-opuscar, style **`sketchnote`** (ứng viên đã gán; STYLE.md hợp, giữ nguyên). 1080×1920, 24 fps (ngoại lệ Lemo), trục x=540. Chi tiết dựng: `video/TREATMENT.md`.
- **Lời đọc:** Hải Đăng (VieNeu, TTS), `assets/audio/vo.vi/vo.json` 82,68 s; phim 83,88 s (giữ khung cuối 1,2 s). Nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối.
- **Script:** `script.vi.md` đã áp m1, m3, m4, m5 (tiêu đề giữ "số thực", VO nhịp 2 có "float, tức số thực dấu phẩy động"), m6; VO đã cắt 2 câu ở nhịp 3 và 7 (xem cuối `fact-check.md`). Nội dung kỹ thuật không đổi.
- **Style đã dùng ở các tập khác:** dark-keynote, dataviz, spreadsheet, game-show, ascii-crt, living-screencast, transit-map, whiteboard, oscilloscope-math (không trùng).

## Chữ trên màn hình (cần delta fact-check)

**A. Chữ có trong cột On-screen / code của script (giữ nguyên, chỉ đổi cách trình bày):**
- Nhịp 1 (**hook viết sẵn: toàn bộ chữ/số/code hiện trọn từ khung 0**; chỉ nét quệt vàng và vòng khoanh `4` được vẽ sau): tiêu đề `Vì sao không nên dùng số thực để tính tiền?` (ngắt thành 2 dòng); `print(0.1 + 0.1 + 0.1)` → `0.30000000000000004`; `print(0.1 + 0.1 + 0.1 == 0.3)` → `False`; nhãn "Mọi số tiền trong video là ví dụ giả định" (mảnh giấy cố định ở đầu khung, hiện suốt phim); "chạy thử · Python 3.9.6".
- Nhịp 2: `float = nhị phân` ⇒ (mũi tên vàng thay cho "→") `0.1 chỉ lưu gần đúng`; "đa số số thập phân không lưu chính xác / được dạng nhị phân"; "không phải bug của Python"; chip "đã nói ở tập 0.1 + 0.2" (tập `2026-061-alg01-0-1-cong-0-2`, tiêu đề "Vì sao 0.1 + 0.2 != 0.3?" — đã đối chiếu); "Python docs".
- Nhịp 3: `float`, `1.000.000 × 0.10 =`, `100000.00000133288`; "kết quả đo trên một máy, một thứ tự cộng"; "một lần chạy · Python 3.9.6"; `số nguyên cent`, `10000000 → 100000.00` (mũi tên bút); "giỏ 5 mục giả định: float in 25.64, đúng" / "nhưng không có gì đảm bảo".
- Nhịp 4: `19.99 → 1999 cent` (mũi tên vàng); `cents = 10 + 10 + 10`, `print(cents == 30)`, `True`; "chia vẫn cần quy tắc:", `10000 cent / 3 =`, `3334 + 3333 + 3333` (ba ô).
- Nhịp 5: `d = Decimal("0.1")`, `print(d + d + d == Decimal("0.3"))`, `True`; ✓ `Decimal("0.1")` · ✗ `Decimal(0.1)`; `Decimal(0.1) =` và `0.1000000000000000055511151231257827021181583404541015625` (57 chữ số, xuống 3 dòng 19 ký tự).
- Nhịp 6: `Decimal(1) / Decimal(3)` → `0.3333333333333333333333333333` (28 chữ số); `.quantize(Decimal("0.01"))`; "mặc định: 28 chữ số có nghĩa".
- Nhịp 7: subline "khuyến nghị: do quy tắc của hệ thống/nghiệp vụ quyết định, không phải mặc định thư viện" (theo đề xuất m2 của fact-check); `Decimal("7.325")` (từ chuỗi); `ROUND_HALF_UP 7.33`, `ROUND_DOWN 7.32`, `ROUND_UP 7.33`, `ROUND_HALF_EVEN 7.32 (mặc định)`; "Ví dụ giả định: 3 × 0.35, phí 8%": "làm tròn từng dòng 0.09", "làm tròn trên tổng 0.08".
- Nhịp 8: "(chữ số thập phân của đơn vị nhỏ nhất)"; `USD 2 · EUR 2 · VND 0 · JPY 0 · KWD 3` (bảng, VND/JPY tô xám); "Theo ISO 4217: VND có 0 chữ số thập phân, lưu thẳng số đồng"; "ISO 4217 List One (SIX), công bố 2026-09-17".
- Nhịp 9: `Số nguyên đơn vị nhỏ nhất,` / `hoặc` / `Decimal("chuỗi")` / `làm tròn = quyết định nghiệp vụ`; "Kiến thức lập trình, không phải tư vấn tài chính, pháp lý hay kế toán" (hiện từ 73,2 s đến hết phim ≈ 10,7 s: bản ở nhịp 9 và bản lặp lại ở khối outro).
- Outro: "Follow kênh và ấn thích để không bỏ lỡ video mới!" (`series/dinh-sinh/outro.vi.txt`); "Giọng đọc tạo bằng TTS (AI)".

**B. Chữ mới do phim thêm (nhãn dải băng, lấy từ lời đọc; cần delta fact-check):** `NGUYÊN NHÂN` (nhịp 2), `KHÔNG ĐẢM BẢO` (3), `CÁCH 1 · SỐ NGUYÊN` (4), `CÁCH 2 · DECIMAL` (5), `CẦN TỰ LÀM TRÒN` (6), `QUYẾT ĐỊNH NGHIỆP VỤ` (7), `ĐƠN VỊ NHỎ NHẤT` (8), `TÓM LẠI` (9); nhãn "float" / "số nguyên cent" trên hai thẻ nhịp 3 (cách gọi của script).
**Hình mang nghĩa không phải chữ:** khoanh chữ số `4` (hook); khoanh 11 chữ số sau `100000.` (nhịp 3); tô xám phần lệch của 57 chữ số (nhịp 5: các chữ số sau `0.1`); vạch cắt + tô xám sau `0.33` (nhịp 6: ý "cắt còn 2 chữ số", **không** in kết quả `0.33`); khoanh `7.33` và `7.32` (HALF_UP, DOWN); khoanh `0` ở VND và JPY.
**Mọi số tiền là ví dụ giả định; không có số liệu ngoài `research/code/output.txt` và ISO 4217 [S5].**

## Beat và khung (giây theo `timeline.json`)
| # | Giây | Lời đọc (rút gọn) | Hình |
|---|---|---|---|
| 1 | 0–8,2 | Cộng 0.1 ba lần… ra False; ví dụ giả định | hook có sẵn từ khung 0: dải tiêu đề, hộp code 2 dòng + 2 kết quả; quệt vàng mỗi `0.1` và khoanh `4` vẽ theo lời |
| 2 | 8,5–17,6 | nguyên nhân, nhị phân, không phải bug | dải "NGUYÊN NHÂN", float ⇒ 0.1 gần đúng, ghi chú, chip |
| 3 | 17,9–21,5 | không phải lúc nào cũng lộ ra | hai thẻ float / cent, giỏ 5 mục |
| 4 | 21,8–32,3 | cách 1: số nguyên | 19.99 ⇒ 1999 cent; code; chia 3 |
| 5 | 32,6–42,0 | cách 2: Decimal từ chuỗi; bẫy float | code, ✓/✗, 57 chữ số (ride the pen) |
| 6 | 42,3–48,7 | không tự làm tròn, quantize | 1/3, 28 chữ số, vạch cắt, quantize |
| 7 | 49,0–59,2 | làm tròn là quyết định nghiệp vụ | bảng 4 mode; 0.09 vs 0.08 |
| 8 | 59,5–71,9 | đơn vị nhỏ nhất theo ISO 4217 | bảng 5 tiền tệ, ghi chú, nguồn |
| 9 | 72,2–79,3 | tóm lại | hộp chốt, bút khoanh + quệt vàng, nhãn miễn trừ |
| 10 | 79,9–83,9 | outro | câu outro + nhãn TTS |

## Cận cảnh / tràn vùng an toàn (ghi theo luật)
- Không có cận cảnh > 1,08×. Ride the pen ở nhịp 5: 1,06×; đẩy câu chốt nhịp 9: 1,08×; các đẩy nhẹ khác ≤ 1,05×. Thông tin chính luôn hiện **trọn** trước khi máy đẩy.
- Dải băng tiêu đề (nhịp 1) có đuôi dải tràn ra x ≈ 180–900 là cạnh vùng an toàn (chỉ trang trí); chữ nằm trong. Phụ đề: đáy 1436 (≤ 1440), rộng ≤ ~620 px, tâm 540.
- Lệch tâm có chủ ý: bảng mode (nhịp 7), bảng tiền tệ (nhịp 8), khối code ba dòng số (nhịp 5), hai thẻ nhỏ (nhịp 7) canh trái/phải trong khung nhưng **khung** của chúng đối xứng quanh x=540.
