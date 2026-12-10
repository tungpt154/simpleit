# Storyboard — IT-16 "Mutex và Semaphore khác nhau?" (Lemo-Opuscar · microgame · 1080×1920 · 24 fps)

Dựng theo `video/TREATMENT.md`. Mốc thời gian theo `assets/audio/vo.vi/vo.json` + `video/words.json` (tổng lời đọc 69,0 s; phim 70,2 s). Style: microgame (lý do trong TREATMENT). Camera: khung cố định đối xứng x=540; đổi trò bằng đẩy vào/thu ra TV; trượt ngang trong màn hình ở nhịp 8. Cỡ chữ nhỏ nhất 30 px; code 30 px (thấp hơn 34 px của docs/04: mục mở chờ chủ kênh); phụ đề 40 px.

## Chữ trên màn hình (cần delta fact-check cho các dòng đánh dấu MỚI)
| Chữ | Nhịp | Nguồn | Trạng thái |
|---|---|---|---|
| Mutex và Semaphore khác nhau? (tiêu đề) | cả phim | tiêu đề tập | MỚI (chỉ tiêu đề) |
| Ví dụ giả định (cờ) | 1 và 4–6 | script nhịp 1, 4, 6 | trong script |
| Từ lệnh: CHỌN CÔNG CỤ! · VÀO VÙNG GĂNG! · AI MỞ KHOÁ? · KHOÁ LẠI! · ĐẾM CHỖ! · GIÀNH MÁY IN! · GIỚI HẠN! · CÓ CHỦ KHÔNG? · TÓM LẠI! | 1–9 | nhãn của phim, không phát biểu thêm | MỚI (nhãn) |
| Phòng họp · 1 chỗ · → mutex · 3 máy in · 3 chỗ · → semaphore | 1 | script nhịp 1 | trong script |
| Mutex = loại trừ tương hỗ · Vùng găng (critical section): 1 luồng · Các luồng khác: chờ | 2 | script nhịp 2 | trong script |
| Mutex POSIX: có chủ sở hữu (owner) · Luồng khác mở khoá → không xác định hoặc lỗi · (tuỳ loại) · dấu ? và ✗ cạnh luồng B | 3 | script nhịp 3; không ghi "NORMAL = lỗi" | trong script (? và ✗ minh hoạ "không xác định hoặc lỗi") |
| Python 3 · 10 dòng code của lock_counter.py (bỏ comment, rút gọn) · ô 1–4 (4 luồng) · counter = 400000 | 4 | `research/code/`, chạy thật; chỉ giữ phần số của dòng in | trong script |
| Semaphore = bộ đếm · acquire: đếm −1 · release: đếm +1 · Đếm = 0 → chờ · Semaphore(3) · số đếm 3/2/1/0 và 3 thẻ vàng | 5 | script nhịp 5 | trong script |
| 3 dòng của semaphore_limit.py (sem = …, def use_printer(i):, with sem:) · 3 máy in · 8 luồng · peak concurrent = 3 | 6 | `research/code/`, chạy thật | "8 luồng", "3 máy in" có trong VO |
| Giới hạn đồng thời · Ví dụ trong tài liệu Python: giới hạn số kết nối tới database server · 5 ô · Nguồn: Python docs | 7 | script nhịp 7; chỉ ghi "5 ô", không ghi Semaphore(5) | trong script |
| Semaphore nhị phân · khởi tạo 1 · dùng như khoá | 8a | script nhịp 8 | trong script |
| Mutex POSIX: có chủ sở hữu · Python Lock / semaphore: thường không (không dùng dấu =) · Tuỳ thư viện | 8b | script nhịp 8; chìa vàng = có chủ, vòng đứt = không (minh hoạ) | trong script |
| Mutex: 1 luồng · Semaphore: tối đa N luồng · Chủ sở hữu: xem tài liệu thư viện | 9 | script nhịp 9 | trong script |
| Follow kênh và ấn thích để không bỏ lỡ video mới! · Giọng đọc tạo bằng TTS (AI) | 10 | outro cố định | cố định |

Ghi chú: không hiện "NORMAL = lỗi"; không hiện `Semaphore(5)`; ở nhịp 8 không có dấu "=" nối Python Lock và semaphore; không chuỗi in không dấu ("ky vong", "toi da").

## Bảng nhịp
| # | Thời gian | Từ lệnh | Chất liệu | Hình |
|---|---|---|---|---|
| 1 | 0–9,0 | CHỌN CÔNG CỤ! | sáp màu | hai vế 1 chỗ / 3 chỗ, đủ chữ từ khung 0; luồng nảy lên theo "1 người", "3 người"; gạch chân mutex, semaphore |
| 2 | 9,0–16,4 | VÀO VÙNG GĂNG! | bản vẽ | luồng A vào phòng, cửa đóng (vạch vàng), B và C chờ, va nhẹ |
| 3 | 16,4–23,8 | AI MỞ KHOÁ? | pixel | thẻ A trên hòm; B với tay: ? rồi ✗ |
| 4 | 23,8–30,0 | KHOÁ LẠI! | terminal | code gõ từng dòng; 4 ô luồng sáng lần lượt; lặng 26,41–26,90; counter = 400000 + ✓ |
| 5 | 30,0–38,0 | ĐẾM CHỖ! | riso | số đếm 3 → 2 → 1 → 2 → 1 → 0 → 3, thẻ vàng mất/hiện, luồng chờ khi = 0 |
| 6 | 38,0–43,2 | GIÀNH MÁY IN! | giấy cắt | 8 luồng, 3 vào máy in, đổi lượt; peak concurrent = 3 + ✓ |
| 7 | 43,2–49,4 | GIỚI HẠN! | Swiss | 5 ô kết nối lần lượt đầy |
| 8 | 49,4–58,7 | CÓ CHỦ KHÔNG? | terminal → thẻ phẳng | nhị phân = 1; trượt ngang sang hai thẻ; chữ "Tuỳ thư viện"; lặng 48,92–49,46 |
| 9 | 58,7–66,2 | TÓM LẠI! | sân khấu | ba thẻ: 1 luồng · N luồng · xem tài liệu; lặng 58,32–58,80 |
| 10 | 66,2–70,2 | — | sân khấu | outro, nhãn TTS, TV tắt |


Ghi chú sau QA lần 1 (2026-12-08): nhịp 2 đặt luồng B bên trái cửa và luồng C bên phải phòng để cụm hình đối xứng quanh x=540; nhịp 4 và 6 dòng kết quả có hai dấu ✓ hai bên (đối xứng); hàng chờ nhịp 6 dồn về giữa mỗi khi một luồng rời hàng. Không đổi chữ.

Lệch tạm có chủ ý (QA lần 2, m8): ở nhịp 6, mỗi lần một luồng rời hàng (39,12; 39,67; 40,21; 41,17; 41,92 s) các luồng còn lại lệch tối đa +35 px ở khung đầu rồi khép về x=540 trong khoảng 0,2 s; trạng thái đứng đối xứng quanh 540.
