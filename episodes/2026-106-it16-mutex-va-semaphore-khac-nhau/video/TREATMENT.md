# TREATMENT — IT-16 "Mutex và Semaphore khác nhau?" (Lemo-Opuscar · microgame · 1080×1920 · 24 fps)

Viết TRƯỚC khi mở `DEMO.md`. Lời đọc Hải Đăng (`vo.json` 69,0 s kể cả outro, ngắn hơn mục tiêu, không kéo dài); phim = 69,0 + 1,2 s giữ = 70,2 s. Khoảng lặng của phim đến từ ba chỗ nghỉ thật của lời đọc, không thêm lời.

## Chọn style
Giữ `microgame`. Lý do: nội dung là một phép so sánh hai công cụ qua hai "màn chơi" (phòng họp 1 chỗ, 3 máy in): đúng ngữ pháp "lệnh → một hành động → một kết quả"; mỗi ý của script (vùng găng, chủ sở hữu, đếm đúng, bộ đếm, giành máy in, giới hạn kết nối, nhị phân, tóm lại) là một trò riêng vẽ bằng một chất liệu khác, nên mắt không phải đọc một khối chữ liền 69 giây. Hai nét microgame trực tiếp ăn nghĩa: **bộ đếm "chỗ"** (semaphore là số chỗ còn lại) và **tăng tốc**. Chỉnh bốn điểm so với STYLE.md: (1) khổ dọc: sân khấu cố định, TV 720×660 ở giữa; (2) font: Titan One/Lilita One không có tiếng Việt → Be Vietnam Pro Black cho từ lệnh, Be Vietnam Pro + JetBrains Mono (OFL) cho chữ; (3) không có "mạng sống": thua một mạng mang nghĩa lỗi mà script không nói, nên chỉ dùng ngòi nổ đếm giờ; (4) lệnh chỉ là nhãn tiêu đề, không phát biểu thêm điều gì. Kiểm tra STYLE.md với dọc 1080×1920 và code đọc được: được (thẻ code 30 px, ≥ 27 px của tập đã qua QA). Không đổi style: microgame không trùng các tập láng giềng đã dựng (SWE-05, SWE-06 circuit-board; IT-11…IT-15 chưa dựng hoặc dùng style khác theo danh sách của người giao việc).

## Ba cấu trúc ứng viên
1. **Hai người chơi luân phiên** (người chơi "mutex" và người chơi "semaphore", bảng điểm kéo co): script không so hơn thua hay tốc độ (cấm "mutex nhanh hơn"), nên hai bên đấu nhau sẽ thêm khẳng định. Loại.
2. **Một chuỗi chuyển tiếp** (kết quả của trò trước là vật được trao sang trò sau: chìa khoá → bộ đếm → máy in): đẹp nhưng nhịp lời đọc có nhiều ý cắt rời (tài liệu, POSIX, nhị phân) không có vật chung. Loại.
3. **Chuỗi microgame theo nhịp lời đọc, tăng tốc dần, mở bằng một khung có đủ hai vế** (chọn): mỗi nhịp một trò, một chất liệu, một từ lệnh; tempo nhạc 100 → 138 BPM, tốc độ bước hình của nhân vật 8 → 12 → 24 fps; hai chỗ "1 chỗ" và "3 chỗ" của khung 0 là hai vế được gọi lại ở nhịp cuối.

## Logline và cung
Một cái khoá cho 1 người, một bộ đếm cho N người; còn "có chủ sở hữu không" thì tuỳ thư viện.
- **Mở**: khung 0 hiện đủ thông tin: tiêu đề, cờ "Ví dụ giả định", từ lệnh "CHỌN CÔNG CỤ!", trong TV hai vế đối xứng quanh x=540: "Phòng họp: 1 chỗ → mutex" bên trái, "3 máy in: 3 chỗ → semaphore" bên phải; cả hai mép của TV thấy rõ.
- **Giữa**: nhịp 2 và 3 (mutex: vùng găng, chủ sở hữu), nhịp 4 (mã thật, kết quả), nhịp 5 (bộ đếm 3 → 0 → +1), nhịp 6 (8 luồng, 3 máy in), nhịp 7 (tài liệu Python, 5 ô).
- **Ngoặt**: nhịp 8: từ "khoá có chủ" sang "không chủ" (hai thẻ POSIX và Python Lock / semaphore), kết bằng chữ "tuỳ thư viện".
- **Kết**: hai ô "1 luồng" và "N luồng" trở lại sân khấu (gọi lại khung 0), dòng "Chủ sở hữu: xem tài liệu thư viện", TV tắt.

## Benchmark
Học: nhịp ra lệnh–làm–chốt kết quả của các trò chơi ngắn kiểu bàn tiệc (từ lệnh là tiếng hô và là nhịp); cách bảng điểm gánh cảm xúc không cần lời. Không lấy: nhân vật, giao diện, nhạc, trò cụ thể của series game nào.

