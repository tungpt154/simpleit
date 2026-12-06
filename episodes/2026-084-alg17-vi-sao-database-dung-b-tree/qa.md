# QA — 2026-084-alg17-vi-sao-database-dung-b-tree

**Verdict mới nhất (lần 4, 2026-12-07): FAILED, xem mục "Lần 4" cuối file.** **Verdict (lần 2, delta): PASSED** (0 major, 0 blocker; còn minor ở mục "Delta lần 2"). Lần 1: FAILED (2 major, 4 minor, 0 blocker). QA độc lập ngày 2026-12-06, trên `exports/alg17-vi-sao-database-dung-b-tree.vi.mp4`. Không sửa video; chỉ báo lỗi. Sau khi sửa 2 major cần QA lại phần hình (delta).

## Major
- **M1. Tháp đè/chạm dòng phụ "1.000.000 khoá · fan-out là ví dụ giả định" ở hook, 0,0 đến ~7,3 s.** Đỉnh tháp 20 khối (y~450) chạm đáy chữ "000" (cách 0 px, chồng vài px ở t=2 s; đo trên crop phóng 3x). Ở t~6,5 s (tháp chuyển bạc hà) chấm sáng của vòng "đường tìm" nằm trên chữ "000", đường viền trắng của khối cắt vào chữ. Đề xuất: hạ cụm tháp/bục xuống ≥ 20 px, hoặc đẩy dòng phụ lên, hoặc rút ngắn tháp; khoảng hở mục tiêu ≥ 12 px.
- **M2. Nhịp 5 (38,96 đến 47,44 s) cụm hình chính lệch tâm +19 px.** Đo bbox điểm ảnh: hai bục (3 tầng → 4 tầng) x 205–913, tâm 559,0 (yêu cầu 540 ± 1); cạnh phải 913 vượt vùng an toàn 900. Bảng ở trên đúng tâm (539,5) nên lệch hiện rõ. Nhãn "3 tầng/4 tầng" (x 277–392, tâm 334) lệch trái so với cột bục, nửa phải trống. Storyboard ghi "không có chỗ lệch có chủ ý". Đề xuất: căn hai bục đối xứng quanh 540 (cả bục phải tách đôi), đặt nhãn tầng đối xứng.

## Minor
- m1. Nhịp 5, bục phải (một trang → gốc tách đôi) và bục trái không có nhãn nào nói là gì; người xem tắt tiếng khó hiểu "3 tầng/4 tầng" thuộc cột nào. Đề xuất thêm nhãn "F=500" hoặc tương tự (chữ mới cần delta fact-check).
- m2. Khung trống: thẻ phụ đề rỗng trong ~0,1 s tại các ranh giới cụm (vd. ~36,0 s) và đầu cảnh; chữ hiện theo kiểu wipe nên có khung nửa chữ (vd. "số tể", "Date") khi chuyển cụm. Chấp nhận được, nhưng thấy rõ ở tốc độ phát thật.
- m3. Nhịp 3 (18,6 đến 29,3 s) thưa (agent dựng tự khai): trang xanh lơ lửng trên nền 8 s đầu, trụ con trỏ chỉ mọc cuối nhịp. Không lỗi, nhưng giữ chú ý yếu. Phần dưới màn hình (y > ~1450) trống ở mọi nhịp.
- m4. Màu bạc hà (tháp B-tree ở nhịp 8, tháp trái ở hook khi vòng chạy) trùng màu vòng "đường tìm": chưa gây nhầm trong cảnh 8; nhưng ở hook (t 2–7 s) tháp 20 tầng bị tô bạc hà cùng lúc với vòng, dễ đọc là "tháp nhị phân = tốt". Đề xuất chỉ dùng bạc hà cho vòng, tháp B-tree dùng xanh lam.

