# TREATMENT — ALG-19 "Heap giúp lấy Top K nhanh như thế nào?" (Lemo-Opuscar · microgame · 1080×1920 · 24 fps)

Viết TRƯỚC khi mở `DEMO.md`. Lời đọc Hải Đăng (`vo.json` 75,34 s kể cả outro); phim = 75,34 + 1,2 s giữ = 76,54 s.

## Chọn style
Giữ `microgame` (chưa dùng ở ALG-01..20). Hợp vì nội dung tập là một vòng lặp lấy từng phần tử, so với `heap[0]`, thay hoặc bỏ: đúng ngữ pháp "lệnh → hành động → kết quả" của microgame; mỗi ý của script (đếm, công thức, đếm lần vào, lưu ý, tóm tắt) là một trò chơi riêng vẽ bằng một chất liệu khác. STYLE.md giữ nguyên, chỉnh ba điểm: (1) khổ dọc: sân khấu cố định + TV 720×660 ở giữa; (2) font: Titan One/Lilita One không có tiếng Việt → Be Vietnam Pro Black cho từ lệnh, Be Vietnam Pro + JetBrains Mono (OFL) cho chữ; (3) không có "mạng sống": dùng ngòi nổ đếm giờ (một nút mỗi nhịp nhạc) làm bộ đếm, vì "mất mạng" sẽ mang nghĩa không có trong script.

## Ba cấu trúc ứng viên
1. **Một ngày, từng giờ** (mỗi giờ một trò): không có trục thời gian trong nội dung. Loại.
2. **Hai người chơi luân phiên** (heap và sorted() đấu nhau): script không so tốc độ hai bên (cấm benchmark). Loại.
3. **Chuỗi microgame theo nhịp lời đọc, tăng tốc dần** (chọn): mỗi nhịp một trò, một chất liệu, từ lệnh làm "phụ đề lệnh"; tempo nhạc 100 → 138 BPM, tốc độ bước hình của nhân vật 8 → 12 → 24 fps; kết quay về sân khấu (hai thẻ tóm tắt) rồi TV tắt.

## Cung
Mở: sân khấu đã đủ chữ/số ở khung 0 (tiêu đề, nhãn giả định, từ lệnh "LẤY TOP 3!", danh sách 8 điểm trong TV terminal). Giữa: nhóm 3 ô + chú gác cửa đứng trên ô nhỏ nhất = `heap[0]` (chấm vàng trước ngực + mũ lưỡi trai = hai nét giữ qua mọi chất liệu); chạy thử từng điểm bằng pixel; kết quả hiện bằng thẻ code. Ngoặt: nhịp 5 (đếm lần vào; "tăng dần" tô đầy thanh). Kết: hai thẻ (Theo mình / theo docs) rồi TV thu thành một vạch, tắt.

## Chất liệu theo nhịp
| Nhịp | Từ lệnh | Chất liệu | Ý |
|---|---|---|---|
| 1 | LẤY TOP 3! | terminal hổ phách | 1.000.000 điểm → cần 10; 8 điểm ví dụ; k = 3 |
| 2 | GIỮ NHÓM 3! | sáp màu | sắp xếp hết ≈ n log n; nhóm k + người yếu nhất |
| 3 | NHỎ NHẤT Ở GỐC! | bản vẽ kỹ thuật | min-heap, heap[0] = người yếu nhất, k = 3 |
| 4 | CHẠY THỬ! | pixel (+ thẻ code) | 8 điểm vào/thay/bỏ; dải heap[0]; kết quả |
| 5 | TỐN BAO NHIÊU? / ĐẾM LẦN VÀO! | Swiss rồi riso | log k, n log k (suy ra), 131 vs 100000 |
| 6 | HAI LƯU Ý! | giấy cắt | heap[0] ≠ danh sách sắp xếp; dòng 10; tuple tie-break |
| 7 | KHÔNG LUÔN THẮNG! / TÓM LẠI! | sân khấu (phẳng, bóng cứng) | hai thẻ tóm tắt |
| 8 | — | sân khấu | outro, nhãn TTS, TV tắt |

## Màu (mỗi hue một nghĩa)
Sân khấu: tím sẫm + tia nắng; hồng đậm = chỉ từ lệnh; **vàng = chỉ heap[0]** (ô nhỏ nhất, chấm trên ngực nhân vật, ô trong dải heap[0], nhãn gốc ở bản vẽ); lục lam = khung TV + ngòi nổ; xanh lá/đỏ chỉ cho dấu ✓ và dấu so sánh `>`/`<` trong nhịp 4. Mỗi chất liệu có bảng màu riêng của nó.

## Nhịp, camera
Camera cố định; chuyển trò = đẩy vào/thu ra màn hình TV (0,24/0,27 s) kèm tối nhẹ, không mờ dần, không khung trống. Hai điểm lặng thật (nhạc + foley = 0): 35,99–36,46 (sau ✓), 47,20–47,57 (trước "chỉ 131"), 67,62–68,24 (trước "Tóm lại"). Ngòi nổ: tia lửa đi hết một nhịp lời.

## Nhạc / âm thanh
Groove: bass pizzicato (contrabass), marimba arpeggio, kèn trumpet staccato (stab ở mỗi từ lệnh), kick/hat tổng hợp; tick/pop/kalimba cho từng bước, glockenspiel cho mốc; whoosh khi đổi trò. BPM theo nhịp: 100, 106, 112, 118, 124, 130, 138. Lời hơn nhạc ≈ 11 dB (RMS), nhạc −45% khi có lời; chuẩn −14 LUFS (`scripts/loudnorm.py`, TP −2,5).

## Phụ đề, chữ
Phụ đề là thẻ kem bo góc, viền tối, bóng cứng, 40 px, ≤ 2 dòng × 30 ký tự, đáy y=1436, canh x=540; từ lệnh chỉ nằm trên hình (không vào .srt). Cỡ chữ nhỏ nhất 30 px (nhãn), 27 px cho code trong thẻ code (dòng dài nhất 38 ký tự; xem BUILD-NOTES).

## So với DEMO.md (đọc sau treatment): khác 5/6 mục
Cấu trúc (giải thích có số liệu theo thứ tự lời đọc, không câu chuyện học viên + vòng "boss") · mở đầu (khung 0 hiện đủ thông tin trên sân khấu, không bắt đầu giữa một trò) · cú signature (nhóm 3 ô: ô cũ rời → ô còn lại trượt → ô mới hiện; không phải ba guồng quay) · đường máy (khung cố định đối xứng suốt phim, không insert/lật ô) · nhạc (bass pizzicato + marimba + trumpet stab, kick/hat tổng hợp; không có slap bass/kit/funk). Giống: sân khấu cố định, từ lệnh, ngòi nổ, chuyển qua TV, tăng tốc BPM + fps nhân vật, ba mảng lặng thật, chất liệu riêng cho mỗi trò.
