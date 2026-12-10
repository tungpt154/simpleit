# QA — 2026-104-it14-context-switching-co-ton-chi-phi (IT-14, vi)

- **Người kiểm:** qa-reviewer (độc lập), 2026-12-08
- **Bản kiểm:** `exports/it14-context-switching-co-ton-chi-phi.vi.mp4` (script v1.1 đã pass fact-check + delta chữ trên hình)
- **Verdict: FAILED** (1 major, 4 minor, 0 blocker). `gates.qa = failed`. Sửa major rồi kiểm lại nhịp 6.
- **Âm thanh:** reviewer KHÔNG nghe được. Mọi mục "nghe" bên dưới chưa kiểm, cần người nghe.

## Major
| # | Thời điểm | Lỗi | Số đo |
|---|---|---|---|
| M1 | 45,7–50,8 s (nhịp 6, giai đoạn một cột) | Cụm hình chính (khối thread, page table, TLB của "Cùng tiến trình") nằm lệch trái, nửa phải khung trống, vi phạm luật 10 và bài học "cụm hai thẻ phải đối xứng quanh 540 ngay cả khi mới có một thẻ". Chỉ về trục x=540 ở ~51 s khi cột phải hiện. | Bbox vùng y 400–750 trên mp4: x=196–493, tâm 344,5 (lệch ~195 px). Từ 46,0 đến 50,5 s không đổi. Khung chữ bên dưới vẫn tâm 539,5 nên lệch rõ. Producer không ghi lệch có chủ ý trong storyboard. |

## Minor
- m1 (12,5–15 s, nhịp 2 và 4 ở ~21–22 s): chữ "CONTEXT SWITCH", "CHI PHÍ TRỰC TIẾP" có hiệu ứng giải mã (ký tự rác như `*NLTEXT SWITCH`, `#LD9TÍ TRỰC TIẾP`) kéo dài ~0,5 s mỗi lần; đọc được sau khi xong, không chặn. Chỉ báo cho người duyệt thấy cảnh đó trông như lỗi chữ.
- m2: nhãn phụ (`page table`, `TLB`, `code`, `cache`, `luồng cũ/mới`, `bộ nhớ`, dòng phạm vi, hộp CFS) cao khoảng 27–30 px, dưới ngưỡng 30 px của `production-lemo.md`; "luồng mới" và "bộ nhớ" ở nhịp 5 (~33 s) mờ lúc xuất hiện. Đọc được ở full res, hơi nhỏ trên điện thoại.
- m3 (nhịp 3 và 5): sơ đồ minh hoạ (số hàng thanh ghi, số ô cache) không có chữ "minh hoạ" trên hình (đúng m1 của delta fact-check, chưa xử lý). Không có số nào trên hình nên không sai nội dung.
- m4 (SRT): dấu câu lệch lời: cue 6 (11,50) kết "luồng," rồi cue 7 viết hoa "Mỗi"; cue 20 (41,48) kết "miss," rồi cue 21 "Nếu". Trong lời là dấu chấm. Không sai nghĩa.
- m5: ~1 s đầu nhịp 7 (59 s) bệ chiếu 4 lõi nhỏ và phía dưới trống, bố cục hơi lệch trọng tâm lên trên; không chồng hình. Slab 4 lõi 3D bị phối cảnh nghiêng, tâm slab ~525 (vòng 40 chấm tâm 540), chấp nhận vì xoay holo.

