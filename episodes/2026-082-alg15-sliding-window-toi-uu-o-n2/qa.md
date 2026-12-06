# QA — 2026-082-alg15-sliding-window-toi-uu-o-n2

## Lần 2 (delta, 2026-12-07) — sau khi render lại VO ("moving average", "max" đọc tiếng Anh)

**Verdict: PASSED** (0 blocker, 0 major, minor mới n1; các minor m1–m8 của lần 1 còn nguyên, trừ m2 và m7 đã cải thiện nhẹ). Kiểm độc lập trên `exports/alg15-sliding-window-toi-uu-o-n2.vi.mp4`, `subtitles_vi.srt`, `poster.jpg`. Không sửa video, không chạy loudnorm. **Chưa nghe VO mới**: chỉ đối chiếu bằng số đo, `vo.json`, `words.json`.

### Kỹ thuật (đo lại thật)
- 1080x1920, H.264 yuv420p, AAC 48 kHz stereo, 24 fps (1771 khung): video 73,79 s, audio 73,70 s (mục tiêu dựng 73,81 s; lệch 0,02 s do làm tròn khung; <= 100 s).
- ebur128: **-14,0 LUFS**, LRA 1,8 LU, **true peak -2,1 dBFS** (<= -1,5: đạt; không clip).
- silencedetect -45 dB: **56,63-57,05** (0,42 s) và **63,82-64,20** (0,38 s), cuối 73,15-73,70. Khớp BUILD-NOTES (56,72-57,05 / 63,83-64,20). Vị trí đúng chỗ lời nghỉ: cụm 24 hết 56,98, cụm 25 bắt đầu 57,02 (b7_con 57,08); cụm 27 hết 64,13, cụm 28 bắt đầu 64,17 (= nhịp 8 `start` 64,17 trong vo.json); peel 7a->7b ở ~56,83 nằm trong khoảng lặng; peel sang tờ 8 ~63,94 sát mép khoảng lặng thứ hai.

### Phụ đề (30 cụm, đọc trực tiếp srt)
- Ghép toàn bộ cụm = nối `text` 9 nhịp trong `assets/audio/vo.vi/vo.json` (kể cả outro), khớp từng ký tự; không thẻ rỗng, <= 2 dòng x 30 ký tự. Thuật ngữ đúng: `moving_average` (chữ trên hình/phụ đề giữ nguyên chữ viết, lời đọc nay là "moving average" theo `tts_text`), `O(n·k)`, `O(n²)`, `max`, `a[i - k]`.
- Mốc cụm khớp `words.json`: cụm 13 "tên moving_average." 30,48-31,96 (b4_ten 30,54), cụm 25 "Còn max của cửa sổ thì" 57,02, cụm 28 64,17. Cụm ngắn nhất nay 1,48 s (cụm 11 "Trong code chỉ là một dòng." = 1,68; cụm 13 = 1,48; m7 cũ 1,40 s đã hết).
- Khác biệt hình/lời có chủ ý: lời "cốt", "ô n nhân ca", "ca" đọc chữ k theo pronunciation; chữ hình giữ `code`, `O(n·k)`, `k`. Không phải lỗi.

### Bố cục, tâm x=540 (đo ink trên khung mp4, ngưỡng 110)
Phụ đề ở mọi khung kiểm: tâm 539-540 (539,5 đa số). Nội dung ổn định: hook 0,5/3/9 s 539,5; mảng nhỏ 16/20/24 s 539,5; code 27,5-31 s 539,5; bảng 34/38 s 539,5; bảng nhịp 5 41,5 s 539,5; nhịp 6 sau khi viết đủ 46 s 539,5; 7a 50/56,3 s 539,5-540; 7b 60-63,5 s 539,5-540 (cặp mảng 205-874 tâm 539,5); tờ 8 67-69,2 s 536,5-538 (vòng đỏ vẽ tay, như m2 cũ); outro 72,8-73,5 s 539,5, tiêu đề "Follow..." và nhãn TTS đúng tâm.
**Dòng "✗ max của cửa sổ: không trừ được," (7b)**: ink x 235-850, **tâm 542,5** (đo trên 63,5 s và 58,5-63,9 s; yêu cầu 540 +-1 -> lệch +2,5 px). Dòng 2 "cần cách khác" tâm 539,5, "k = 3" 539,5, hai mảng 539,5, "max mới là 1/4" 539,5, ghi chú 539,5. Không có bản cũ để so trực tiếp (exports cũ đã bị ghi đè); BUILD-NOTES nói đây là "nhóm dấu ✗ + chữ căn theo nhóm, giữ nguyên thiết kế cũ" và storyboard (dòng 29) không ghi lệch có chủ ý. Lệch 2,5 px không thấy bằng mắt nhưng vượt ngưỡng 1 px của docs/04. Mức: **minor (n1)**, cùng loại m2 lần 1 (3 px) đã được chấp nhận; đề xuất căn ink cả dòng (gồm dấu ✗) về 540 hoặc ghi lệch vào storyboard.
Lệch tạm do mặt nạ viết chữ: 12 s (451), 43 s (539,5 ở nhóm đang viết), 57,4 s (443), 58,5 s (527,5, dòng ✗ đang viết), 65 s (456), 70,5 s (411), 71,5 s (525), vẫn như m1 lần 1 (outro dòng 2 tâm 525 lúc ~71,5 s). Không có cụm hình ổn định nào lệch.