## Kết quả theo mục
**Kỹ thuật (ffprobe/ffmpeg, đo thật):** 1080×1920, H.264, yuv420p, AAC 48 kHz stereo, 76,46 s (≤ 100 s, đạt). **24 fps** (không phải 30 fps của docs/04; đã ghi ngoại lệ Lemo; chấp nhận, cần người xem trên nền tảng thật). Loudness tích hợp **−14,1 LUFS**, LRA 2,3 LU, **true peak −2,2 dBTP** (≤ −1,5: đạt; không clip, max −2,2 dB). Lời hơn nhạc 10 dB theo mix.py (không tự đo lại được tách lớp).
**Nội dung:** Chữ/số/code đối chiếu storyboard "Chữ trên màn hình", script đã pass và `research/code/output.txt`: khớp (hàng `1000000 | 20 | 3 | 3`, `1000000000 | 30 | 5 | 4`; `100^3`, `2^20`). Nhãn "giả định" (hook, nhịp 4, 5, 8), "cây đầy lý tưởng", "tính cho cây đầy · giả định" (47,8 s đến cuối nhịp 6), "Giải thích: mỗi nút ~ một trang", nguồn docs: đều hiện. Chữ MỚI (D1 `1 khối = 1 trang`, D2, D3) đã qua delta fact-check (passed, minor: nên thêm "mô hình" cho D1; không chặn). Không PII, không tên công ty, không B+tree.
**Quy tắc người dùng:** frame 0 hiện đủ tiêu đề, 20 tầng vs 3 tầng, nhãn giả định (đạt, nhưng xem M1); không chip mã tập (đạt); số bằng chữ số trên hình và phụ đề (đạt); outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" + "Giọng đọc tạo bằng TTS (AI)" (đạt, 72,5 đến 76,5 s).
**Bố cục (đo ink bbox trên frame mp4):** tiêu đề 539,5; dòng phụ 539,5; thẻ phụ đề 539,5; outro 539,5; thẻ nhịp 2/7 và thẻ code 539,5; bục nhịp 1 539,5; nhịp 3, 4, 6, 8 tâm 539,0–539,5. Ngoại lệ: nhịp 5 (M2). Chữ nhỏ nhất ước ~30 px (đạt theo ghi chú; đo gián tiếp). Khung chuyển cảnh (8 đoạn, mỗi 0,1 s) trượt sạch, không chồng ngoài ý đồ. Không nhấp nháy mạnh. Đã xem toàn phim mỗi 2 s và crop phóng đại; chưa xem từng frame 24 fps.
**Phụ đề:** 30 cụm, ≤ 2 dòng × 30 ký tự (đạt), khớp lời đọc/chính tả thuật ngữ. Cụm ngắn nhất 1,42 s ("đi qua từ gốc đến lá.", 20 ký tự, ~14 ký tự/s): đọc được, chấp nhận. Cụm 1,5 đến 1,6 s dài 27–28 ký tự (~18 ký tự/s): sát giới hạn, chấp nhận.
**License:** `assets/LICENSES.md` và `video/CREDITS` đủ: Be Vietnam Pro, JetBrains Mono (OFL 1.1), sample CC0 (FreePats, VCSL, VS Chamber), foley tự tạo, VieNeu-TTS (theo voice.md). Đạt. Mô tả/TTS note/outro nằm ở bước publish-prep, chưa kiểm ở đây.

## Cần người nghe (không đo được bằng số)
Nghe toàn bộ VO: `pronunciation.tsv` vẫn `ear?` (1 triệu, 100 mũ 3, 8 kB, 1 tỉ, 15/16, B-tree, InnoDB, SQLite, PostgreSQL), nhịp ngắt câu, ba khoảng lặng (10,07–10,55 · 44,28–44,77 · 55,63–56,13), nhạc không lấn lời.


## Delta lần 2 (2026-12-06, đo lại trên mp4 mới)
**Verdict: PASSED.** M1 và M2 đã sửa (đo bằng điểm ảnh trên frame trích từ mp4). Còn 3 minor, không chặn.