## Kết quả từng mục
**Nội dung**
- Chữ trên hình khớp script đã pass: PASS. Xem từng frame mỗi 0,5 s: tiêu đề, `4 lõi · 40 luồng`, `Nhanh hơn 4 luồng?`, `Không tự động`, nhịp 2 đến 6 đúng storyboard, nhịp 7 có đủ `CFS`, `over-schedule`, `"trash the cache"`, `(tài liệu kernel.org)`, `Chưa chắc nhanh hơn`, `Chi phí tuỳ: phần cứng · khối lượng công việc`, dòng phạm vi. Không µs/ms/bội số/%; chỉ có 4 và 40 (số bằng chữ số, cả trong phụ đề).
- Cờ `VÍ DỤ GIẢ ĐỊNH (không có số đo thời gian)`: PASS. Đo dải pixel: hiện 0,0–8,9 s (nhịp 1, gồm câu "Đây là ví dụ giả định.") và 59,2–68,9 s (nhịp 7); tắt ở nhịp 2–6 (không có 4/40). Đúng gate.
- Phụ đề (`captions/subtitles_vi.srt` = `exports/subtitles_vi.srt`, 32 cue): PASS, trừ m4. Mốc cue khớp `vo.json` (nhịp 2 bắt đầu 9,26; nhịp 7 59,18; outro 69,06). lmbench giữ nguyên chữ trong phụ đề, "el em bench" chỉ ở TTS.
- Nhãn opinion/experience: không áp dụng (tập không có OPINION/EXPERIENCE; hedge "chưa chắc", "không tự động", "thường" giữ nguyên).
- Mô tả có dòng ghi chú TTS: CHƯA KIỂM (chưa có `publish.md`; việc của publisher-prep). Nhãn "Giọng đọc tạo bằng TTS (AI)" trên hình ở outro: PASS (tâm 539,5). Tập không thuộc series Đình Sinh nên không cần "làng hư cấu".
- PII/nhạy cảm: PASS, đồ hoạ thuần, không terminal/tab/tên thật.
- **Giọng TTS: KHÔNG NGHE ĐƯỢC.** Danh sách cần người nghe (ASR của producer chỉ sơ bộ): `lmbench` đọc "el em bench" (ASR từng nghe "ben nail"); `CFS` đọc "C F S"; `cache` (ASR nghe "cash"/"cards" lẻ), `cache miss`; `page table` (ASR nghe "patch"/"Paytable"); `TLB`; `CPU`; `context switch`; `working set`; `Linux`; "bốn", "bốn mươi"; "code" (ASR nghe "cốt"); "dở" (ASR "rở"); nhịp ngắt câu ở nhịp 5 và 6 là các đoạn dài nhất (16,6 s và 13,4 s).

**Kỹ thuật (ffprobe/ffmpeg trên mp4)**
- 1080×1920, 30/30 fps, H.264 High yuv420p, AAC LC 48 kHz stereo, video 73,27 s / container 73,35 s: PASS (mục tiêu ≤ 82 s lời, ≤ 88 s tổng; lời kết 69,06 s).
- Loudness: I = -14,0 LUFS, LRA 1,7 LU, true peak -2,3 dBTP (≤ -1,5 đạt), max sample -2,3 dB, không clip: PASS. Không có nhạc nền để so lấn lời (chỉ VO + mix hiệu ứng nếu có; chưa nghe).

**Khả năng xem**
- Căn giữa x=540 (đo bbox mực trên mp4, mỗi 0,5 s từ 0 đến 68 s): tiêu đề (270–809) tâm 539,5 mọi frame; phụ đề tâm 539,5 (540,0 ở 48–49 s); khung chữ chính 179–900 tâm 539,5 ở 4, 12, 19, 25, 35, 50, 66 s; outro chữ 269–810 và nhãn TTS 261–818 tâm 539,5, khung 179–900 tâm 539,5. Hình: vòng 40 chấm, cụm nhịp 3, 4, 5, 7 đối xứng quanh 540 (kiểm mắt). Ngoại lệ duy nhất: **M1**.
- Safe zone: chữ trong x 179–900; đáy phụ đề 1437 (≤ 1440), không có chip sát y≈1430–1465 bên ngoài khung phụ đề; giữa khung "Không tự động" (đáy 1300) và phụ đề (đỉnh 1313) cách 13 px, không chạm. PASS.
- Chồng nhau: không thấy chữ/hình đè nhau ở frame 0,5 s, kể cả khung chuyển cảnh (mặt phẳng quét) và 3 khung glitch quanh 14,8 s (nhiễu viền vòng, không đè chữ). PASS (còn M1 là lệch, không phải chồng).
- Hook 0–3 s: frame đầu hiện trọn tiêu đề, nhãn giả định, 4 lõi, 40 chấm, `4 lõi · 40 luồng`, `Nhanh hơn 4 luồng?`; "Không tự động" xuất hiện ~5,5–6 s kèm lời. Tắt tiếng đoán được câu hỏi; đáp án ra sau 3 s (chấp nhận). Không chip mã tập. Outro/poster: poster.jpg 1080×1920 đúng hook; outro nhịp 8 có nhãn TTS, bệ tắt dần: PASS.
- Nhấp nháy: PASS. Độ sáng trung bình/khung dao động 23,7–29,9 (thang 255), chênh lớn nhất giữa hai khung liền nhau 1,76; không chớp toàn khung, không > 3 lần/giây. Glitch 3 khung và hiệu ứng nhấp nháy nhịp 4 chỉ ở vùng nhỏ, độ tương phản thấp. Không đủ để gây khó chịu, nhưng người duyệt nên xem một lần ở tốc độ thật.