### Xem frame độ phân giải đầy đủ (1080x1920)
Đã xem nguyên khổ: 0,5 · 9 · 16 · 24 · 29,5 · 38 · 41,5 · 46 · 50 · 53 · 56,3 · 56,85 (peel) · 58,5 · 63,5 · 63,9 (peel) · 69,2 · 73,5 + poster (33 khung đo tâm ink tại 0,5-73,5 s). Không chữ/hình chồng nhau ngoài ý đồ; peel chỉ che theo vệt giấy; phụ đề trong khung giấy riêng, không đè nội dung (nội dung dừng ở y <= 1290). Mọi chữ trên hình khớp script: 2.499.999.999, 149.999, bảng 1.000/10/8.919/1.989, 1.000/500/249.999/1.499, 100.000/50.000/2.499.999.999/149.999; tổng 8/7/9/6, max 9; `[5, 1, 1, 1]` / `[5, 4, 1, 1]`, max mới 1 và 4; khối `sliding` đúng, ô đỏ bao `s += a[i] - a[i - k]`. Nhãn giả định, "suy luận, không phải định nghĩa chính thức", nhãn float, hedge tờ 8, "chưa tính phép so sánh max" đều có.
- Hook (0-3 s): tiêu đề + n/k + hai số lớn + nhãn giả định có ngay khung 0,5 s, đọc được khi tắt tiếng. Poster 9,0 s đúng như lần 1 (m4: chấm đỏ/vòng đỏ lẻ, phụ đề nửa câu "trừ. Đều là ví dụ giả định.").
- Tờ 8: nhãn hedge hai dòng viết đủ khoảng 69,0 s và còn đến peel ~69,7 s (~0,7 s đủ chữ; lần 1 ~0,4 s) nên m2 cải thiện nhưng vẫn ngắn (< 1 s). 7a: dòng "✓ số âm vẫn ổn" đủ chữ sát peel (m3 còn). Không nhấp nháy mạnh.

### Giọng đọc
Không nghe được; chỉ có số đo. `pronunciation.tsv`: `moving average` và `max` đã ghi "người dùng yêu cầu 2026-12-07", mọi mục khác vẫn `ear?`. `vo.json` ghi `asr_diffs` rỗng cho nhịp 4, 7, 8, 9 (Whisper nghe đúng "moving average" và "max"); nhịp 3, 5, 6 vẫn có lệch ASR ở k/trừ ("ca chứ"), không đổi so với lần 1. Cần người nghe: "moving average", "max" (nhịp 7, 3 chỗ), "trừ" khác "từ", hai khoảng lặng, nhạc không lấn lời (số đo lời hơn nhạc 10 dB).

### Ghi chú cho publish.md (chưa sửa, theo yêu cầu)
Xem danh sách trong báo cáo QA gửi điều phối: độ dài 74,00 -> 73,79 s, LUFS/TP, mốc nhịp và khoảng lặng, mô tả "mu-vinh ép-vơ-rịch"/"mách", peel, m7, ngày QA.

---

## Lần 1 (2026-12-06) — giữ nguyên để đối chiếu

**Verdict: PASSED** (0 blocker, 0 major, 8 minor). QA độc lập 2026-12-06 trên `exports/alg15-sliding-window-toi-uu-o-n2.vi.mp4`, `subtitles_vi.srt`, `poster.jpg`. Không sửa video. Âm thanh chỉ kiểm bằng số đo (xem "Cần người nghe").

## Kỹ thuật (đo lại thật)
1080x1920, H.264 yuv420p, AAC 48 kHz stereo, 74,00 s (<= 100 s). 24 fps (ngoại lệ Lemo; docs/04 ghi chưa xác nhận trên nền tảng thật). Loudness -14,1 LUFS, LRA 2,1 LU, true peak -2,2 dBTP (<= -1,5: đạt; sample peak -2,17 dB). Poster 1080x1920.