**Đã sửa**
- M1 (hook 0 đến 7,3 s): hở giữa đáy dòng phụ (y ~428) và đỉnh tháp 20 khối: 29 px ở t=0, giảm dần theo đẩy vào ×1,03 còn ~29 px đến ~7,0 s (đo chữ thật, kiểm bằng crop phóng 3x ở 6,5 s và 7,0 s). Mọi frame lấy mẫu 8 fps từ 0 đến 7,0 s: hở ≥ 12 px. Vòng "đường tìm" ở 6,5 s nằm trên tháp nhỏ, không đè chữ. Tháp tối (xám đậm/xanh đậm), không còn bạc hà (m4 đã sửa).
- M2 (nhịp 5, 38,96 đến 47,44 s): ink bbox hai bục x 210–869, tâm 539,5 ở t=39,3 / 41 / 43,5 / 46,5 / 47,4 (một bục ở 39,0: x 186–893, tâm 539,5; đủ hai bục: tâm 539,5, trong 180–900). Cột bục tâm 359,5 và 719,5 (đối xứng quanh 539,5).
- m1: nhãn dưới bục có: `3 tầng`/`4 tầng` + số khoá, `500 nhánh/nút` + `fan-out giả định`. Khớp storyboard và delta fact-check (E1).
- m4 màu: đạt. m2 phụ đề: quét mọi frame (24 fps) vùng thẻ phụ đề: không có thẻ rỗng đến 72,46 s (thẻ outro thay bằng khối outro). Còn kiểu wipe nửa chữ khi chuyển cụm (chấp nhận).
- d3: nhãn `số tầng tính cho cây đầy · giả định` đúng chữ, thẻ san hô, không chạm bục (nhịp 6, 47,8 s đến cuối).
- Chuyển cảnh 38,96 s (12 frame 24 fps xem lại): bảng mới trượt vào, bảng cũ trượt ra, không rác. Một lỗi nhỏ, xem m5.

**Minor còn lại (không chặn)**
- m5. 38,96 đến ~39,10 s (2 frame): bục mới trượt lên đi ngang sau thẻ phụ đề cũ ("đi qua từ gốc đến lá.") nên bục và thẻ chồng nhau ~0,08 s. Trong khung chuyển cảnh storyboard cho phép tràn; không sửa bắt buộc.
- m6 (d5b chưa đạt như agent dựng báo). Khay 16 ô nhịp 6: ở ~52,5 đến 52,8 s và ~54,5 đến 54,8 s chỉ có ~3 ô vàng (đếm trên crop phóng, khoảng 3/11 ô hiện, tức < 8), trong khi chữ trên tay "trang đầy 1/2 đến 15/16". Dao động ngắn (~0,3 s mỗi lần), minh hoạ; không gây hiểu nhầm số liệu vì có nhãn, nhưng ghi nhận BUILD-NOTES "không đi dưới 8" là sai. Đề xuất: nâng min lên ≥ 8 ô.
- m7. Nhịp 5, cụm nhãn dưới bục đo bbox tâm 531,0 (43,5 đến 47,4 s) và 549,0 (41 s, khi chỉ có nhãn trái hẹp); do hai nhãn khác bề rộng ("1.000.000.000 khoá" 307 px so với "fan-out giả định" 273 px). Trục từng cột đúng 359,5/719,5, đối xứng quanh 539,5, như hook (nhãn hai cột cũng đối xứng bằng trục, không phải bbox). Storyboard dòng "Căn giữa" chỉ nói "không có chỗ lệch có chủ ý", không ghi ngoại lệ cho nhãn nhịp 5. Đánh giá: tuân luật 10 ở mức trục cột; lệch bbox 9 px là do bề rộng chữ, chấp nhận nhưng nên thêm 1 dòng vào storyboard ("nhãn hai cột căn theo trục cột ±180, bbox cụm có thể lệch tới 9 px do độ rộng chữ") hoặc căn lại.
- d1: chú giải "1 khối ~ / 1 trang / (mô hình)": ink dòng cuối bottom y=769, đỉnh nền (viền nhạt) ~772; hở ~3 đến 10 px (nền màu rất nhạt, không có đường viền chữ đè), không chồng/chạm rõ. Dưới 12 px nhưng ở mức chấp nhận; đề xuất dời chú giải lên ~10 px nếu sửa.
- m3 (nhịp 3 thưa) và hạ tầng trống y > 1450: không đổi.