## Chất liệu theo nhịp
| Nhịp | Từ lệnh | Chất liệu | Ý (nguồn script) |
|---|---|---|---|
| 1 | CHỌN CÔNG CỤ! | sáp màu | phòng họp 1 chỗ → mutex; 3 máy in 3 chỗ → semaphore; giả định |
| 2 | VÀO VÙNG GĂNG! | bản vẽ kỹ thuật | mutex = loại trừ tương hỗ; vùng găng: 1 luồng; luồng khác chờ |
| 3 | AI MỞ KHOÁ? | pixel | POSIX: có chủ sở hữu; luồng khác mở khoá → không xác định hoặc lỗi (tuỳ loại) |
| 4 | KHOÁ LẠI! | terminal hổ phách | `with lock`, 4 luồng, `counter = 400000` (máy chạy thật) |
| 5 | ĐẾM CHỖ! | riso | semaphore = bộ đếm; acquire −1; release +1; 0 thì chờ; Semaphore(3) |
| 6 | GIÀNH MÁY IN! | giấy cắt | 8 luồng, 3 máy in, `Semaphore(3)`, `peak concurrent = 3` |
| 7 | GIỚI HẠN! | Swiss | giới hạn đồng thời; ví dụ docs: kết nối tới database server, 5 ô |
| 8 | CÓ CHỦ KHÔNG? | terminal (nhị phân), rồi sân khấu phẳng (hai thẻ) | nhị phân: khởi tạo 1; thường không chủ; Python Lock không chủ; tuỳ thư viện |
| 9 | TÓM LẠI! | sân khấu (phẳng, bóng cứng) | mutex 1 luồng; semaphore tối đa N; chủ: xem tài liệu |
| 10 | — | sân khấu | outro, nhãn TTS, TV tắt |

## Màu (mỗi hue một nghĩa)
Sân khấu: xanh mòng két đậm + tia nắng; **san hô = chỉ từ lệnh**; **vàng chanh = chỉ "chỗ"/thẻ/chìa** (ô chỗ, token của bộ đếm, chìa khoá); khung TV tím chàm + ngòi nổ cyan; xanh lá/đỏ chỉ cho dấu ✓/✗ và dấu `?`. Mỗi chất liệu có bảng màu riêng của nó. Nhân vật "luồng": mũ lưỡi trai đỏ + huy hiệu chữ cái trước ngực (hai nét giữ qua mọi chất liệu).

## Camera, nhịp
Khung cố định đối xứng quanh x=540 suốt phim; camera đổi trò bằng đẩy vào/thu ra màn hình TV (0,24/0,27 s), kèm tối nhẹ, không mờ dần, không khung trống. Có thêm: trượt ngang trong màn hình (nhịp 5/6/8 đổi cảnh con), thu TV thành vạch ở cuối. Ngòi nổ: tia lửa đi hết một nhịp lời. Ba chỗ nghỉ thật (nhạc + foley = 0): 26,41–26,90 (sau "with lock", trước "Mỗi lúc chỉ 1 luồng vào"), 48,92–49,46 (trước "Semaphore nhị phân…"), 58,32–58,80 (trước "Tóm lại").

## Nhạc / âm thanh
Groove: bass pizzicato, marimba arpeggio, kèn trumpet staccato (stab ở mỗi từ lệnh), kick/hat tổng hợp; mỗi chất liệu một âm: tick marimba (pixel), kalimba (sáp, giấy), glockenspiel cho mốc đúng; foley: pop/land/bonk/whoosh theo từng hành động. BPM theo nhịp lời: 100, 104, 108, 116, 122, 128, 132, 136, 140 (nhịp 1–3 tăng chậm vì phần khái niệm; nhanh hơn từ nhịp 4). Lời hơn nhạc ≈ 11 dB (RMS), nhạc −45% khi có lời; chuẩn −14 LUFS (`scripts/loudnorm.py`, `LOUDNORM_TP` −2,5…−3,0).

| Đoạn | Ambience | Foley chính | Nhạc |
|---|---|---|---|
| Nhịp 1 | phòng nhẹ | pop khi luồng nảy lên ở từng chỗ | groove 100 BPM |
| Nhịp 2–3 | — | land (vào vùng găng), bonk (bị chặn), `?` plink | 106–112 |
| Nhịp 4 | — | tick từng dòng, glock khi `400000` | 116, lặng 26,41–26,90 |
| Nhịp 5 | — | pop khi token biến mất / hiện lại | 122 |
| Nhịp 6 | — | land khi vào máy in, pop khi ra | 128 |
| Nhịp 7–8 | — | stab, lặng 48,92–49,46 | 132 → 136 |
| Nhịp 9–10 | — | glock, whoosh TV tắt | 140, lặng 58,32–58,80, tàn glock cuối |

## Phụ đề, chữ
Phụ đề là thẻ kem bo góc, viền tối, bóng cứng, 40 px, ≤ 2 dòng × 30 ký tự (một cụm 31 ký tự, ở nhịp 9), đáy y=1436, canh x=540; từ lệnh chỉ nằm trên hình (không vào .srt). Chữ nhỏ nhất 30 px. Số bằng chữ số. Không chip mã tập. Cờ "Ví dụ giả định" ở khung đầu (0 → hết nhịp 1) và suốt nhịp 4–6; nhịp 2, 3 (sự thật POSIX) và 7, 8 (tài liệu) không gắn cờ, vì không phải ví dụ giả định.

## So với DEMO.md (đọc sau treatment): khác 5/6 mục
Cấu trúc (giải thích so sánh theo thứ tự lời đọc, không có câu chuyện học viên, không vòng "boss") · mở đầu (khung 0 là sân khấu đã đủ chữ với hai vế 1 chỗ / 3 chỗ, không mở giữa một trò) · cú signature (bộ đếm chỗ 3 → 2 → 1 → 0 rồi +1 bằng ba thẻ vàng, không phải ba guồng quay) · đường máy (khung cố định đối xứng; không insert vào nút, không lật ô) · ngoặt/kết (kết bằng hai ô 1 chỗ và N chỗ rồi TV tắt, không có nhân vật chào). Giống: sân khấu cố định, từ lệnh, ngòi nổ, chuyển qua TV, tăng tốc BPM + fps nhân vật, ba mảng lặng thật, mỗi trò một chất liệu. Nhạc: bass pizzicato + marimba + trumpet stab, kick/hat tổng hợp; không có slap bass, kit đầy, sax, vibes e-piano (khác demo).