## Nội dung
- Hook, bảng, ví dụ nhỏ, code, phản chứng khớp script + `output.txt`: 2.499.999.999 / 149.999; bảng 1.000-10-8.919-1.989, 1.000-500-249.999-1.499, 100.000-50.000-2.499.999.999-149.999; tổng 8/7/9/6, max 9; `8 + 1 - 2 = 7`; 8 phép = 8 phép; `[5, 1, 1, 1]` / `[5, 4, 1, 1]`, max mới là 1 và 4. Khối `sliding` đúng nguyên văn `snippet.py` dòng 7-13, ô đỏ bao đúng dòng `s += a[i] - a[i - k]`.
- Nhãn có đủ: "Mảng và số phần tử là ví dụ giả định", "số phép tính theo công thức, đã kiểm bằng code", "chưa tính phép so sánh max", chip "ví dụ giả định" ở mọi tờ, "k nhỏ: ~n·k, không phải n²", "· không phải thời gian chạy", "suy luận, không phải định nghĩa chính thức", nhãn float, nhãn hedge tờ 8. Không OPINION/EXPERIENCE; không PII/tên công ty.
- Hình `naive` không hiện; lời "Trong code chỉ là một dòng" chỉ dòng cập nhật của `sliding` đang được ô đỏ bao: không gây lệch. Chấp nhận.
- Mô tả/ghi chú TTS: thuộc publisher-prep, chưa kiểm.

## Quy tắc người dùng
Frame 0 đã đủ tiêu đề, n/k, hai số lớn, nhãn giả định. Không chip mã tập. Số bằng chữ số (hình + phụ đề). Outro cố định "Follow kênh và ấn thích để không bỏ lỡ video mới!" + "Giọng đọc tạo bằng TTS (AI)" (tâm 539,5). Poster (9,0 s) đủ thông tin hook.

## Bố cục (ink bbox trên frame mp4, 24 fps, ngưỡng 140; vùng 60-1280 và phụ đề 1290-1470)
- Trạng thái ổn định mọi tờ: tâm 539-539,5 (hook, mảng nhỏ, bảng, khối code, tờ 6, 7a, 7b, outro). Phụ đề: tâm 539,5 ở mọi cụm khi đã đủ chữ. Hai mảng 7b: 208-873, tâm 540. Mọi chữ trong x 189-890 (an toàn 180-900); phụ đề x 194-846.
- Lệch tạm do mặt nạ quét (302/1776 khung lệch > 1,5 px, gồm cả chuyển cảnh): 59,0-59,25 s tâm 527,5 (dòng ✗ đang viết, ~0,5 s); 64,9-65,3 s tâm 453-516; 70,25-72,3 s outro đang viết (254 -> 539, riêng 71,25-72,3 s ở 525 khi dòng 2 "để không bỏ lỡ..." đang viết, ~1,1 s lệch 15 px); chữ nhịp 5 và 7a viết tay 0,5-1,2 s mỗi dòng (tâm 420-538). Quét 59-62 s: từ 59,5 s tâm 539,5 ổn định. 68-70 s: 536,5-537 (vòng đỏ ôm "chỉ cập nhật phần thay đổi" lệch tay, 207-866) cho tới peel 69,8 s. Đánh giá: chấp nhận (chữ viết từ trái sang phải là ý đồ style, mỗi dòng <= ~1,2 s, không có cụm hình lệch); xem m1, m2.
- Quét 1 fps toàn phim + khung tại 42,0/42,3, 56,8/57,1, 62,6, 66,5, 68,3-69,9: không chữ/hình chồng nhau ngoài ý đồ; peel (10,7/26,5/57,3/64,1/69,8) chỉ có vệt giấy, không chữ bị cắt giữa chừng ngoài vệt. Cảnh 6 và 7a thưa (nửa dưới trống) nhưng đọc rõ.
- Chữ nhỏ nhất ~34 px, phụ đề 40 px; đủ lớn. Không nhấp nháy mạnh (boil 3 bản trên 2 khung, nhẹ).
- Hình đúng nghĩa ở mọi khung xem: cửa sổ 3 ô trượt (2,1,5 -> 1,5,1) cùng dấu mũi tên số mới + gạch số 2 rời đi; thanh dưới mảng 7b: cửa sổ cũ (nét liền, ô 1-3) và cửa sổ mới (nét đứt, ô 2-4) đúng; tờ 8 dải 8 ô, hai thanh 5 ô, phần chung 3 ô gạch chéo (3 ô) đúng.

