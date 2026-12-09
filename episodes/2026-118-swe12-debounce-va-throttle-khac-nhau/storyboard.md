# Storyboard · SWE-12 (countdown, Lemo-Opuscar, điều chỉnh cho mô phỏng)

1080×1920, **30 fps**, tâm x=540 (đo trên mp4: huy hiệu 539,5 · tiêu đề 539,0 · phụ đề 539,5 · chữ số đồng hồ 539 · CTA 539,5). Không chip mã tập. Số bằng chữ số. Chữ nhỏ ≥ 30 px; phụ đề 40 px, đáy ≤ y1436. Mọi số từ `research/code/onscreen.json`. Chi tiết cấu trúc, cue map, âm thanh: `video/TREATMENT.md`. Huy hiệu "Ví dụ giả định" cố định từ 0 đến hết nhịp 10 (67,5 s). Điều chỉnh có chủ ý so với STYLE.md: không tư liệu thật; giờ là giờ mô phỏng, đồng hồ tích theo event, mỗi ô có huy hiệu "MÔ PHỎNG · KHÔNG PHẢI GIỜ THẬT".

## Bảng nhịp (giây theo vo.json)

| Nhịp | Giây | Bố cục | Hình |
|---|---:|---|---|
| 1 Hook | 0,0–6,1 | hai ô bằng nhau | Kết quả in sẵn: 15 vạch event, vạch chạy 1700, 3600 / 0, 500, 1000, 3000; "2 lần", "4 lần" |
| 2 Đề bài | 6,1–14,1 | bằng nhau | vạch chạy mờ; 15 vạch hiện theo lời; tiêu đề đổi theo từng cụm |
| 3 Debounce | 14,1–20,7 | A mở rộng | sim 0→1200; mỗi event đồng hồ về 500 (flash viền) |
| 4 | 20,7–29,2 | A mở rộng | 1200→1700 đồng hồ về 0, khối đồng hồ lật cam; tua tới 3600 |
| 5 Throttle | 29,2–35,4 | B mở rộng | nhịp 500 ms, "tối đa 1 lần mỗi 500 ms" |
| 6 | 35,4–41,1 | B mở rộng | nổ 0, 500, 1000; tua; 3000; event giữa nhịp xám, ngắn |
| 7–8 | 41,1–49,5 | bằng nhau | thẻ "Ô tìm kiếm → debounce", "Scroll → throttle" |
| 9 Lưu ý | 49,5–59,6 | giấy | highlight quét từng hàng |
| 10 Tóm lại | 59,6–67,5 | bằng nhau → gộp một (64,8) | hai thẻ chốt; gộp |
| Outro | 67,5–71,6 | CTA | câu outro cố định + nhãn TTS |

Lặng thật (nhạc và foley về 0): ngay trước "ở 1700" (~26,0–26,4 s) và trước nhịp 9 (49,0–49,6 s).

## Chữ trên màn hình (N = chữ mới cần delta fact-check)

| Cảnh | Chữ | N |
|---|---|---|
| Mọi nhịp 1–10 | Ví dụ giả định | — |
| Hook, nhịp 3–10 (tiêu đề) | Debounce: 2 lần · Throttle: 4 lần | — |
| Nhịp 2 | 13 event · mỗi 100 ms · nghỉ · thêm 2 event · wait = 500 ms | — |
| Mỗi ô | DEBOUNCE · THROTTLE · "n lần" (đếm số lần chạy) | N |
| Mỗi ô | ○ MÔ PHỎNG · KHÔNG PHẢI GIỜ THẬT (huy hiệu đồng bộ) | N |
| Mỗi ô | CHỜ · ĐẾM · ĐẾM LẠI · CHẠY (trạng thái đồng hồ), "ms", chữ số đồng hồ 500→0 | N |
| Vạch chạy | 1700, 3600 / 0, 500, 1000, 3000 (từ onscreen.json) | — |
| Nhịp 3 | event mới = đếm lại | — |
| Nhịp 4 | Chạy ở: 1700, 3600 | — |
| Nhịp 5 | tối đa 1 lần mỗi 500 ms | — |
| Nhịp 6 | Chạy ở: 0, 500, 1000, 3000 | — |
| Nhịp 7 / 8 | Ô tìm kiếm → debounce · Scroll → throttle · MDN | — |
| Nhịp 9 | Mô hình đơn giản, không phải lodash · leading · trailing · lodash: throttle mặc định chạy cả đầu và cuối | — (đã duyệt, a/c của "Áp dụng sau gate") |
| Nhịp 9 | debounce → trailing, chạy ở cuối đợt · throttle → leading, chạy ở đầu đợt (lặp lại lời đọc) | N |
| Nhịp 10 | Debounce: chờ yên lặng · Throttle: tối đa 1 lần mỗi khoảng | — |
| Outro | Follow kênh và ấn thích / để không bỏ lỡ video mới! · Giọng đọc tạo bằng TTS (AI) | — |
| Outro | Mô phỏng giả định, không phải thư viện thật | N |