**Quét lại toàn phim**: 23 điểm mỗi 3 s (8–74 s) ở crop y 230–1480 + 153 frame 2 fps + chuyển cảnh: không phát sinh chồng hình mới. Outro 72,5 đến 76,5 s đủ chữ, tâm 539,5 (kiểm lần 1 và frame 74 s).
**Kỹ thuật (đo lại)**: 1080×1920, H.264 yuv420p, AAC 48 kHz, 24 fps, 76,458 s; loudness tích hợp ~ -14,1 LUFS, LRA 2,3 LU, true peak -2,2 dBTP (≤ -1,5, đạt).

Sửa nhỏ sau QA delta (m6,e2,m7,d1) — chưa QA độc lập lại; đề nghị soi nhanh khay 16 ô (nhịp 6, 51,6–56 s; bảng đếm trong video/BUILD-NOTES.md).

## Soi nhanh lần 3 (2026-12-06, phạm vi hẹp, đo độc lập trên mp4 mới)
- ffprobe: h264 1080x1920 **24 fps** (như hai lần trước, theo series), AAC 48 kHz, 76,46 s. ebur128: LRA 2,2 LU, true peak -2,1 dBTP (<= -1,5: đạt).
- (1) Khay 16 ô nhịp 6: đếm pixel vàng (239,188,91)+-12 / 632 px mỗi ô, lưới 0,1 s, 51,5-56,0 s: 51,5 = 0 (trước nhãn, nhãn hiện 51,7); 51,6-52,4 = 11,8; 52,5-52,9 = 8,8; 53,0-53,4 = 13,7; 53,5-53,9 = 9,8; 54,0-54,4 = 12,7; 54,5-54,7 = 7,8 (làm tròn 8; ô viền ăn pixel); 54,8-56,0 = 14,8. Từ lúc nhãn hiện luôn trong [8, 15], không còn khoảng 0 ô, mặt khay không che ô (xem frame 51,0/52,0/54,0/55,0/56,0). Đạt.
- (2) Bục trái: 41,7 s còn "3 tầng 1.000.000 khoá", 41,9 s đã "4 tầng 1.000.000.000 khoá". Tâm bục (ink) 539,5 (x 210-869) cả hai frame; cụm nhãn tâm 530,5-531 (ngoại lệ có ghi); không chồng/chạm. **minor (m8)**: lời "một tỷ khóa" nói ở 39,42-39,94 s nhưng nhãn đổi muộn ở 41,8 s (trễ ~1,9 s so với cuối từ "khóa"; thay đổi rơi vào "nút," -> "bố trí chỉ cần 4"); trong lúc đó bảng trên đã có hàng 1000000000 và phụ đề nói "1 tỉ khoá" trong khi nhãn ghi 1.000.000 khoá. Không sai sự thật, không chặn; khuyến nghị (không bắt buộc) dời mốc về ~40,0 s hoặc chấp nhận vì khớp lúc trang thứ 4 rơi.
- (3) Chú giải hook (frame 0-8 s, mỗi 0,5 s): đáy chú giải ~753 px, đỉnh nền sàn ở x=540 ~771 px -> hở ~18 px; mép trái chú giải 470 so với mép phải tháp ~443 -> hở ~27 px; đỉnh tháp (457-471) so với đáy dòng phụ (434) -> hở 23-37 px. Tất cả >= 12 px. Đạt.
- (4) Ngoại lệ cụm nhãn nhịp 5 (tâm 531) đã có trong storyboard.md (grep 531). Đạt.
- (5) Quét ~2 s toàn phim (contact sheet) + frame đầy đủ 41,5/42,5/51,0/52,0/54,0/55,0/56,0: không thấy chồng/chạm mới, không thẻ rỗng; chuyển cảnh 41,5-42,5 sạch (bảng, bục, nhãn, phụ đề tách rời). Đạt.
- (6) Xem (2) và ffprobe ở trên. Đạt.
- Không sửa nội dung. Chưa nghe lại toàn bộ âm thanh (ngoài phạm vi).