## Minor
- m1. Outro 70,25-72,3 s: chữ viết bằng mặt nạ nên tâm 254 -> 539, rồi dòng 2 đang viết tâm 525 trong ~1,1 s (71,25-72,3). Đề xuất: viết cả hai dòng cùng lúc hoặc hiện từ tâm ra; hoặc chấp nhận theo style.
- m2. Tờ 8 (68-69,8 s): vòng đỏ ôm câu tâm 536,5-537 (lệch 3 px, ngoài ngưỡng 1 px do vẽ tay); chữ bên trong tâm ~541. Nhãn hedge "cách này chỉ đúng khi cửa sổ liên tiếp và giá trị cập nhật được bằng thêm rồi bỏ" chỉ hiện đủ từ ~69,4 s đến peel 69,8 s (~0,4 s đủ chữ; dòng 1 có từ ~68,9 s). Đề xuất: cho nhãn hiện sớm hơn hoặc giữ tờ lâu hơn (~1 s đủ chữ).
- m3. Tờ 7a: dòng "✓ số âm vẫn ổn" hiện đủ khoảng 57,0 s, peel bắt đầu 57,3 s (đủ chữ ~0,3 s); bảng nhịp 5: dòng cuối "· không phải thời gian chạy" đủ chữ ~41,15-42,2 s (~1 s). Đề xuất như m2.
- m4. Poster/hook 0-10,7 s: vòng đỏ ("chấm") đứng một mình bên trái (x~213, y~943), không gắn với chữ nào, trông như biểu tượng lạc; các nét vẫn nằm trong dải x 194-885 nên tâm bố cục không lệch. Poster 9,0 s có phụ đề nửa câu "trừ. Đều là ví dụ giả định.".
- m5. Hook: hở giữa chân chữ "149.999 phép cộng/trừ" và nét gạch đỏ dưới ~6 px (< 12 px; không chạm); gạch đen của "2.499.999.999 phép cộng" hở ~18 px. Đề xuất hạ gạch đỏ thêm >= 6 px.
- m6. 7b (62-64 s) và 7a (22,5-26 s): số 5 / số 2 "rời đi" bị nét zigzag đen che gần hết (chữ số xanh chỉ còn lờ mờ). Ý đồ "rời đi", nghĩa được nhãn "(rời đi)" và "cùng số rời đi 5" gánh, không mất hiểu. Đề xuất: gạch nhẹ hơn để còn thấy chữ số.
- m7. Phụ đề ngắn nhất 1,40 s (cụm 13 "tên moving_average."), 1,46 s (cụm 11), 1,48 s (cụm 26): < 1,5 s, cụm ngắn (<= 28 ký tự) đọc được. Ghi nhận.
- m8. 24 fps, chưa kiểm trên nền tảng thật; chưa nghe toàn phim.

## Phụ đề
30 cụm (kể cả outro), <= 2 dòng x 30 ký tự, khớp lời đọc (ví dụ "chung k trừ 1 số", "chỉ từ max cũ thì không biết max mới"), thuật ngữ đúng (O(n·k), O(n²), moving_average, a[i - k]), không thẻ rỗng. Căn giữa 539,5 khi đủ chữ; lúc đầu cụm chữ gõ từ trái (nửa cụm), ghi nhận như m1.

## Style / license
marker-paper (giấy + mực, Patrick Hand) khác tập kề (081 ascii-crt, 083 phòng/cache). Lý do bỏ `telestrator` trong TREATMENT.md hợp lý. `assets/LICENSES.md`: Patrick Hand, Be Vietnam Pro, JetBrains Mono (OFL), sample CC0, foley tự tạo, VieNeu: đủ.

## Khoảng lặng
`silencedetect` (-45 dB): 57,17-57,60 s và 63,99-64,38 s, trùng chỗ lời nghỉ (cụm 24 kết thúc 57,56; cụm 27 kết thúc 64,31 / 28 bắt đầu 64,35) và peel 7a->7b, tờ chốt. Lặng cuối 73,19-74,02 s (outro xong).

## Cần người nghe
Toàn bộ VO: `pronunciation.tsv` vẫn `ear?` (100.000, 50.000, 2,5 tỉ, 150 nghìn, moving_average, O(n·k), O(n²), max, a[i - k]), nhịp ngắt câu; nhạc không lấn lời (số đo lời hơn nhạc ~10 dB, chưa nghe); hai khoảng lặng; 24 fps trên nền tảng thật.