## Việc cần làm
1. (Major) Sửa nhịp 6 giai đoạn đầu: căn cụm cột trái quanh x=540 khi chỉ có một cột (hoặc hiện sẵn cả hai cột mờ đối xứng), render lại, đo lại tâm.
2. Người nghe duyệt danh sách phát âm ở trên trước publish.
3. Tuỳ chọn: sửa m2/m3/m4.

Ghi chú về producer: số liệu tự báo (30 fps, 73,27 s, bệ chiếu, 6 cặp "sát") đo lại thấy đúng với mp4; claim "đã kiểm nhịp 6–7 bằng mắt" không bắt được lỗi lệch trái nhịp 6 (M1). Sửa xong thì QA độc lập phải chạy lại delta nhịp 6.

## Sửa sau QA lần 1 (motion-producer, 2026-12-08)

Trạng thái: **chưa qua QA độc lập**. `gates.qa` giữ `failed`; QA độc lập cần chạy lại delta (nhịp 6, nhãn mới, phụ đề). Bản mp4 đã dựng lại hoàn toàn (`sh video/build.sh`), `check_center` và `check_layout` sạch (overlap 0, outside 0; 7 cặp "sát" 7–9 px là khoảng cách giữa các dòng trong cùng một bảng chữ, như bản trước). Số đo dưới đây đo trên **mp4 xuất ra**, bbox mực vùng y 400–960, ngưỡng sáng > 80.

- **M1 (major) — đã sửa.** Nguyên nhân: cảnh nhịp 6 đặt cột trái cố định ở x thế giới −1,8 nên khi chưa có cột phải thì cụm nằm lệch trái. Sửa trong `video/film.js` (`S6`): một cột thì đặt ở tâm (LX=0); trước khi cột phải hiện (K.b6_con − 0,8 đến − 0,1 s) hai cột cùng trượt đối xứng ra ±1,8 (cột phải vừa trượt vừa hiện), nhãn đi theo. Thêm bù −4 px cho cả cảnh hai cột vì phối cảnh làm mép phải vượt ~7 px. Số đo (tâm x, mục tiêu 540 ± 1):
  - Bản cũ: 46,0–50,5 s = 344,0; hai cột 51,0–58,5 s = 543,5–544,0.
  - Bản mới, mỗi 0,5 s từ 44 đến 59: 45,5 s 539,5; **46,0–50,5 s: x 392–687, tâm 539,5 (một cột)**; 51,0–58,5 s: x 192–888, tâm 539,5–540,0 (hai cột); 59 s 539,5. Đo mịn 0,1 s quanh 50,2–51,8: 50,2–50,5 s 539,5; trong lúc trượt 50,6–51,1 s tâm 522,5–537,0 (chuyển động 0,6 s, cột phải đang hiện dần); từ 51,2 s ổn định 539,5.
  - Đã xem nguyên khổ 1080×1920 các frame 46,5 / 50,7 / 53 / 58 s (cột đơn nằm giữa, hai cột đối xứng, bảng chữ và phụ đề cùng trục).
  - Quét lại toàn video mỗi 0,5 s (bản trước sửa M1, cùng phép đo): các nhịp 1, 2, 3, 7, 8 tâm 539,5–541 (nhịp 3: 532–539 do bệ xoay phối cảnh). Không còn cụm một-thẻ lệch kiểu M1. Còn lệch nhẹ do 3D, không phải bố cục một thẻ: nhịp 4 (22,5–28 s) tâm 542–546, nhịp 5a (28,5–35,5 s) tâm 502–562 vì ô cache và thanh bộ nhớ xoay theo camera (yaw −8° đến +4°); nhịp 5b (36,5–43 s) ngưỡng 80 chỉ bắt ô cache trái (tâm 496) vì ô cache phải còn nét đứt mờ (đã thấy trên frame 38 s: hai ô đối xứng về mắt quanh 540). **Chưa sửa**, ghi là rủi ro còn lại, QA nên xem lại bằng mắt ở 28–36 s.
