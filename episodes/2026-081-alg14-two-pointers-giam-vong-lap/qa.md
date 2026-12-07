# QA — 2026-081-alg14-two-pointers-giam-vong-lap

**Verdict: PASSED** (0 blocker, 0 major, 7 minor). QA độc lập 2026-12-06 trên `exports/alg14-two-pointers-giam-vong-lap.vi.mp4`, `subtitles_vi.srt`, `poster.jpg`. Không sửa video. Âm thanh chỉ kiểm bằng số đo (xem "Cần người nghe").

## Kỹ thuật (đo lại thật)
1080x1920, H.264 yuv420p, AAC 48 kHz stereo, 78,21 s (<= 100 s). 24 fps (ngoại lệ Lemo, docs/04 ghi chưa xác nhận từng nền tảng). Loudness -14,0 LUFS, LRA 2,0 LU, true peak -2,2 dBTP (<= -1,5: đạt). Poster 1080x1920. Bitrate video rất thấp (~80 kbps, cảnh tối gần tĩnh): khung 1080 xem sạch, không thấy khối vỡ; nền tảng sẽ nén lại, nên xem thử bản nháp.

## Nội dung
- Chữ/số/code trên hình khớp script, bảng "Chữ trên màn hình" và `research/code/output.txt`: 499.500, 999, "mỗi ô = 999", mảng 7 số, target 10, sáu tổng 16/12/9/11/9/10 + i/j, `(2, 3)`, 6 bước vs 12 cặp, `[1, 3, 4, 8, 6]` target 12, O(n log n)/O(n^2), nguồn Sedgewick & Wayne, Hoffmann. Đạt.
- Nhãn "Số đếm trên ví dụ giả định, không phải thời gian đo" (hook, ở frame 0) và "Ví dụ giả định / số đếm, không phải benchmark" (nhịp 8): có. "cách gọi phổ biến" (nhịp 3), "(bỏ sót 4 + 8)" có.
- Không PII, tên công ty. Không có OPINION/EXPERIENCE trong tập.
- Mô tả/TTS note: thuộc bước publish-prep, chưa kiểm.

## Quy tắc người dùng
Frame 0 hiện trọn tiêu đề, n = 1000, nhãn giả định, tường 499.500, 999 bước (đạt). Không chip mã tập. Số bằng chữ số (hình + phụ đề). Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" + "Giọng đọc tạo bằng TTS (AI)" (74-78 s, tâm 539,5).

## Bố cục (đo ink bbox trên frame mp4, ngưỡng 110)
Tiêu đề, dòng phụ, tường 500 ô, cụm hook, mảng 7 ô (x187-892), khối code (x303-780), khối chữ nhịp 4/5/6/7/8, outro: tâm 539-539,5. Phụ đề: cuối mỗi cụm (31 cụm) cả hai dòng tâm 539-540, y 1282-1417 (<= 1440). Mọi chữ trong x 180-900 (trừ vệt quét). Quét 2 fps toàn phim + 4 fps chỉ số + 10 frame của hai chuyển cảnh (11,5 và 45,7 s): vệt quét sạch, không chồng ngoài ý đồ; hình minh hoạ đúng nghĩa ở mọi frame đã xem (i/j nhịp 3-6 khớp lời, ô 11 và 15 mờ ở nhịp 5, "4 + 8" xanh băng, mảng sắp xếp lại ở 53,9 s).

