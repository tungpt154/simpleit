# Storyboard — ALG-06 (Lemo-Opuscar `pen-plotter`, 1080×1920, 24 fps, 67,54 s)

## Chữ trên màn hình (cho delta fact-check)
Chữ lấy từ script v2 trừ các nhãn **mới của phim** (đánh dấu ★). Số và code do `video/tools/make_onscreen.py` tính và assert (`research/code/*`). "Sống" = bút viết trực tiếp; "in sẵn" = đã có trên tờ.

| Nhịp | Chữ/số trên hình | Nguồn |
|---|---|---|
| 1 | Tiêu đề `Vì sao vòng lặp lồng nhau chưa chắc là O(n²)?` · `đoạn A: 1.000.000 lần` · `đoạn B: 1.000 lần` (số: nét đậm lại, sống) · code A (6 dòng), code B (8 dòng) in sẵn · nhãn `n = 1000 · số lần chạy (ops), không phải giây · code ví dụ, đã chạy` | script nhịp 1; E1 |
| 2 | In sẵn: `code ví dụ giả định, đã chạy bằng Python 3` · `đoạn A` / `đoạn B` + `ops += 1` · `đếm số lần, không đo giây` · ★ `mỗi vạch = 1 lần chạy`. Sống: `1 phép toán = 1 lần chạy` / `ops += 1`, vòng khoanh, vạch đếm | script nhịp 2 |
| 3 | Code A; ★ `n = 10 · mỗi chấm = 1 lần chạy ops += 1`; trục `j →`, `i ↓` (★); lưới 10×10, 100 chấm (E1 đếm); `n = 10 → 100`, `n = 100 → 10.000`, `n = 1000 → 1.000.000`; `n × n = n²`; `gấp đôi n → số lần ×4` | script nhịp 3; E1 |
| 4 | Code B; ★ nhãn bản đồ như trên; 10 chấm chéo; `n = 10 → 10`, `100 → 100`, `1000 → 1.000`; `gấp đôi n → số lần ×2`; `vòng trong chạy tổng cộng n lần` | script nhịp 4; E1 |
| 5 | Code `b_reset` (E2); ★ nhãn `đoạn B, j = 0 đặt trong vòng ngoài`; `j quay về 0 mỗi vòng` / `→ n(n+1)/2, bậc n²`; 55 chấm; `55`, `5.050`, `500.500` (E2) | script nhịp 5; E2 |
| 6 | `for j in range(i):` · ★ `biến thể: vòng trong` · `số lần vòng trong chạy: 0, 1, 2, …, n−1` / `(dài dần)` ★ `· mỗi chấm = 1 lần chạy` · 45 chấm (hàng i có i chấm: dài dần) · `0 + 1 + … + (n−1) = n(n−1)/2` · `45`, `4.950`, `499.500` · `bỏ hằng số 1/2 → vẫn O(n²)` | script nhịp 6; E1 |
| 7 | `for j in range(3):` · `3n` · 30 chấm · `30`, `300`, `3.000`. **Bỏ** chip phụ nhân đôi (script cho phép: "không đọc", nhịp chỉ 3,3 s) | script nhịp 7; E1 |
| 8 | `1. viết số lần vòng trong chạy cho từng i` · `2. cộng lại` · `3. bỏ hằng số và số hạng nhỏ` · ★ `Mẹo kiểm: gấp đôi n` · thước ×1…×5 không nhãn số · `≈×2 → gợi ý n` · `≈×4 → gợi ý n²` · `n log n cũng ≈×2,2` (E2) · `mẹo kiểm nhanh (heuristic), không phải chứng minh` | script nhịp 8; E1, E2 |
| 9 | `Đừng đếm số vòng lặp.` / `Hãy cộng số lần chạy.` · `A: 1.000.000` · `B: 1.000` · `(n = 1000, số lần chạy)`; hai thumbnail ★ (mẫu n = 10: hình vuông, đường chéo) | script nhịp 9 |
| 10 | `Follow kênh và ấn thích` / `để không bỏ lỡ video mới!` · `Giọng đọc tạo bằng TTS (AI)` | outro cố định |

Không có: "hai vòng lồng luôn O(n²)", số giây, "chứng minh được".

## Ngoại lệ ghi nhận (tràn safe zone / che chữ)
- Dầm và xe bút (y ≈ bút + 60…100) lướt ngang chữ in sẵn khi bút làm việc; sau mỗi tờ bút về nghỉ trên cùng.
- Giá bút (y 14–102) và ray hai bên (x < 48, > 1032) nằm ngoài vùng chữ.
- Phụ đề: thẻ giấy y ≈ 1312–1432, 40 px (dưới spec 44 px do khung đối xứng 720 px, mục mở của chủ kênh). Nhãn nhỏ 30 px, tiêu đề 46 px (dưới spec).
- Không có cận cảnh; zoom trôi ×1,000 → ×1,015 trong mỗi tờ.