**Verdict lần 3: PASSED** (1 minor m8 tuỳ chọn).


## Lần 4 (2026-12-07): QA delta độc lập sau khi VO render lại ("B tree", "clustered" đọc tiếng Anh)
**Verdict: FAILED** (1 major mới M3, 5 minor). Không sửa video. Đo trên `exports/alg17-vi-sao-database-dung-b-tree.vi.mp4` (mtime 01:22), `subtitles_vi.srt`, `poster.jpg`. Đã xem frame đầy đủ độ phân giải ở 0,1 / 3,5 / 6,9 / 7,8 / 13 / 18,4 / 24 / 29,5 / 34 / 38,8 / 39,8 / 43,5 / 47,2 / 53 / 58 / 62,5 / 69 / 71,2 / 73 / 75,8 s + poster, và 4 frame quanh mỗi ranh giới 8 nhịp (ở 540 px, chỉ để bắt chồng hình khi chuyển cảnh). Chưa nghe âm thanh (không có khả năng nghe).

**Major**
- **M3. 33,5 đến 39,4 s (nhịp 4): tháp 20 khối trong hộp "2^20 ≈ 1.000.000 → 20 tầng" xuyên qua viền dưới hộp.** Hộp y 918–1018, chân tháp tới ~1027 (tràn ~9–10 px, crop phóng 4x ở 38,8 s: chân tháp đè lên viền và bóng hộp). Hình đè mép khung ngoài ý đồ. Lỗi có từ bản cũ (hai lần QA trước không bắt), không do delta, nhưng vẫn là chồng hình. Đề xuất: thu tháp ngắn lại hoặc nâng lên ≥ 12 px trong hộp.

**Kỹ thuật (đo thật)**
- ffprobe: h264 yuv420p 1080×1920, **24 fps** (ngoại lệ Lemo, như lần trước), AAC 48 kHz stereo; video 76,125 s, audio 76,100 s (khớp "~76,125 s"; ≤ 100 s đạt).
- ebur128: **−14,1 LUFS**, LRA 2,0 LU, **true peak −2,3 dBTP** (≤ −1,5 đạt); volumedetect max −2,3 dB, không clip. Đã không chạy loudnorm.
- Mốc nhịp: vo.json 0 · 7,58 · 19,16 · 30,18 · 39,52 · 47,90 · 58,84 · 66,34 · 72,14, tổng 74,94 s. Mỗi cụm phụ đề (29 cụm trong SRT) bắt đầu/kết thúc đúng mốc nhịp (cụm đầu nhịp 2 = 7,58; nhịp 3 = 19,16; nhịp 4 = 30,18; nhịp 5 = 39,52; nhịp 6 = 47,90; nhịp 7 = 58,84; nhịp 9 = 72,14).
- Khoảng lặng (VO wav, silencedetect −40 dB): 10,26–10,54 · 44,50–44,89 · 55,14–55,74, khớp mốc mới (timeline sil1/2/3 = 10,24–10,54 · 44,47–44,88 · 55,14–55,74). Trên mp4 −45 dB: 10,28–10,54 và 55,22–55,73 là lặng; khoảng 44,47–44,88 không xuống dưới −45 dB: đuôi nhạc/hơi ở −36 dB (44,47) giảm còn −47 dB (44,75); mean −53 dB. Không có nốt mới trong khoảng. Chấp nhận (minor m9: không "0" tuyệt đối như ghi chú mix).
- Tâm x=540: `check_center.mjs` chạy lại (1523 khung): chữ 0,00 px, phụ đề 0,00 px. Xem lại bằng mắt: tiêu đề, hai nhãn cột, thẻ phụ đề, outro, bục nhịp 5 đối xứng; outro 75,8 s cân giữa. Đạt.
- `check_layout.mjs` chạy lại (1523 khung, bỏ 119 khung chuyển): chồng 0, ngoài vùng 0, tight 3: leg2/leg3 11 px, r_a2/r_a3 8 px, n5a/n5b 7 px (n5 hiện từ 40,25 s). Đối chiếu BUILD-NOTES: cả ba đã được ghi là khoảng cách dòng trong cùng một khối chữ, ngoại lệ chấp nhận ở QA lần 2/3, không đổi so với trước. Xem frame 0,1 / 47,2 s: đúng là các dòng liền nhau, không chạm. Chấp nhận. Lưu ý: tool không bắt M3 (tháp là hình, không phải khối chữ).