## Minor
- m1. 12,0-13,0 s (nhịp 2): chữ `for i ...:` hiện một mình, tâm 391-484 (lệch trái 55-150 px) cho tới khi `for j ...:` gõ xong; sau đó cả cụm tâm 539,5. Đề xuất: hiện cả khối cùng lúc hoặc gõ khối đã căn giữa.
- m2. Phụ đề: chữ gõ từng từ từ trái nên khoảnh khắc đầu mỗi cụm chỉ có 1-2 từ ở bên trái (vd. "Màng" 0,0 s, tâm ~292). Khi đầy dòng tâm đúng. Tương tự các dòng chú thích gõ ("s ==" 22 s, "→ bỏ" 44,5 s). Chấp nhận nhưng đúng loại lỗi "nửa cụm".
- m3. Hở giữa hai dòng phụ đề: đo 9 px (cụm 6, 14,5 s), 11 px (cụm 9 và 23), 12 px (cụm 2, 3, 8, 19, 29) so với ghi chú 11,5-12 px. Crop phóng 2x ở cụm 6: dấu và chân chữ không chạm. Khoảng cách trên (vạch đứt ~1273 tới đỉnh dấu 1282) cũng ~9 px. Chấp nhận.
- m4. Ô hook rộng 13 px (x534-545, y1079-1098) trên điện thoại ~5 pt: nhìn ra như một chấm. Ý nghĩa được nhãn "hai con trỏ: 999 bước" và "mỗi ô = 999" gánh; nhãn "mỗi ô = 999" màu mờ, 35 px, tương phản thấp. Đề xuất (không bắt buộc): làm sáng nhãn hoặc phóng ô lên 20-24 px.
- m5. Ký tự `~` trong `~ n^2` (nhịp 2, 14-17,6 s) vẽ rất nhỏ và nằm cao, trông như "N" nhỏ. Nên vẽ lớn bằng cỡ chữ.
- m6. Nét `+----+` của mảng mảnh; nhãn nhỏ nhất ~35 px (>= 30, đạt). Phụ đề viết chữ thường thay IN HOA (lệch STYLE.md ascii-crt, có lý do trong TREATMENT, ghi nhận).
- m7. Phụ đề ngắn nhất 1,48 s (cụm 12, 28 ký tự): đọc được; cụm 11, 12, 14 dài ~28 ký tự/1,5-1,7 s sát giới hạn.

## Phụ đề
31 cụm, <= 2 dòng x 30 ký tự, khớp lời đọc, thuật ngữ đúng (O(n log n), a[i], a[j], n(n-1)/2), không thẻ rỗng. Chữ thường có dấu (m6).

## Style / license
ascii-crt thay neon-tubes: lý do (chữ ống không có glyph tiếng Việt, "no subtitle bar" mâu thuẫn phụ đề, cả phim là cảnh mưa nhân vật, thiếu demo GL) hợp lý; đủ khác tập kề (khung terminal phosphor hổ phách so với keynote tối của ALG-13 và tháp/bục của ALG-17). `assets/LICENSES.md`: VT323 (SIL OFL), nhạc/foley tổng hợp bằng code, VieNeu, engine Lemo: đủ.

## Khoảng lặng
Đo qua mix (video/mix.py), lặng 53,37-53,80 (sau "báo không có.") và 71,02-71,44 (sau "mất đáp án.") trùng chỗ lời nghỉ trong srt (cụm 21 kết thúc 53,84; cụm 29 kết thúc 71,42). Không tự tách lớp để đo lại.

## Cần người nghe
Toàn bộ VO: `pronunciation.tsv` vẫn `ear?` (1.000, 499.500, 999, n(n-1)/2, a[i], O(n log n), O(n^2), "1 cộng bất kỳ", "6 lần cộng"), nhịp ngắt câu; nhạc không lấn lời (số đo lời hơn nhạc 10 dB, chưa nghe); hai khoảng lặng; 24 fps trên nền tảng thật.

---

# QA lần mới (delta) — 2026-12-07, sau khi render lại VO ("target" đọc đúng tiếng Anh)

**Verdict: PASSED** (0 blocker, 0 major; 2 minor mới n1, n2; 7 minor cũ m1-m7 giữ nguyên trừ ghi chú m3/m7). QA độc lập trên `exports/alg14-two-pointers-giam-vong-lap.vi.mp4`, `subtitles_vi.srt`, `poster.jpg`, `assets/audio/vo.vi/vo.json`, `video/timeline.json`, `video/words.json`. Không sửa video, không chạy loudnorm. Âm thanh chỉ kiểm bằng số đo, chưa nghe (xem "Cần người nghe").

