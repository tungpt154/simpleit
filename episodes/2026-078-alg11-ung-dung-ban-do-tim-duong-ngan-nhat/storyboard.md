# Storyboard — ALG-11 (Lemo-Opuscar · risograph · 1080×1920 · 24 fps)

Style: `risograph` (không dùng `map-explainer`: cần dữ liệu bản đồ/ảnh vệ tinh thật, tập này chỉ có đồ thị/lưới giả định; xem `video/TREATMENT.md`). Mốc thời gian: `video/timeline.json` (từ `vo.json` + Whisper). Mực: xanh = đồ thị/chữ/Dijkstra; hồng = A*; vàng = đường tìm được/đích; tím (xanh+hồng) = ô cả hai mở.

## Chữ trên màn hình (chữ MỚI của phim cần delta fact-check được đánh dấu MỚI)
| Nhịp | Chữ | Nguồn |
|---|---|---|
| 1 | `Ứng dụng bản đồ tìm đường ngắn nhất thế nào?` (2 dòng) · `A-B = 4` · `A-C-B = 1 + 2 = 3` · `Đồ thị và số là ví dụ giả định` · trọng số 4,1,2,1,5,3 | script nhịp 1 |
| 2 | `giao lộ = nút` · `đoạn đường = cạnh` · `trọng số = chi phí (độ dài, thời gian...)` (2 dòng) · `Cách mô hình hoá phổ biến (diễn giải)` · `Đường ngắn nhất = tổng chi phí nhỏ nhất theo trọng số đã chọn` (2 dòng) | script nhịp 2 |
| 3 | `Dijkstra (1959): mở nút có tổng chi phí nhỏ nhất` (2 dòng) · `A 0 → C 1 → B 3 → D 4 → E 7` · `A-C-B-D-E = 7` · `Dijkstra 1959 · chạy thử Python 3.9.6` · nhãn số trên nút (0, 1, 3, 4, 7; số dự kiến 4→3 và 6→4 bị gạch) **MỚI: số dự kiến 6 (C-D 1+5) và việc gạch 4→3** (diễn đạt "B đổi 4 → 3 rồi mới được chốt" của script; 6 = 1 + 5 từ research/code) | script nhịp 3 |
| 4 | Code `snippet.py` dòng 1–14 (nguyên văn; dòng `heapq.heappush(pq, (d + w, v))` xuống dòng, chữ 28 px; dòng 16–22 khai báo/gọi/assert **không hiện**) · `{'A': 0, 'B': 3, 'C': 1, 'D': 4, 'E': 7}` · **MỚI**: `Python 3.9.6`, `Kết quả` | script nhịp 4 |
| 5 | `Dijkstra giả định trọng số không âm` (2 dòng) · `đích cách 9 bước` · số đếm 1…`55` + **MỚI** `nút mở` · `Lưới 10x10 giả định, không tường` · `số nút phụ thuộc cách phá hoà` · `Sedgewick & Wayne, mục 4.4` | script nhịp 5 |
| 6 | `f = g + h` · `g: chi phí đã đi · h: ước lượng còn lại` · `h = Manhattan (lưới 4 hướng)` · `Đường chim bay là ví dụ h cho đường bộ; lưới này dùng Manhattan` (2 dòng; **bỏ mã [S3]**) · `h không đánh giá quá cao` / `→ đường vẫn tối ưu` · `A* mở 10 nút` (số đếm 1…10) · `Dijkstra 55 nút · cùng chi phí 9` | script nhịp 6 |
| 7 | `Dijkstra 92 nút` · `A* 82 nút` · `cùng chi phí 25` · `Lưới có tường 8 ô (giả định)` · `Có tường: lợi giảm (92 so với 82);` `số nút phụ thuộc lưới và cách phá hoà` · S-A-G: trọng số 10, 1, 1 · `h(A) = 100 quá cao` · `A* trả 10 · tối ưu là 2` | script nhịp 7 |
| 8 | `OSRM` · `có pipeline Contraction Hierarchies và Multi-Level Dijkstra` (3 dòng) · `Valhalla` · `dựa trên A* (gồm A* hai chiều)` (2 dòng) · `Chỉ nói về hai engine mã nguồn mở, không nói về ứng dụng thương mại` (2 dòng) | script nhịp 8 |
| 9 | `Đồ thị có trọng số` · `Dijkstra: chi phí tăng dần` · `A*: thêm ước lượng h` (ba dòng, bỏ dấu "·" ngăn cách) · `Ví dụ giả định, đơn giản hoá cho dễ hiểu` | script nhịp 9 |
| 10 | `Follow kênh và ấn thích để không bỏ lỡ video mới!` · `Giọng đọc tạo bằng TTS (AI)` | outro cố định |
Phụ đề burned-in = lời đọc (≤ 2 dòng × 30 ký tự).

## Nhịp
| # | Thời gian | Hình | Mốc |
|---|---|---|---|
| 1 | 0–7,4 | Đồ thị 5 nút đủ trọng số; cạnh A-B dày lên ở "đi thẳng", dải vàng A-C-B vẽ ra ở "vòng qua C" | b1_direct, b1_via |
| 2 | 7,4–14,2 | Đồ thị thu nhỏ lên trên; ba thẻ sáng theo lời, tương ứng nút/cạnh/nhãn trọng số nảy | b2_node/edge/w |
| 3 | 14,2–23,9 | Nút đặc dần A, C, B, D, E theo lời; số dự kiến; dải vàng A-C-B-D-E | b3_A…b3_E |
| 4 | 23,9–31 | Thẻ code; ba cụm dòng sáng ngược màu | b4_pop/noi/push/bo |
| 5 | 31–38,9 | Lưới 10×10 loang từng ô, đếm tới 55; đường vàng 9 bước | tDij |
| 6 | 38,9–49,3 | Tấm hồng quét vào; f = g + h; L Manhattan; 10 ô tím trên hàng đầu | tAst |
| 7 | 49,3–58,7 | Lưới có tường 92/82; S-A-G h quá cao | tDw, tAw |
| 8 | 58,7–64,2 | Hai thẻ engine | b8_osrm, b8_val |
| 9 | 64,2–70,8 | Ba dòng tóm tắt; vạch hồng rút | b9_* |
| 10 | 70,8–74,8 | Outro + nhãn TTS | beat10 |

Không có chỗ lệch tâm có chủ ý: mọi cụm chính, tiêu đề, phụ đề và outro trên x=540 (nhãn "Dijkstra/A*" ở nhịp 7 đặt đối xứng x=265/815 quanh lưới).


## Ngoại lệ đã biết (sau QA lần 1)
- Poster = khung hook t 4,5 s (đủ tiêu đề, nhãn giả định). Không có chữ MỚI nào ở lần sửa này (chỉ đổi thời điểm hiện nhãn "Dijkstra"/"A*" nhịp 7 sớm hơn ~1,4 s, cùng chữ cũ).
- Code nhịp 4 cỡ 28 px, chỉ dòng 1–14: chủ kênh quyết (giữ).
- Giật tấm hồng ~10 px ở 48,6–49,3 s và khung chuyển 39,0 s: hiệu ứng riso có chủ ý.
- Vỏ gần ALG-20: đã đổi giấy/cách in chữ (TREATMENT.md), còn lại chủ kênh quyết.