**Nội dung / phụ đề**
- Phụ đề khớp `text` trong vo.json từng nhịp (kiểm đọc 29 cụm); ≤ 2 dòng; số bằng chữ số; "B-tree", "InnoDB", "clustered index" đúng chính tả. Cụm nhịp 7 (58,84–66,04: "B-tree còn giữ khoá…", "Hash index chỉ so sánh bằng.", "Tóm lại…") chia lại hợp lý; cụm ngắn nhất "Hash index chỉ so sánh bằng." 1,68 s, ổn.
- Chữ trên hình khớp storyboard (bảng 1000000 | 20 | 3 | 3, 1000000000 | 30 | 5 | 4; 100^3, 2^20; nhãn giả định hook/nhịp 5/6/8; "số tầng tính cho cây đầy · giả định"). Không PII. Outro + "Giọng đọc tạo bằng TTS (AI)" có (75,8 s).
- Hook 0,1 s: đủ tiêu đề, 20 vs 3 tầng, nhãn giả định; không chip mã tập. Poster (4,2 s) là hook hợp lệ (phụ đề "Cây nhị phân cân bằng cần 20 tầng. Cây nhiều nhánh,"). Đạt.
- **Giọng TTS: chưa kiểm được** (không nghe). `pronunciation.tsv` mọi mục vẫn `ear?`, kể cả "B tree" và "clustered" mới. Bắt buộc người nghe: "B tree" 3 chỗ nhịp 2, 7, 8; "clustered" nhịp 6 (50,4–53 s); ba khoảng lặng; nhạc không lấn lời.

**Minor mới/còn**
- m9: lặng 44,47–44,88 có đuôi đến −36 dB (xem trên).
- m10: nhịp 2 (7,58 đến ~11 s) chỉ có phụ đề trên nền trống ~3,4 s trước thẻ database đầu (frame 7,8 s); 3 giây đầu của nhịp là chữ phụ đề, hơi thưa (hook vẫn tốt vì nhịp 1).
- m11: nhịp 4 ~34 s phụ đề nói "cần 20 tầng" khi hộp 2^20 chưa hiện chữ (chỉ có tháp, rỗng); chữ vào sau.
- m12: nhịp 5 bảng vào lúc 39,5–39,9 s, hàng 1000000000 chưa có khi VO đã nói "1 tỉ khoá" (khoảng 0,5 s, chấp nhận).
- m13: chuyển cảnh 47,9 s: bục khay vào trượt sát đáy thẻ phụ đề cũ ("Cây còn tự cân bằng…") ~0,1 s; trong khung chuyển cho phép (tương tự m5).
- Cũ giữ nguyên: m3 (nhịp 3 thưa), m8 (nhãn 4 tầng muộn), 24 fps.

**Tài liệu cũ cần cập nhật (không phải lỗi video)**: `storyboard.md` (bảng nhịp, "76,46 s", ba khoảng lặng cũ 10,07 · 44,28 · 55,63), `video/BUILD-NOTES.md` (76,46 s, ba lặng, "118 khung", "tight 2"), `video/TREATMENT.md` nếu có mốc; TP −2,3 (không phải −2,2/−2,1).

**Để pass cần**: sửa M3 (dựng lại), rồi QA delta hẹp; sau đó người nghe checklist âm thanh.


## Lần 5 (2026-12-07): QA delta độc lập sau sửa M3 (tháp 20 khối nhịp 4)
**Verdict: PASSED** (M3 đã đóng; không phát sinh lỗi mới; còn minor cũ). Đo trên `exports/alg17-vi-sao-database-dung-b-tree.vi.mp4` (mtime 01:39), `subtitles_vi.srt`. Không sửa video, không chạy loudnorm. Chưa nghe âm thanh (không có khả năng nghe).