## Kỹ thuật (đo lại bằng ffprobe/ffmpeg ebur128)
- 1080x1920, H.264, AAC 48 kHz stereo, 24 fps (ngoại lệ Lemo như trước). Độ dài **79,42 s** (video 79,417; audio 79,40) <= 100 s; khớp `timeline.json` dur 79,42.
- **-14,0 LUFS** (mục tiêu ~-14: đạt), LRA 2,2 LU, **true peak -2,0 dBFS** (<= -1,5: đạt, không clip).
- silencedetect (-30 dB, >= 0,25 s) trên mp4: **54,46-54,92** và **72,21-72,64**; đúng hai khoảng lặng mục tiêu (54,47-54,90; 72,22-72,64), sai số <= 0,03 s. Thêm đuôi lặng 78,38-79,40 (sau outro, chủ ý). Mỗi khoảng lặng trùng chỗ lời nghỉ (từ Whisper: "có." kết thúc 54,82 theo ước lượng từ, từ kế "Sắp" 55,00; "Không" bắt đầu 72,66).

## Phụ đề khớp vo.json mới
- Ghép 31 cụm trong srt so với ghép `text` 9 nhịp của vo.json: **trùng từng ký tự** (kể cả "target" và số bằng chữ số: 1.000, 499.500, 999, 6, 12, 1, 8, 10, 3, 4, 11, 15), trừ một dấu câu: vo.json "Tóm lại:" so với srt/hình "Tóm lại," (không ảnh hưởng, ghi nhận). Thuật ngữ đúng: target, O(n log n), O(n^2), n(n-1)/2, a[i], a[j].
- Đồng bộ: giờ bắt đầu mỗi cụm khớp từ đầu cụm trong `words.json` (Whisper) trong +-0,3 s (vd. cụm 12 "Chỉ" 31,44 so với 31,44; cụm 30 "Không" 72,66 so với 72,66). Cụm ngắn nhất 1,56 s (cụm 22).
- Nhịp chính khớp lời đọc (mốc `timeline.json`/`vo.json`): hook 0-12,08; nhịp 2 12,38-17,98 (n(n-1)/2 hiện ở 17,9 s ngay khi nói "cặp, tăng theo n bình phương"); nhịp 3 18,28 (mảng + `def two_sum` gõ cùng "Hai con trỏ", dòng `s = a[i] + a[j]` sáng ở 22 s khi nói "Cộng a[i] với a[j]"); nhịp 4 27,54 (mảng + "target 10" ở 31 s, bảng 6 bước và (2, 3) ở 35,6 s khi nói "12 cặp"); nhịp 5 36,0 ("1 + 8 = 9 < 10" ở 41 s khi nói "1 cộng 8 đã nhỏ hơn 10"); nhịp 6 47,42 (mảng 1,3,4,8,6 và nhãn SAI; ô 4 và 8 ở 56,2 s trên "Sắp xếp trước thì tìm ra."); nhịp 7 56,6 (O(n log n) + O(n)); nhịp 8 66,1; outro 75,42. Không thấy lệch nghĩa hình-lời.

## Bố cục (đo ink bbox trên frame đầy đủ, ngưỡng 110)
- Tiêu đề (hai dòng), dòng phụ, nhãn giả định, tường 500 ô (x217-862): tâm **539,5**. Mảng 7 ô, khối nhịp 7/8: 539,5-540,0.
- Phụ đề ở trạng thái đầy (11,9 / 15 / 17,9 / 27,2 / 31 / 35,6 / 47 / 56,2 / 65,7 s): cả hai dòng tâm **539,0-540,0**; x trong 210-869 (trong 180-900).
- **Outro đầy (79,3 s)**: dòng 1 x221-857 tâm 539,0; dòng 2 x196-883 tâm 539,5; "Giọng đọc tạo bằng TTS (AI)" x274-805 tâm 539,5. Đạt (<= 1 px).
- Xem tay frame đầy độ phân giải đầu-giữa-cuối mỗi nhịp: 0,3 / 6 / 11,9; 12,6 / 15 / 17,9; 18,5 / 22 / 27,2; 31 / 35,6; 36,2 / 41 / 47; 47,6 / 51 / 56,2; 56,8 / 61 / 65,7; 66,3 / 70 / 74,7; 75,6 / 77 / 79,3 s và poster. Không chồng hình/chữ ngoài ý đồ; không tràn safe zone; khoảng "return None" tới vạch đứt ~25 px, chú thích nhịp 3 ("s > target ...") và nhãn "'two pointers' ..." cách nhau đủ. Nhịp 5 (51 s) và nhịp 7-8: dày nhưng không chạm.
- Hook rõ trong 3 s đầu (frame 0,3 s đã có tiêu đề, n = 1000, nhãn giả định, tường 499.500, "999 bước").

