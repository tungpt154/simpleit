# Storyboard — ALG-19 "Heap giúp lấy Top K nhanh như thế nào?" (Lemo-Opuscar · microgame · 1080×1920 · 24 fps · 76,54 s)

Nguồn: `script.vi.md` (đã qua fact-check kèm "Delta sau gate"), `assets/audio/vo.vi/vo.json` (75,34 s kể cả outro), `video/timeline.json`. Mọi chữ/số/code của bài toán chép từ `script.vi.md` và `research/code/` (số tính bằng `video/tools/make_onscreen.py`, có assert). Xem `video/TREATMENT.md`.

## Chữ trên màn hình
Chữ ở cột "Nguồn" = `script.vi.md` (nguyên văn hoặc ngắt dòng/ghép từ vài mục của cột On-screen). Dòng **MỚI** là chữ của phim, cần delta fact-check.

| # | Nhịp | Chữ trên hình | Nguồn |
|---|---|---|---|
| 1 | cả phim | `Heap giúp lấy Top K nhanh như thế nào?` (2 dòng) | script, tiêu đề |
| 2 | cả phim | `Mọi dữ liệu trong video là ví dụ giả định` | script, nhãn |
| 3 | 1 | `1.000.000 điểm`, mũi tên ↓ (nét), `cần 10 điểm cao nhất` (= `1.000.000 điểm → cần 10 điểm cao nhất` xuống dòng) | script |
| 4 | 1 | `scores =` + 8 ô `52 91 17 88 64 95 30 77` (= `scores = [52, 91, 17, 88, 64, 95, 30, 77]` vẽ thành ô), `k = 3` | script / code dòng 12 |
| 5 | 2 | `sắp xếp hết ≈ n log n`; `giữ nhóm k điểm cao nhất`; `so điểm mới với người yếu nhất` (bỏ dấu `·` giữa hai vế vì xuống dòng) | script |
| 6 | 2 | 3 ô nhóm `91 52 17`, ô `88`, dấu `>` | hình minh hoạ, số từ `output.txt` (nhóm sau bước 3, điểm thứ 4 = 88 > heap[0] = 17) |
| 7 | 2 | `nguồn: tập ALG-09 · Python docs heapq` | **MỚI**, rút từ SourceTag của nhịp 2 (S4 / S1) |
| 8 | 3 | `min-heap: cha <= con`, `→ nhỏ nhất ở gốc heap[0]`, `heapq = min-heap`, `k = 3 → heap giữ tối đa 3 phần tử` | script |
| 9 | 3 | `heap[0] = người yếu nhất` + cây 17 / 91, 52 | script (m2 delta) ; cây = heap thật sau 3 lần `heappush` (`[17, 91, 52]`, assert) |
| 10 | 4 | `heap[0] sau mỗi điểm` (nhãn dải) + dải `52 52 17 52 64 88 88 88` | **MỚI** nhãn; dải theo script |
| 11 | 4 | `nhóm (xếp giảm dần để dễ nhìn,` / `không phải mảng heap thật)` | script (delta m2) |
| 12 | 4 | `bỏ ngay (so với heap[0] = 88)`; nhãn `heap[0]` trong ô nhỏ nhất; dấu `>` / `<` giữa điểm đang xét và nhân vật | script; `heap[0]` + `>`/`<` là chú thích hình |
| 13 | 4 | dòng đang chạy: `for x in nums:`, `heapq.heappush(heap, x)`, `elif x > heap[0]:`, `heapq.heapreplace(heap, x)` | code `snippet.py` |
| 14 | 4 | Thẻ code đủ 14 dòng, dòng 12 và dòng 14 xuống dòng (không đổi lời code), đầu ra `[95, 91, 88]`, dấu ✓ | `snippet.py`, `snippet_output.txt` |
| 15 | 5 | `mỗi lần chỉnh heap ≈ log k`; `tổng tối đa ≈ n log k`; `(suy ra, trường hợp xấu)`; `so với sắp xếp hết ≈ n log n` | script (delta m3) |
| 16 | 5 | `n = 100000, k = 10`; `ngẫu nhiên: 131 lần vào heap`; `tăng dần: 100000 lần (= n)` (số do code ra) | script / `output.txt` |
| 17 | 5 | nhãn 3 dòng: `một lần chạy thử (seed 7,` / `Python 3.9.6), phụ thuộc dữ liệu` / `· không phải benchmark` | script |
| 18 | 5 | `thanh nhỏ vẽ to hơn thật` | **MỚI** (thanh 131/100000 = 0,131% rộng chưa tới 1 px, vẽ 8 px) |
| 19 | 6 | `heap[0] = nhỏ nhất trong nhóm` / `≠ danh sách đã sắp xếp`; nhãn `nhóm`, `đã sắp xếp`; 3 ô lộn xộn `88 95 91` và bậc thang `95 91 88` | script; nhãn hai cụm **MỚI**; không vẽ như mảng heap thật |
| 20 | 6 | `muốn thứ tự →`, `sorted(heap, reverse=True)`, thẻ code dòng 3–10 sáng dòng 10, `dòng 10 của code đầy đủ` (**SỬA 2026-12-06**, trước là `dòng 10 của code`; thẻ chỉ trích dòng 3–10 nên thêm "đầy đủ" để số dòng 10 khớp bản code 14 dòng) | script / code |
| 21 | 6 | `tuple trùng điểm →`, `có thể cần bộ đếm tie-break`, `(theo docs)`; hai ô `88` `88` với bộ đếm `0` `1` | script (delta m4); hình ô và số đếm là **MỚI** (minh hoạ, không có tuple thật trên code) |
| 22 | 7 | `n nhỏ / k gần n →` `sorted() thường đủ dùng`; nhãn `n nhỏ: Theo mình`, `k gần n: theo docs` | script (delta m5) |
| 23 | 7 | `k nhỏ so với n →` `min-heap cỡ k`; `nguồn: Python docs heapq` | script |
| 24 | 1–7 | Từ lệnh: `LẤY TOP 3!`, `GIỮ NHÓM 3!`, `NHỎ NHẤT Ở GỐC!`, `CHẠY THỬ!`, `TỐN BAO NHIÊU?`, `ĐẾM LẦN VÀO!`, `HAI LƯU Ý!`, `KHÔNG LUÔN THẮNG!`, `TÓM LẠI!` | **MỚI** (mô tả nhịp, không khẳng định kỹ thuật) |
| 25 | 8 | `Follow kênh và ấn thích để không bỏ lỡ video mới!` (3 dòng); `Giọng đọc tạo bằng TTS (AI)` | outro cố định |