- **m2 — đã sửa.** Mọi nhãn phụ cỡ 30 → 34 px (page table, TLB, ASID, code/hệ điều hành, cache, bộ nhớ, luồng cũ/mới, working set, PC, hộp CFS, dòng phạm vi); `STACK` nhịp 7 dời lên từ y 790 xuống 764 để hộp x3/x4 không chạm khung phụ đề. Nhãn "bộ nhớ", "luồng mới", "cache" nhịp 5 giờ hiện trong 0,1 s (trước 0,3 s) và màu sáng; đã xem frame 32,9 và 34,2 s. Nhãn dòng giả định nhịp 1 và 7 (30 px) giữ nguyên vì nằm trong khung 700 px. Nhãn "cache" nhịp 5a dời sang trái ô cache vì chấm luồng mới chạy qua chỗ nhãn cũ (frame 34 s trước sửa: chấm đè lên chữ).
- **m3 — đã sửa (chữ mới).** Thêm nhãn `SƠ ĐỒ MINH HOẠ` (32 px, căn giữa, khung dưới tiêu đề, y 322–382) ở nhịp 3 và 5. Ghi vào `storyboard.md` (bảng "Chữ trên màn hình" + ghi chú cảnh 3 và 5). **Cần delta fact-check** cho chữ mới này (không có số, không có khẳng định kỹ thuật).
- **m4 — đã sửa.** `video/tools/prepare.py`: cue 6 "giữa các luồng," → "giữa các luồng."; cue 20 "kèm cache miss," → "kèm cache miss."; dựng lại, `captions/subtitles_vi.srt` và `exports/subtitles_vi.srt` giống nhau (32 cue, mốc không đổi). Lời đọc không đổi.
- **m1 — đã giảm.** Hiệu ứng giải mã ký tự rác của `CONTEXT SWITCH` và `CHI PHÍ TRỰC TIẾP` rút từ 0,75/0,7 s xuống 0,4 s (tick và khoá âm thanh đổi theo). Các dòng cuộn khác (Không tự động, → cache miss, Chưa chắc nhanh hơn) không đổi.
- **m5 — không sửa** (theo yêu cầu).

Kỹ thuật bản mới (ffprobe/ffmpeg): 1080×1920, 30 fps, H.264 yuv420p, AAC; video 73,27 s / container 73,35 s; I = −14,0 LUFS, LRA 1,8 LU, true peak −2,2 dBTP (≤ −1,5 đạt). `loudnorm.py` chạy đúng một lần trong build cuối (LOUDNORM_TP −2.5). Chưa nghe lại âm thanh (lời đọc không đổi; mix có đổi tick/khoá của hai dòng cuộn rút ngắn).

## QA lần 2 (qa-reviewer độc lập, 2026-12-08)