## Nhãn/nội dung
Nhãn "Số đếm trên ví dụ giả định, không phải thời gian đo" (hook), "Ví dụ giả định số đếm, không phải benchmark" (nhịp 8), "'two pointers' là cách gọi phổ biến", "(bỏ sót 4 + 8)", nguồn Sedgewick & Wayne / Hoffmann: còn. Chữ/số trên hình không đổi so với lần trước và khớp script. Không PII. Outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" + "Giọng đọc tạo bằng TTS (AI)" đủ; lời đọc outro khớp.

## Minor mới
- n1. **Poster** (`poster.jpg`, trích ở 9,2 s): phụ đề đang gõ dở **"Hai con trỏ chỉ cần"** (thiếu "999 bước."). Lần trước poster có đủ "Hai con trỏ chỉ cần 999 bước." vì nhịp đã dời +0,56 s. Hook vẫn đọc được trong một khung (tiêu đề, n = 1000, nhãn giả định, 499.500, 999 bước, "mỗi ô = 999"), nên vẫn dùng được làm bìa, nhưng nên lấy khung ~10,0-10,3 s (câu đầy) nếu muốn bìa sạch. Không tự xuất lại.
- n2. Phụ đề trễ so với lời tới ~0,5 s ở cuối cụm: ở 74,7 s lời đã đọc xong "đúng." (Whisper 74,6) mà phụ đề mới gõ tới "không còn"; cụm 21 và 29 còn hiển thị 0,4-0,5 s trong khoảng lặng (54,96 và 72,62). Do thiết kế gõ theo tỉ lệ ký tự (BUILD-NOTES). Chấp nhận.
- m1-m7 vẫn đúng (m1 nay ở ~12,4-13,4 s: frame 12,6 s chỉ có chữ "f" lệch trái x~361 và phụ đề "Cách" x~300; m2 như cũ). Số đo m3 (hở 9-12 px) và m7 (ngắn nhất 1,48 s) **không đo lại**: cụm đã đánh số lại, ngắn nhất nay là **1,56 s (cụm 22)**.

## Cần người nghe (không đổi, QA không nghe được)
Cách đọc "target" mới ở nhịp 1, 3, 4, 6 (người dùng yêu cầu 2026-12-07; `pronunciation.tsv` vẫn `ear?`), toàn bộ số bằng chữ, a[i]/a[j], O(n log n), nhịp ngắt câu, hai khoảng lặng nghe có tự nhiên không, nhạc không lấn lời (số đo: lời hơn nhạc 10 dB theo BUILD-NOTES, chưa nghe), 24 fps trên nền tảng thật.