## Danh sách cảnh
| Cảnh | Giờ | Từ lệnh | Chất liệu | Hình |
|---|---|---|---|---|
| 1 | 0–7,66 | LẤY TOP 3! | terminal hổ phách | khung 0 đủ chữ; 8 ô rung ở "sắp xếp cả 1 triệu điểm", ba ô lớn nhất bật lên ở "Không nhất thiết" |
| 2 | 7,66–17,48 | GIỮ NHÓM 3! | sáp màu | hàng 8 ô; "sắp xếp hết ≈ n log n"; nhóm 91, 52, 17 + gác cửa; ô 88 so với người yếu nhất |
| 3 | 17,48–24,66 | NHỎ NHẤT Ở GỐC! | bản vẽ | bốn dòng chữ, cây 3 nút, gốc vàng "heap[0] = người yếu nhất" |
| 4 | 24,66–36,40 | CHẠY THỬ! | pixel + thẻ code | 8 điểm lần lượt: 3 vào thẳng, 88/64/95 thay, 30/77 bỏ; dải heap[0]; thẻ code + `[95, 91, 88]` + ✓ |
| 5 | 36,40–52,92 | TỐN BAO NHIÊU? → ĐẾM LẦN VÀO! | Swiss rồi riso | ba công thức; hai thanh 131 và 100000 |
| 6 | 52,92–62,90 | HAI LƯU Ý! | giấy cắt | nhóm ≠ bậc thang sắp xếp; dòng 10; hai ô trùng điểm + bộ đếm |
| 7 | 62,90–72,54 | KHÔNG LUÔN THẮNG! → TÓM LẠI! | sân khấu | thẻ trên "n nhỏ / k gần n" + hai nhãn; thẻ dưới "k nhỏ → min-heap cỡ k" |
| 8 | 72,54–76,54 | — | sân khấu | thẻ outro, nhãn TTS, TV thu thành vạch rồi tắt |

## Sửa theo QA 2026-12-06
M1: nhãn `heap[0]` (30 px, giãn chữ −2,6 px, đặt cao hơn, số 88 nâng lên) hở ≥ 12 px với viền ô vàng. m1: dòng nhãn dưới nhóm dãn thêm 2–6 px. m2: dấu `>`/`<` hiện cùng chip điểm đang xét và mờ cùng chip (không đứng một mình). m3: thẻ code nhịp 4 vào sớm 0,4 s (≈ 33,6 s, sau "bỏ ngay" đã nói xong phần chính), hiện ≈ 2,8 s; tiếng whoosh dời theo. m4: nhãn đổi như bảng trên. Không sửa (ghi ngoại lệ): m5 TV tắt kẻ vạch ngang qua chữ outro ≈ 0,1 s ở 76,0–76,4 s, sau khi outro đã đọc xong (75,4 s) và nhãn TTS nằm ngoài TV; m6 chữ code 27 px / nhãn nhỏ nhất 30 px: chủ kênh quyết (xem BUILD-NOTES).

## Căn giữa và ngoại lệ
Mọi khối (tiêu đề, nhãn, từ lệnh, TV, thẻ phụ đề, outro) tâm x=540; cụm trong TV (hàng 8 ô, 3 ô nhóm, cây, hai thẻ) đối xứng quanh 540; nhân vật đứng trên ô cuối trong phạm vi của ba ô nên không lệch cụm. Ngoại lệ ghi nhận: (1) chuyển trò và TV tắt (≈ 0,27 s mỗi lần) co/giãn màn hình; (2) thẻ code dùng chữ 27 px (dòng 38 ký tự trong màn hình 672 px), nhãn nhỏ nhất 30 px (chờ chủ kênh duyệt như ALG-17); (3) từ lệnh vẽ nghiêng −2,6° (phong cách), tâm chữ vẫn 540.