- **Verdict: PASSED** (0 blocker, 0 major, 3 minor mới/còn). `gates.qa = passed`. Không đặt stage publish-ready.
- Bản kiểm: `exports/it14-context-switching-co-ton-chi-phi.vi.mp4` dựng lại. Trích frame mỗi 0,25 s (293 frame, thư mục tạm riêng), đo bbox mực trên mp4, xem frame ở độ phân giải đủ lớn (crop).
- **Âm thanh: KHÔNG NGHE ĐƯỢC.** Chưa kiểm phát âm, ngắt câu, tick/khoá của hai dòng cuộn rút ngắn. Cần người nghe: `lmbench` (đọc "el em bench"), `CFS` ("C F S"), `cache` / `cache miss`, `page table`, `TLB`, `CPU`, `context switch`, `working set`, `Linux`, `code`, "bốn", "bốn mươi", nhịp ngắt câu ở nhịp 5 (dài nhất) và nhịp 6.

### M1 (nhịp 6): ĐÃ SỬA, xác nhận trên mp4
- 45,75–50,25 s, cụm một cột: x 392–687, tâm 539,5, không đổi (trước đây 196–493, tâm 344,5).
- Trượt đối xứng 50,5–51,0 s: tâm 533,5 / 536,5 / 539,5 (chuyển động có chủ ý ~0,6 s, tạm thời); từ 51,0 s hai cột x 192–887, tâm 539,5–540,0 đến hết nhịp. Xem frame 46,5 và 53 s: cột đơn nằm giữa, hai cột `page table`/`TLB` đối xứng. PASS.

### Nhịp 4 và 5 (producer tự nhận còn lệch): tự đo, xếp MINOR, không major
- Nhịp 4 (23–28 s): tâm 539,0–545,5 (chạm 545,5 ở 28 s). Lệch tối đa ~6 px do phối cảnh; cụm đối xứng bằng mắt. Vượt ±1 px nhưng không nhìn thấy.
- Nhịp 5a (28,5–35,5 s): ô cache (tấm chính) tâm 533–544; **thanh "bộ nhớ" trôi từ tâm 494 (28,5 s) qua 540,5 (32,5 s) đến 562 (35–35,5 s)**, tức −45 px rồi +22 px so với trục. Nguyên nhân: camera nghiêng/xoay (yaw) kèm phối cảnh giữa hai tầng độ sâu; đây là chuyển động camera liên tục, đi qua tâm ~32,5 s, không phải bố cục cố định lệch một bên (khác M1: ở M1 cụm đứng yên lệch 195 px trong 5 s, nửa phải trống). Nhãn "cache" đặt bên trái ô cache nên bbox cả vùng (nêu trong báo cáo producer) lệch thêm; nhãn này là phụ, không phải cụm chính.
- Nhịp 5b (36,5–43 s): ô cache trái và ô nét đứt phải đối xứng, tâm cụm 539,5 (đo toàn vùng; xem frame 38 s).
- Lý do không major: (a) chuyển động có chủ ý, tạm thời, hai tầng đối xứng quanh 540 trong thế giới 3D; (b) tấm chính lệch ≤ 10 px; (c) khung chữ, tiêu đề, phụ đề luôn 539,5; (d) không chồng hình. **Nhưng** luật 10 yêu cầu lệch có chủ ý phải ghi trong storyboard, mà storyboard chỉ ghi "Không có chỗ lệch có chủ ý" (dòng 47) và không nhắc yaw nhịp 5a. Đây là minor (m6) về hồ sơ, kèm rủi ro thị giác nhẹ (thanh bộ nhớ lệch tới 45 px ở đầu nhịp 5a, ~2 s). Nếu chủ kênh áp luật 10 nghiêm (kể cả camera), có thể nâng thành major; reviewer chọn minor vì camera yaw theo `TREATMENT.md` (camera nghiêng, trượt chậm).

### Minor còn lại / mới
- m6 (mới, hồ sơ): storyboard cần ghi camera yaw nhịp 4 và 5a là lệch tạm thời có chủ ý (nhịp 4 ≤ 6 px, nhịp 5a thanh bộ nhớ −45/+22 px) hoặc làm yaw đối xứng.
- m5 (giữ nguyên, không sửa): ~59 s đầu nhịp 7 bệ 4 lõi nhỏ, phía dưới trống.
- m7 (mới, nhẹ): nhịp 7 ~66 s các hộp chữ xếp sát nhau và sát phụ đề (khoảng cách 11 px giữa hộp "(Luồng cấp hệ điều hành…)" và đỉnh phụ đề 1313; 11 px giữa các hộp). Không chạm, không chồng.
- m2/m3/m4/m1 của lần 1: đã sửa (xem bên dưới).