## Dòng `publish.md` cần đổi (QA không sửa)
- Dòng 11: "tổng lời 77,02 s" -> **78,22 s**; mốc từng từ `video/timeline.json`.
- Dòng 15: "nghe liền 0,00 đến 77,02 s (phim dài 78,21 s)" -> **0,00 đến 78,22 s (phim 79,42 s)**; "33 mục (26 + 7)" -> `pronunciation.tsv` hiện có **31 mục dữ liệu** (tất cả `ear?`), kiểm lại cách đếm.
- Dòng 17 (mốc nhịp) -> 1 = 0,00-12,08 · 2 = 12,38-17,98 · 3 = 18,28-27,24 · 4 = 27,54-35,70 · 5 = 36,00-47,12 · 6 = 47,42-56,30 · 7 = 56,60-65,80 · 8 = 66,10-74,82 · 9 (outro) = 75,42-78,22.
- Dòng 19-27 (khoảng giờ từng nhịp theo mốc trên: dòng 19 nhịp 1 0,00-12,08; 20 nhịp 2 12,38-17,98; 21 nhịp 3 18,28-27,24; 22 nhịp 4 27,54-35,70; 23 nhịp 5 36,00-47,12; 24 nhịp 6 47,42-56,30; 25 nhịp 7 56,60-65,80; 26 nhịp 8 66,10-74,82; 27 outro 75,42-78,22). Đổi "tạ-gít" thành **"target" (đọc đúng tiếng Anh)** ở dòng 19, 21, 22 ("tạ-gít mười" -> "target mười") và 24 ("tạ-gít mười hai" -> "target mười hai"). Dòng 19: ASR chỉ lệch "lặp" -> "lập" (`asr_diffs`), kiểm lại với vo.json mới.
- Dòng 27: nhãn TTS "hiện ở 74-78 s" -> hiện cùng outro từ ~75,4 s đến hết 79,4 s (đã thấy ở 77 s và 79,3 s).
- Dòng 28: khoảng lặng "53,37-53,80 s ... 71,02-71,44 s" -> **54,47-54,90 s** (sau "báo không có.") và **72,22-72,64 s** (sau "mất đáp án.").
- Dòng 37 (m1): "12,0-13,0 s" -> ~12,4-13,4 s. Dòng 38 (m2): ví dụ "22 s", "44,5 s" nay dời (kiểm lại; "s ==" ở ~22-23 s, "→ bỏ" ở ~45-46 s). Dòng 39 (m3): số cụm và giờ đã đổi (cụm 6 ở 14,5 s...), chưa đo lại -> ghi "chưa đo lại" hoặc bỏ số cụ thể. Dòng 40 và 44: "0-11,5 s" -> 0-12,08 s; "64,9-73,6 s" -> 66,1-74,8 s. Dòng 41 (m5): "14-17,6 s" -> ~14,5-18,0 s.
- Dòng 43 (m7): "ngắn nhất 1,48 s (cụm 12, 28 ký tự); cụm 11, 12, 14" -> **ngắn nhất 1,56 s (cụm 22, 25 ký tự)**; cụm 12 nay 2,06 s.
- Dòng 50: "78,21 s" -> **79,42 s**; "LRA 2,0 LU" -> **2,2 LU**; "true peak -2,2 dBTP" -> **-2,0 dBTP** (vẫn <= -1,5); loudness -14,0 LUFS giữ nguyên.
- Dòng 52 (SRT): giữ "31 cụm" (đã đếm lại: 31 cụm, khớp), nhưng BUILD-NOTES ghi 32 là sai, chỉ để biết.
- Dòng 68 (ảnh bìa): câu "cùng phụ đề 'Hai con trỏ chỉ cần 999 bước.'" -> poster hiện chỉ có phụ đề gõ dở "Hai con trỏ chỉ cần" (n1); các thành phần còn lại giữ.
- Dòng 195-196, 200, 203: "0,00-11,52 s", "55,40-64,60 s", "11,82-17,42 s", "17,72-26,28 s", "12,0-13,0 s", "0-11,5 s" -> mốc mới như trên; hai chuyển cảnh "11,5 và 45,7 s" -> dời theo nhịp (nhịp 1->2 ở ~12,1-12,4 s; nhịp 5->6 ở ~47,0-47,4 s; chưa đo lại, xem lại bằng mắt). Dòng 7 và 9 (tổng lời, stage) kiểm lại nếu có số tương tự.
- Dòng 195 mục 1 ("nghe hết checklist") thêm: **nghe riêng cách đọc "target"** ở nhịp 1, 3, 4, 6.