- **(1) M3 đóng.** Đo pixel mực tháp (khác nền hộp) tại 34,5 / 36 / 38,3 / 38,8 s: tháp y 932 đến 1003, hộp viền dưới y 1017–1018, **hở 14 px** (>= 12) ở cả bốn mốc; trên hộp: viền trên 917–918, tháp cách 14 px. Crop phóng 4x (38,8 s): tháp nằm trọn trong hộp, đếm được dạng 20 lớp xếp chồng, đọc là tháp cao; cột icon x ~249,5 (cùng cột icon với khối 3 tầng ở x 250, thiết kế icon-trái, không phải trục 540 của cụm). Hộp/chữ vẫn căn x=540.
- **(2) Kỹ thuật.** ffprobe: h264 1080x1920, 24 fps (ngoại lệ Lemo như trước), AAC 48 kHz, video 76,125 s, audio 76,100 s. ebur128: **-14,1 LUFS**, LRA 2,0 LU, **true peak -2,3 dBTP** (<= -1,5 đạt). `check_center.mjs`: chữ 0,00 px, phụ đề 0,00 px (1523 khung). `check_layout.mjs`: overlap 0, outside 0, tight 3 (leg2/leg3 11 px, r_a2/r_a3 8 px, n5a/n5b 7 px; đều là khoảng cách dòng trong cùng khối chữ, ngoại lệ đã chấp nhận lần 2/3/4, không đổi). Ba khoảng lặng: silencedetect -45 dB trên mp4: 10,28–10,54 và 55,22–55,73 là lặng; 44,47–44,88 vẫn có đuôi nhạc ~-36 đến -47 dB, như m9 lần 4 (không đổi).
- **(3) Phần còn lại nhịp 4 và chuyển cảnh.** Xem frame 33,3 / 33,5 / 33,7 / 36 / 39,3 / 39,5 / 39,7 s: hộp "100^3" và bảng, thẻ phụ đề "nên 3 tầng…" không chạm; hộp 2^20 vào sau 33,7 s; ở 39,3 s đủ ba hộp + bảng + chú giải "số tầng tính cho cây đầy · giả định" không chồng; chuyển cảnh 39,5 s: bảng cũ trượt ra, bục mới trượt vào gần đáy thẻ phụ đề cũ ("đi qua từ gốc đến lá.") trong khung chuyển cho phép (cùng loại m5/m13, minor). Không có lỗi mới.
- **(4) Phụ đề.** SRT 29 cụm; ghép văn bản (chuẩn hoá khoảng trắng/nbsp) so với vo.json: **khớp từng chữ**. Số bằng chữ số; thuật ngữ đúng.
- Minor còn lại (không đổi, không chặn): m3, m5, m8, m9, m10, m11, m12, m13, 24 fps.
- **Việc người còn phải làm**: nghe toàn bộ VO (B tree nhịp 2/7/8, clustered nhịp 6, ba khoảng lặng, nhạc không lấn lời), đánh dấu `ear?` trong `pronunciation.tsv`.
- **publish.md cần đổi (cập nhật so với lần 4; xem dòng)**: dòng 8 (QA: passed dựa trên lần 5, lần 4 failed M3, lần 5 passed); dòng 15 và 27 (độ dài hình 76,125 s, VO tới 74,94 s, outro bắt đầu 72,14 s thay vì 72,46/75,26/76,46); dòng 30 (không đổi), dòng 37 (m8 mốc 39,42–41,8 s cũ), dòng 49 (76,125 s, LUFS -14,1, LRA 2,0, TP -2,3), dòng 51 (SRT 29 cụm, không phải 30), dòng 66 (poster) và dòng 210 (mốc nhịp mới 0 · 7,58 · 19,16 · 30,18 · 39,52 · 47,90 · 58,84 · 66,34 · 72,14; ba lặng 10,28–10,54 · 44,47–44,88 · 55,22–55,73; "B tree"/"clustered" đọc tiếng Anh) và dòng 9 nếu stage đã đổi.