### Hồi quy toàn phim
- Tiêu đề (y 255–315) và phụ đề (y 1313–1440): 293 frame, mọi frame có chữ đều tâm 539,5 ±1. Khung chữ chính (y 960–1300) tâm 539,5 mọi frame, trong x 179–900 (ngoại lệ ghi nhận do mặt phẳng chuyển cảnh quét toàn khung ở 22,0 / 45,25 / 59,0 s và một frame 9,25 s đo 402–651: khung chữ đang dựng, không phải lỗi). Outro (70,5–73 s): chữ và nhãn "Giọng đọc tạo bằng TTS (AI)" trong khung 179–900, tâm 539,5 (xem frame 72,5 s). PASS.
- Nhãn `SƠ ĐỒ MINH HOẠ`: hiện 15,75–22,0 s (nhịp 3) và 28,25–45,25 s (nhịp 5), tâm 539,5, rộng 501 px, ngay dưới tiêu đề, trong safe zone, không chồng. Không hiện ở nhịp 1/2/4/6/7. PASS (m3 đóng). Chữ mới cần delta fact-check do fact-checker (không số, không khẳng định kỹ thuật; chưa thấy ghi nhận delta).
- `VÍ DỤ GIẢ ĐỊNH (không có số đo thời gian)`: 0–9,0 s và 59,0–68,75 s, tâm 539,5. PASS.
- Nhịp 7: có `CFS`, `over-schedule`, `"trash the cache"`, `(tài liệu kernel.org)`, `Chưa chắc nhanh hơn`, `Chi phí tuỳ: phần cứng · khối lượng công việc` (xem frame 62, 66 s). Không µs/ms/bội số/%. PASS.
- Nhãn 34 s (nhịp 5a): nhãn "cache" đã dời trái ô cache, chấm luồng mới (~233 px trong crop) chạy ở chỗ khác, không đè nhãn. PASS. Nhãn "bộ nhớ", "luồng mới", "cache" đọc rõ (frame 30, 34 s). Cỡ nhãn phụ nhìn thấy lớn hơn lần 1; không đo được px chính xác bằng bbox, tin báo cáo producer 34 px, ghi nhận nhìn đạt (≥ 30).
- Glitch giải mã `CONTEXT SWITCH`/`CHI PHÍ TRỰC TIẾP`: rút còn 0,4 s theo producer; không quan sát thấy khung chói. Độ sáng trung bình/khung (toàn phim) không có đột biến; không chớp toàn khung. PASS (m1 đóng).
- Phụ đề: `captions/subtitles_vi.srt` = `exports/subtitles_vi.srt` (cmp giống nhau), 32 cue, không cue nào < 1,4 s, cue 6 kết "…các luồng." và cue 20 kết "…cache miss." (m4 đóng). Mốc không đổi so với lần 1 đã khớp `vo.json`; không dựng lại so khớp từng từ (lời đọc không đổi). PASS.
- Kỹ thuật: 1080×1920, 30 fps, H.264, AAC; video 73,27 s (container 73,35 s) khớp; loudness LRA 1,8 LU, true peak −2,2 dBFS (≤ −1,5 đạt), I ≈ −14 LUFS theo producer, không clip. PASS.
- PII/nhạy cảm: đồ hoạ thuần. PASS.

### Việc còn lại (không chặn gate)
1. Người nghe duyệt danh sách phát âm ở trên (chưa ai nghe bản này).
2. Delta fact-check cho chữ mới `SƠ ĐỒ MINH HOẠ`; ghi camera yaw (m6) vào storyboard.
3. `publish.md` phải có dòng ghi chú TTS (chưa tồn tại, việc của publisher-prep).
