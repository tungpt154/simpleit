# BUILD-NOTES — ALG-17 (iso-infographic, 1080×1920, 24 fps, 76,14 s)

Dựng lại: `sh video/build.sh` (~3 phút; 1827 khung; không render lại lời đọc; Whisper chỉ khi `ALIGN=1`). Ra `exports/alg17-vi-sao-database-dung-b-tree.vi.mp4`, `subtitles_vi.srt` (30 cụm, có outro), `poster.jpg` (t = 4,2 s: hook, vòng đang đi xuống). Sau build chạy `LOUDNORM_TP=-2.5 python3 scripts/loudnorm.py <mp4>` (đã chạy: −14,2 LUFS, LRA 2,3, true peak ≈ −1,7 trước bước chuẩn hoá cuối).

## Đã làm / kiểm
- Thư viện: demo iso-infographic không có sẵn trong sparse checkout → `git sparse-checkout add /styles/iso-infographic/demo/` (chỉ thêm tệp vào cây làm việc); `engine.js` chép nguyên, `film.js` viết mới cho khổ dọc.
- Font: Jost của demo không có tiếng Việt (kiểm bằng fontTools) → Be Vietnam Pro + JetBrains Mono (OFL). `→ ✓ ✗` không có trong font → mũi tên và dấu tick vẽ bằng nét.
- `make_onscreen.py`: chạy lại `btree_levels.py` (python3 -I), assert khớp `output.txt`; code trên hình = dòng 4–12; chuỗi `100^3 = 1.000.000`, `2^20 ≈ 1.000.000`, số tầng do code tính.
- `prepare.py`: assert mọi chỉ số từ Whisper, phụ đề ghép lại = lời đọc, ≤ 2 dòng × 30 ký tự, số bằng chữ số. Cụm ngắn nhất 1,42 s (mục tiêu 1,5 s; cụm cuối của nhịp 1 và nhịp 4 bị hạn chế vì lời đọc nhanh). Ba lặng thật: 10,24–10,54 · 44,47–44,88 · 55,14–55,74 (nhạc + foley = 0, đo trong mix.py: 0).
- `check_center.mjs` (mọi khung, bước 0,05 s): lệch 0,00 px (số đo của mã vẽ). Đo lại bằng điểm ảnh trên khung của mp4: tiêu đề 539,5 · outro 539,5 · phụ đề 539,5.
- `check_layout.mjs`: chồng 0, ngoài vùng 0, sát 3 (leg2/leg3 cách 11 px; r_a2/r_a3 cách 8 px; n5a/n5b cách 7 px, khoảng cách dòng của cùng một khối chữ). 119 khung đang chuyển bảng được bỏ qua.
- Lời hơn nhạc 10,0 dB (RMS), hơn foley 19,5 dB.

## Rủi ro đã biết / còn mở
- Chú giải phụ đề: chip khối iso ở mép trên thẻ phụ đề (mới, nhỏ). Cỡ chữ thấp nhất 30 px (nhãn, bảng); code 32 px; phụ đề 40 px (theo series).
- Bảng đầu ra cỡ 30 px mono, đặt ô thành lưới (mỗi ô là một chuỗi nguyên văn của output.txt, không có ký tự `|` trên hình).
- Nhịp 3 (trang nổi + khoá + trụ) khá thưa; trụ con trỏ mọc ở cuối nhịp (28,8–29,6 s).
- Chưa nghe toàn phim với âm thanh (chỉ kiểm số đo); `pronunciation.tsv` vẫn `ear?`. 24 fps chưa thử trên nền tảng thật.
- Cảnh 8: tháp B-tree dùng màu bạc hà khi "sáng" (cùng màu với đường tìm ở hook).

## Sửa sau QA FAILED (2026-12-06, delta fact-check)
- **M1** hook: tiêu đề/dòng phụ dời lên 20 px (title 302/372, dòng phụ 428), cụm hai tháp hạ 20 px (mk y 925); đỉnh tháp cách đáy dòng phụ ~36 px (trước 0 px). Chú giải đổi sang ba dòng; nhãn cột phải dời xuống 10 px để cách mép bục.
- **m4** màu: vòng "đường tìm" giữ bạc hà; tháp 20 tầng sáng lên thành xám đậm (slate), tháp nhiều nhánh sáng thành xanh đậm (navy) ở nhịp 1 và 8 (không còn bạc hà trên tháp).
- **d1** `1 khối ~ / 1 trang / (mô hình)`. **d3** `số tầng tính cho cây đầy · giả định` (thẻ san hô rộng 680 px).
- **M2 + m1/d2** nhịp 5: hai bục cùng cỡ (k=16, board 5.4) tâm x=360 và 720 (đối xứng quanh 540, trong 180–900). Dưới bục trái: `N tầng` + `1.000.000 khoá` rồi `4 tầng` + `1.000.000.000 khoá`; bục phải: `500 nhánh/nút` + `fan-out giả định`.
- **d5b** khay 16 ô: mảng seq dao động 12, 9, 14, 10, 13, 11, 9, 8, 15 (thấp nhất 8). (Ghi chú cũ "không đi dưới 8" sai ở hình thực tế: xem mục m6 bên dưới, nguyên nhân là lỗi thứ tự vẽ, không phải seq.) Âm tick giữ mốc cũ.
- **m2** phụ đề: cụm nối cụm (hở < 0,25 s) không còn mờ dần thẻ/chữ, và giữ cụm trước qua khe 0,04 s -> không còn thẻ rỗng.
- m3 (nhịp 3 thưa) chưa sửa (không bắt buộc).
- Khoảng cách dòng chú giải hook nâng lên 42 px (gap 11 px, cùng một khối chữ). check_layout: chồng 0, ngoài vùng 0; tight 3 (chú giải 11 px, r_a2/r_a3 8 px, n5a/n5b 7 px: đều là khoảng cách dòng trong một khối chữ).
- Đo mp4 cuối (sau loudnorm TP=-2.5): −14,1 LUFS, LRA 2,3, true peak −2,2 dBTP. Bục nhịp 5 (ink bbox, t=39,3/41/43,5/46,5): x 210–869, tâm 539,5; cụm nhãn dưới bục x 207–855 (tâm 531, lệch vì nhãn phải hẹp hơn nhãn trái; bục đối xứng). Hook: tiêu đề/dòng phụ 539,5 như cũ; hở đỉnh tháp ↔ dòng phụ ~36 px.

## Sửa nhỏ sau QA delta lần 2 (m6, e2, m7, d1)
- **m6** nguyên nhân thật: mặt khay xanh vẽ cùng lớp với các ô nên sắp xếp theo độ sâu làm mặt khay che các ô phía sau (chỉ ~11/16 ô hiện, ô vàng chỉ còn ~3 ở một số khoảng). Sửa: mặt khay vẽ ở layer 0 (như đế). Thêm mốc seq `[K.b6_inno-0.1, 12]` (51,6 s) để khay có ô vàng ngay trước nhãn (nhãn s6a hiện 51,7 s), hết khoảng 0 ô.
- Đếm bằng điểm ảnh trên frame mp4 cuối (`ffmpeg -ss t`, vùng khay x300–780 y470–780, mask màu vàng (239,188,91) ±12, diện tích / 632 px mỗi ô; 632 = diện tích ở trạng thái 15/15 ở 55–56 s):

| t (s) | 51,5 | 51,6–52,4 | 52,5–52,9 | 53,0–53,4 | 53,5–53,9 | 54,0–54,4 | 54,5–54,7 | 54,8–56,0 |
|---|---|---|---|---|---|---|---|---|
| diện tích px | 0 | 7553 | 5629 | 8812 | 6268 | 8188 | 5011 | 9479 |
| số ô vàng | 0 (trước nhãn) | 12 | 9 | 14 | 10 | 13 | 8 | 15 |

  Mỗi mốc đo ở lưới 0,1 s (46 điểm 51,5–56,0), giá trị ổn định trong từng đoạn. Từ lúc nhãn hiện (51,7 s) trở đi: nhỏ nhất 8, lớn nhất 15, không có khoảng nào ngoài [8, 15]. Đã xem crop các frame 51,5/51,6/52,6/54,5/54,8.
- **e2** bục trái đổi `3 tầng · 1.000.000 khoá` thành `4 tầng · 1.000.000.000 khoá` ở K.b5_4 − 0.54 = 41,8 s (trang thứ 4 bắt đầu rơi 41,5 s; âm `land` dời theo). Mốc từ words.json: "tỷ khóa" 39,42–39,94, "4 tầng" 42,34; 41,8 nằm giữa hai mốc, sau cụm "nhánh mỗi nút" (41,02–41,68). Frame 41,7 s còn "3 tầng", 41,9 s đã "4 tầng".
- **m7** chọn cách ghi ngoại lệ vào storyboard (cụm nhãn bbox tâm 531, trục cột 359,5/719,5); đo lại ink bbox nhãn ở 43,5 và 46,5 s: x 207–855, tâm 531,0.
- **d1** chú giải hook dời lên 10 px (y 670/712/754); không chạm tháp (xem frame 6,0 s).
- Đo cuối (sau loudnorm TP=-2.5): −14,1 LUFS, LRA 2,2, true peak −2,1 dBTP. check_layout: chồng 0, ngoài vùng 0, tight 3 (như cũ).
- **M3 (QA lần 4, 2026-12-07)** tháp 20 khối trong hộp "2^20 ≈ 1.000.000" (S4, `eq(918…)`) tràn viền dưới hộp 9–10 px. Sửa: `mk(250, 985, 3.4)` thành `mk(250, 969, 2.8)` (thu nhỏ + nâng lên; tâm x không đổi; chữ/số khối không đổi: 20 khối = 20 tầng). Đo điểm ảnh ở 34,5 / 36 / 38,3 s: chân tháp cách viền dưới hộp ≥ 16 px (hộp y 918–1018). Build lại, loudnorm TP=-2.5 chạy một lần: −14,1 LUFS, TP −2,3 dBTP, 76,125 s. check_center 0,00 px; check_layout chồng 0, ngoài vùng 0, tight 3 (leg2/leg3 11, r_a2/r_a3 8, n5a/n5b 7), 119 khung chuyển bỏ qua. m11/m12 không xử lý.
