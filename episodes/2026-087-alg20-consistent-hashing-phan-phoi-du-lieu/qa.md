# QA — 2026-087-alg20-consistent-hashing-phan-phoi-du-lieu

**Verdict mới nhất (lần 3, delta sau VO render lại, 2026-12-07): PASSED** (0 blocker, 0 major; minor còn lại m8-m10 cũ + m11 mới). Lần 2 PASSED (2026-12-06) và lần 1 FAILED giữ nguyên bên dưới làm lịch sử. Còn mục cần người nghe (âm thanh).

## QA lần 3 (delta) 2026-12-07
Phạm vi: bản dựng lại với VO render lại ("cache" đọc tiếng Anh; nhịp 3 dài 8,00 s; các nhịp sau +0,72 s). Phương pháp: ffprobe/ebur128/silencedetect trên mp4; check_layout.mjs chạy lại (step 0,05 s, 1563 khung, 80 khung chuyển máy bỏ qua); giải mã mp4 quét 4 fps (313 khung) đo ink bbox từng khối chữ; quét 24 fps nhịp 7 (59,9-61,3 s); xem nguyên khổ 1080x1920 ~40 khung (đầu-giữa-cuối mỗi nhịp, 8 điểm chuyển cảnh, outro 74,6-78 s, poster); đối chiếu srt với vo.json/words.json/script.

**Kỹ thuật (đo lại, độc lập)**
- ffprobe: h264 yuv420p 1080x1920, 24 fps (ngoại lệ Lemo), 1875 khung = 78,125 s; AAC 48 kHz stereo 78,10 s; video 1,36 Mbps.
- ebur128 peak=true toàn phim: **-14,1 LUFS**, LRA 2,2 LU, **true peak -2,4 dBTP** (<= -1,5 đạt). Một giây đầu (0-1,2 s, trường hợp bản trước hỏng): true peak **-2,8 dBTP**, sample peak toàn phim -2,41 dB. Không clip.
- silencedetect (-50 dB, 0,2 s): 3 lặng 34,49-34,89 · 44,35-44,84 · 54,43-54,81 s, khớp 34,37-34,89 · 44,29-44,84 · 54,36-54,82 (chênh do ngưỡng đuôi). Khớp mốc nhịp vo.json: 1=0-9,36 · 2=9,66-17,82 · 3=18,12-26,12 · 4=26,42-34,50 · 5=34,80-44,48 · 6=44,78-54,46 · 7=54,76-66,28 · 8=66,58-73,54 · outro 74,14-76,94 (vo.json total 76,94 s).
- Độ sáng giữa hai khung liền kề đổi tối đa 2,9/255, 0 lần > 3: không nhấp nháy.

**check_layout.mjs**: overlap 0, outside 0, tight 5, đúng 5 cặp cũ (đối chiếu BUILD-NOTES và qa.md lần 1/2): "giá trị băm / lớn nhất quay về" hở 11 và "lớn nhất quay về / nhỏ nhất" hở 12 (31,85-34,85 s); "1 điểm/nút: nút nặng nhất... / trung bình" 10 (56,1-66,35 s); "100 điểm/nút (...) / (nhẹ nhất 0,88)" 12 (63,05-66,35 s); "Mô phỏng, dữ liệu giả định / kiến thức lập trình" 12 (66,95-73,9 s). Cả 5 là khoảng cách dòng trong cùng khối chữ (đã xem trên khung nguyên khổ 31, 34, 65, 68, 70, 73,2 s: đọc rõ, không chạm). Mốc thời gian đã dịch theo nhịp mới, không có cặp mới. Chấp nhận (minor kiểu chữ).

**Tâm x=540 (đo điểm ảnh trên khung mp4)**: poster và khung 3/6/9 s: tiêu đề 539,5, hai thanh 539,5 (x 178-901), chú giải 539,0, nhãn 539,0-539,5, phụ đề 539,0-539,5. Nhịp 2-8 ở 12 · 17,5 · 23 · 25,5 · 31 · 34 · 50 · 54 · 57 · 60 · 65 · 68 · 70 s: mọi khối chữ/hình 539,0-540,0 (cụm A-E nhịp 3 x 264-815 tâm 539,5; ring nhịp 4 x 325-754 539,5; hộp code 185-894 539,5; vòng nhịp 7 thân 539,5; hộp build_ring 178-901). Outro 74,6-78 s: hai dòng "Follow kênh..." x 182-898 **tâm 540,0**; dòng TTS x 313-766 tâm 539,5. Quét 4 fps dải phụ đề: chỉ lệch ở khung chuyển cảnh (9,5 · 9,75 · 18,0 · 26,25 · 26,5 · 35,0 · 74,0 s, thanh lăn có chủ ý) và 38,25 s (wipe đổi cụm). Ngoại lệ cũ không đổi: chấm san hô "mọc" quanh vòng nhịp 5 (43-44,75 s) làm bbox gồm chấm lệch -4,5 px (vòng thân x 285-795 tâm 540); cung phóng to nhịp 5 (38-39 s) là cắt vòng trong khung cửa sổ x 180-900 tâm 540 (cung không đối xứng tự nhiên).

**Nhịp 7 chấm hiện (60,2-61,3 s, 24 fps)**: thân vòng x 345-734 tâm 539,5-540,0; hộp code build_ring quét hiện từ trái (wipe, bbox hộp tạm hẹp). Đáng chú ý: sau mốc dịch nhịp, vòng 100 điểm bắt đầu hiện cùng lúc VO nói "virtual node" (words.json: "virtual" 60,2 s, "node" 60,5 s; cụm phụ đề 25 bắt đầu 59,74 s): hình khớp lời. Lệch tạm chấm vệ tinh (m8) vẫn có, minor.

**Phụ đề**: 31 cụm; ghép lại = lời đọc script (kiểm tự động trên vo.json: khớp từng ký tự sau chuẩn hoá khoảng trắng); mọi cụm <= 2 dòng x 30 ký tự; cụm đầu mỗi nhịp bắt đầu đúng mốc nhịp (9,66 · 18,12 · 26,42 · 34,80 · 44,78 · 54,76 · 66,58 · 74,14 s); cụm 1 "Cụm cache 4 nút, thêm nút thứ 5." viết "cache" (chữ) khớp cách đọc mới. Không có cụm rỗng. Hai ghi nhận thời gian (không phải lỗi): cụm 4 (7,54-9,62), cụm 10, cụm 14 giữ thêm ~0,1-0,3 s qua hết VO (cụm 14 kết thúc 34,76 s trong khi VO hết ~34,37 s), 0,3 s khoảng lặng; không chồng cụm kế (cụm 15 bắt đầu 34,80 s).

**Nội dung hình**: so với script v2 và storyboard: 7955/10000, 2049/10000, 79,5%, 20,5%, 5980, 99,0%, 0,9%, 1,81 (0,30), 1,10 (0,88), 400 điểm, 19,1%-20,7%, "N/(N+1) = 80% khi N = 4 (N = số nút cũ)", trích Azure ("adding or removing a shard reassigns most keys"), code `lookup` và `build_ring` giống script (xuống dòng hiển thị): khớp. "1/(N+1)" (N = số nút cũ) ở nhịp 6 và 8, không còn "1/N". Nhãn "mô phỏng, dữ liệu giả định" có ở mọi khung nhịp 2-8 đã xem; nhịp 1 nhãn đầy đủ + VO nói "Đây là mô phỏng, dữ liệu giả định"; nhịp 8 nhãn dưới. "kỳ vọng chứ không đảm bảo" có ở VO + phụ đề; nhịp 6 hình ghi "là kỳ vọng". Không OPINION/EXPERIENCE (script không có). Không PII, không tên công ty ngoài Azure (nguồn S1), không tên tập/mã tập trên hình. Hook: frame 0,5 s có tiêu đề, hai số, hai thanh (đang chạy), nhãn, phụ đề; frame 1 s và poster đủ thanh. Tiêu đề, nhãn đọc được khi tắt tiếng.

**Chồng hình / chuyển cảnh**: xem nguyên khổ 9,6 · 18,1 · 26,3 s (thanh lăn chấm bán sắc ở x ~190, ~385, ~50 đúng lúc chuyển): chữ đang được thay, không chồng hình lạ. Chuyển 34,5/44,3/54,2/65,8/73,5 s đã quét 4 fps, không phát hiện khung chồng chữ. Các khung hiện dần (wipe chữ "khoá giữ ng", "chỉ sang nú", code box nửa hộp) là hiệu ứng gõ/quét có chủ ý, đầy đủ ở khung sau. Chấm key ở 34,9 s hơi chồng nhẹ lên vòng nhỏ của chấm (hiệu ứng chuyển, ~0,1 s, minor).

**Nhịp chính / thời gian**: chữ nhịp 7 "virtual node" thấy cùng lúc lời đọc ~59,7-60,5 s; 3 lặng khớp lúc chữ chuyển nhịp; nhịp 3 dài 8,00 s: hình mũi tên A-D + E giữ ổn từ 20 đến 26,12 s, phụ đề cụm 8-10 chia đều; không có khoảng "treo" hình. Cuối nhịp 8 (73,2-73,85 s) chữ chốt đầy đủ + gạch chân "chỉ sang nút mới", ~0,6 s tĩnh rồi outro 74,14 s.

**Minor mới**
- m11. Phụ đề nhịp 5, khung 43,5 s: "0 khoá chuyển giữa các nút cũ." số 0 của font Be Vietnam Pro in đậm trông gần chữ "O" (khác chữ số 0 của font mono trên hình "chuyển giữa nút cũ: 0"). Đọc được trong ngữ cảnh; cân nhắc font tabular/gạch chéo nếu sửa sau.
- Còn nguyên (không sửa, chấp nhận): m8 (chấm hiện dần), m9 (dấu ";" thừa dòng "N = số nút cũ (N = 4 -> 20%);" nhịp 6, thấy ở 50 và 54 s), m10 (dấu phẩy "(N = số nút cũ)," + nhãn sát nhau nhịp 8), code 32 px, viền hộp 178-179, tốc độ đọc phụ đề sát giới hạn (m5), màu coral/vàng (m7).

**Cần người nghe (không đo được, chưa ai nghe)**: nghe toàn bộ VO 0-76,94 s; **"cache" đọc tiếng Anh (nhịp 1 ~0,46-0,64 s và nhịp 3 ~23,7-23,98 s; Whisper 'heard' nhịp 1 ra "cache"; chưa có nghe tai)**; mọi mục pronunciation.tsv vẫn `ear?` (80%, 20%, N "nờ", 5980, 2049, 1/(N+1) "ên", 99,0%, 0,9%, 1,81, 1,10, "virtual node" (ASR nghe lệch "virtue or not"/"virtual note" ở nhịp 7/8), "Azure", "shard" (ASR "sắc"), "Còn phí hơn"); nhịp ngắt ở cụm ngắn; ba lặng 34,4/44,3/54,4 s; nhạc/foley không lấn lời; bản trên nền tảng thật (24 fps, bitrate nén). Cổng QA này chỉ dựa số đo cho âm thanh.

**Gate: qa = passed.** Lý do: kỹ thuật đạt (độ dài, LUFS, TP -2,4, TP 1 s đầu -2,8), tâm 540 đạt (outro 540,0), check_layout 0 chồng/0 ngoài vùng, phụ đề khớp VO, không major.

---

Lần 2 (2026-12-06) - verdict lúc đó: PASSED, 0 major, 3 minor; phần chi tiết bên dưới.

## QA lần 2 (delta) 2026-12-06
Phương pháp: giải mã mp4, quét 4 fps toàn phim (310 khung) đo ink bbox theo dải y (tự viết, độc lập số của mã vẽ), quét 24 fps dải phụ đề (1858 khung) và hai bên mép an toàn, quét 24 fps nhịp 7 60-61 s; xem nguyên khổ 14 khung + crop phóng 2x vùng nhãn nhịp 4/7; poster.

**Kết quả từng lỗi lần 1**
- M1 ĐÃ SỬA. Cụm A-E 19-25,25 s (mỗi 0,25 s): x 264-815, tâm 539,5 ở mọi mốc (chỉ 19,0 s = 540,5). Không còn trôi.
- M2 ĐÃ SỬA. Chú giải "nút cũ / nút E" (35-43,5 s): ink x 474-604, tâm 539; xem lại ở 34,5 / 37,5 / 38,5 / 42 s, hở với vòng và chữ khác lớn hơn 12 px. Khung zoom 38,5 s x 180-899, chú giải không bị che.
- M3 ĐÃ SỬA. Poster = t 3 s: tiêu đề "Consistent Hashing giúp phân phối dữ liệu ra sao?", hai thanh 7955/10000 79,5% và 2049/10000 20,5%, chú giải màu, nhãn "Mô phỏng, dữ liệu giả định: 10.000 khoá, 4 -> 5 nút, vòng 100 điểm/nút", "chạy thử Python 3.9.6", phụ đề trọn câu "Chia dư theo N thì khoảng 80% khoá phải đổi nút." Đủ làm thumbnail.
- m1 ĐẠT. Nhịp 4 (29-34 s): bbox cụm 185-894 tâm 539,5. Nhãn "h(key)" nằm trong lòng vòng, đọc rõ (~32 px), cách chấm vàng ~19 px, cách chữ "giá trị băm" ~30 px; nút A-D bán kính 30, D-A hở ~22 px, chữ trong vòng cách nút ~33 px. Không đè. (Ở 31 s chữ "về" cắt mép là wipe hiện chữ, sang 33,5 s đủ.)
- m2 ĐẠT. Nhịp 7 đầu (54,5-59,25 s): nhãn A-D trong lòng vòng, hở nút-mép trong vòng >= 14 px, nút-nút >= 17 px; ring (y 320-770) tâm 539,5-540,0.
- m3 ĐẠT. Outro 73,75-77,25 s: bbox 182-898, tâm 540,0 (hai bản in gộp).
- m4 ĐẠT. Quét 24 fps dải phụ đề 0-73,6 s: không còn khung rỗng nào (chỉ rỗng từ 73,62 s khi vào outro, đúng ý). Đã bỏ dấu "·" nhịp 8 (xem 70 s: hai dòng "Mô phỏng, dữ liệu giả định / kiến thức lập trình").
- m5, m6, m7 (không sửa): chấp nhận. m5 tốc độ đọc phụ đề sát giới hạn nhưng đọc được và khớp lời; m6 khung đầu thanh đã chạy sớm, hook rõ (frame 1 s đủ thanh + tiêu đề); m7 nghĩa màu ghi nhận, không gây hiểu sai.

**Chữ mới**: "minh hoạ, không phải số đo: h = 0..19" (khung 16 s, dưới hai dải ô, hở 27 px với ô, 50 px với hộp trích), "minh hoạ: 1 điểm/nút" (khung 31 s, hở ~25 px với vòng, ~40 px với hộp code): hiện đủ, đọc được, cỡ ~30-32 px, căn tâm 540.

**Kỹ thuật (đo lại)**: ffprobe 1080x1920, H.264 yuv420p, 24 fps (ngoại lệ Lemo, docs/04), AAC 48 kHz stereo, 77,417 s. ebur128 peak=true: -14,0 LUFS, LRA 2,3, **true peak -2,2 dBTP** (ebur128 đo bằng oversampling = true peak thật; <= -1,5: đạt). Độ sáng giữa hai khung liền kề đổi tối đa 2,9/255: không nhấp nháy.

**Nhịp 7, 100 chấm hiện dần (60,2-60,7 s)**: ring thân tâm 539,5 mọi khung; chỉ bbox tính cả chấm vệ tinh trôi từ 539,5 -> 537,5 (60,3 s) -> 540,5 (60,5 s) vì chấm hiện từ phải sang trái; lệch tạm <= 5,5 px trong ~0,4 s, là hiệu ứng "mọc dần" đối xứng ở trạng thái cuối. Đánh giá: chấp nhận được, minor (m8). Ngoại lệ có chủ ý nên ghi vào storyboard.

**Quét chuyển cảnh/an toàn**: ink ngoài x 180-900 chỉ xuất hiện ở các thanh lăn chuyển cảnh (9,54-9,83 · 18,0-18,29 · 25,58-25,88 · 34,25-34,54 · 44,21-44,46 · 54,17-54,46 · 65,75-66,04 · 73,33-73,58 s, mỗi lần ~0,3 s, có chủ ý); xem khung 25,6 · 34,5 · 54,2 · 65,75 s: không chồng hình, không hồi quy. Phụ đề: tâm 539-540 mọi khung có chữ (lệch chỉ ở khung wipe đổi cụm); 31 cụm khớp srt, cụm cuối 73,42-76,82 s khớp outro.

**Minor còn lại (không chặn)**
- m8. Lệch tạm bbox nhịp 7 lúc chấm hiện (trên).
- m9. Nhịp 6 (45-54 s): dòng "N = số nút cũ (N = 4 -> 20%);" kết thúc bằng dấu ";" thừa rồi xuống khối "20 bộ khoá giả định" (khung 47 s, 54,2 s). Nên bỏ ";" hoặc đổi thành "." nếu sửa lần sau.
- m10. Nhịp 8 (70 s): "(N = số nút cũ)," kết thúc dấu phẩy khi dòng tiếp theo chưa gõ, và nhãn "Mô phỏng, dữ liệu giả định" + "kiến thức lập trình" cùng khối dễ đọc liền một câu: chấp nhận.
- Ngoài ra viền hộp code/trích lấn x 178-179 (viền 2 px), code 32 px (mục mở series), ghi nhận như lần 1.

**Cần người nghe (không đo được)**: giữ nguyên danh sách lần 1: nghe toàn bộ VO (pronunciation.tsv vẫn `ear?`: 80%, 20%, 5980, 2049, 1/(N+1), 99,0%, 0,9%, 1,81, 1,10, "virtual node", "Azure", "shard", "hash"), nhịp ngắt ở cụm ngắn, ba lặng 33,7/43,6/53,7 s, nhạc/foley không lấn lời; kiểm tra bitrate nền tảng. Cổng QA này chỉ dựa số đo cho âm thanh; việc nghe do người phụ trách xác nhận trước khi đăng.

---

## QA lần 1 (lịch sử, FAILED)
**Verdict: FAILED** (0 blocker, 3 major, 7 minor). QA độc lập 2026-12-06 trên `exports/alg20-consistent-hashing-phan-phoi-du-lieu.vi.mp4`, `subtitles_vi.srt`, `poster.jpg`. Không sửa video; chỉ báo lỗi. Sửa 3 major rồi QA lại phần hình (delta). Nội dung, số liệu, nhãn, kỹ thuật, phụ đề đều đạt.

Phương pháp: trích frame 2 fps toàn phim (155 khung, 1080x1920) + 5 khung/điểm chuyển cảnh (8 điểm) + quét 24 fps các vùng nghi ngờ (nhịp 7 vòng/chữ, thẻ phụ đề); đo ink bbox từng dải chữ/hình trên frame mp4 (script quét tự viết, không dùng số đo của mã vẽ); xem nguyên khổ ~20 khung.

## Major
- **M1. Nhịp 3 (18,5 đến 25,5 s): cụm hình thoi A-B-C-D-E trôi ngang, tâm ink 528 (t=19) rồi 532,5 / 536,5 (t=20 / 21) / 543 (22,5) / 549 (24) / 553,5 (25), tức lệch -12 đến +13,5 px khỏi 540** (bbox x 257-808 đến 278-829). Storyboard chỉ ghi "trượt ngang ±16 px (parallax)" ở cột Máy, cột bố cục ghi "tâm 540": không phải ngoại lệ chủ ý được ghi cho luật căn giữa. Đúng kiểu lỗi M2 của alg17. Đề xuất: bỏ parallax ngang ở nhịp 3 (hoặc chỉ trượt dọc/zoom quanh x=540), hoặc ghi ngoại lệ vào storyboard nếu chủ nhiệm duyệt.
- **M2. Nhịp 5 (34,1 đến 44 s): cụm nhãn chú giải "nút cũ / nút E" trong vòng lệch trái.** Ink x 442-575, tâm 508,5 (lệch -31 px) trong khi vòng tâm 540 (vòng x 285-795; trên khung zoom 38,5 s chú giải vẫn nằm đúng chỗ đó). Chú giải ngắn bên trái, nửa phải lòng vòng trống, thấy rõ. Đề xuất: căn chú giải theo trục 540 (xếp dọc hai mục cùng bề rộng hoặc đặt một hàng ngang đối xứng).
- **M3. Poster (t=41 s) không đủ thông tin.** Chỉ có nhãn "mô phỏng, dữ liệu giả định", vòng 720 ô, "ring: 2049 khoá chuyển (mỗi nút 100 điểm)", phụ đề "Mô phỏng: 2049 khoá chuyển,". Không có tiêu đề/chủ đề (Consistent Hashing), không có so sánh với chia dư (7955), chú giải "nút cũ/nút E" không nói E là gì; phụ đề đốt vào ảnh dở dang (dấu phẩy cuối). Làm thumbnail sẽ không hiểu video nói gì. Đề xuất: chọn khung hook (t ~ 2-5 s: tiêu đề + hai thanh) hoặc ghép tiêu đề lên khung 41 s.

## Minor
- m1. **Cụm nhãn "h(key)" nhịp 4 (28,6 đến 34 s)**: nhãn đứng bên trái chấm vàng làm bbox cụm (vòng + nhãn) x 220-754, tâm 487; vòng thân tâm ≈ 538 (ước theo mắt, cạnh phải 754), nhưng nút D/A nhô ra trái. Cân nhắc đặt nhãn "h(key)" phía trên/sát chấm trong vòng để cụm đối xứng, hoặc ghi ngoại lệ.
- m2. **Nhịp 7 đầu (54,5 đến 60,5 s)**: vòng 4 cung kèm nhãn nút A-D, tâm ink 517 (x 298-736): nhãn D và A nhô trái, vòng thân ≈ 538 (ước). Sau 61 s (vòng 720 ô) tâm 539,5, đạt. Storyboard ghi tâm (540, 545); nên căn nhãn nút đối xứng hoặc ghi ngoại lệ.
- m3. **Outro (73,5 đến 77,4 s)**: bbox hai dòng "Follow kênh..." tâm 542,0 (do bản san hô lệch +3 px của hiệu ứng double-hit, có chủ ý); dòng TTS tâm 539,5. Vượt ±1 px nhưng là lệch bản in; ghi vào storyboard nếu muốn giữ.
- m4. **Khung thẻ phụ đề rỗng 1 frame (0,04 s) tại 23 ranh giới cụm** (vd. 2,83 · 5,92 · 12,42 · 14,75 · 21,75 · 24,04 · 28,58 · 30,21 · 31,63 · 34,04 · 36,58 · 39,75 · 42,13 · 44,04 · 47,5 · 49,17 · 52,46 · 56,33 · 59,0 · 61,17 · 63,96 · 68,54 · 71,67 s) và kiểu wipe nửa chữ khi đổi cụm. Khó thấy, chấp nhận được; có thể nối cụm không khe.
- m5. **Đọc phụ đề**: cụm 13 "Khoá băm ra một vị trí," 1,38 s (23 ký tự, ~17 ký tự/s) và cụm 22 "vòng chỉ 0,9%." 1,54 s (14 ký tự): đọc được. Cụm sát nhất là cụm 20 "Đó là kỳ vọng chứ không / đảm bảo." 1,64 s, 32 ký tự (~19,5 ký tự/s) và cụm 12 1,58 s, 28 ký tự (~17,7): sát giới hạn nhưng chữ cùng lời đọc đang nói, chấp nhận.
- m6. **Khung đầu (t=0 đến ~0,5 s)**: hai thanh còn rỗng (chỉ khung) và hai ô chú giải coral/vàng lệch bản in khỏi ô viền (vàng đè chữ "k" của "khoá giữ nguyên"); số, tiêu đề, nhãn đã đủ ngay frame 0 nên hook vẫn đạt, thanh đầy từ ~0,5 s. Kiểm tra frame poster mặc định nếu lấy khung 0.
- m7. **Màu**: coral = "đổi/nút mới E" dùng nhất quán nhưng cũng là mũi tên chuyển giữa nút cũ (nhịp 3) và gạch chân nhấn nhịp 8; vàng = "khoá giữ nguyên" (hook, nhịp 2, 6) nhưng chấm key-0 nhịp 4 cũng vàng (nghĩa "một khoá", không phải "giữ nguyên"); xanh = chữ, nút cũ, khung (có ghi trong storyboard). Nhãn "mô phỏng" in xanh là chữ, không xung đột. Không gây hiểu sai lớn; ghi nhận. Dòng 2 nhãn nhịp 8 bắt đầu bằng dấu "·" ("· kiến thức lập trình") do ngắt dòng.

## Kết quả theo mục
1. **Kỹ thuật (đo thật):** 1080x1920, H.264, yuv420p, AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, docs/04), **77,42 s** (<= 100 s), 1,65 Mbps. ebur128: **-14,0 LUFS**, LRA 2,3 LU, **true peak -2,2 dBTP** (<= -1,5: đạt). silencedetect: 3 lặng (33,74-34,14 · 43,62-44,09 · 53,69-54,07) khớp BUILD-NOTES.
2. **Nội dung:** chữ/số/code trên hình khớp script v2 + storyboard "Chữ trên màn hình" + `research/code/output.txt`: 7955/10000, 2049/10000, 79,5%, 20,5%, 5980, 99,0%, 0,9%, 1,81 (0,30), 1,10 (0,88), 400 điểm, 19,1%-20,7%, "N/(N+1) = 80% khi N = 4 (N = số nút cũ)", trích Azure đúng. Code `lookup`, `build_ring` đúng nội dung (xuống dòng hiển thị). "1/(N+1)" (N = số nút cũ), **không còn "1/N"**. "vòng 100 điểm/nút" có ở nhãn nhịp 1 và 5, 7. Nhãn "mô phỏng, dữ liệu giả định": quét 155 khung từ 0 đến 73,4 s, **không khung nào thiếu** (nhịp 1: nhãn dài; nhịp 2-7: đầu khung; nhịp 8: nhãn dưới); chỉ outro 73,4 s trở đi không có (hợp lý). "kỳ vọng chứ không đảm bảo" có ở VO + phụ đề. Không PII, không tên công ty, không OPINION/EXPERIENCE (script không có). Hai thanh hook: coral 79,5% / 19,6% (đo pixel, chênh viền) đúng tỉ lệ.
3. **Quy tắc người dùng:** frame 0 có tiêu đề, hai kết quả, hai thanh (khung), nhãn giả định, phụ đề (m6 về thanh rỗng ~0,5 s); không chip mã tập; số bằng chữ số trên hình và phụ đề; outro "Follow kênh và ấn thích / để không bỏ lỡ video mới!" + "Giọng đọc tạo bằng TTS (AI)" (73,4 đến 77,4 s). Poster: xem M3.
4. **Bố cục (đo ink bbox trên frame mp4):** tiêu đề 539,5; hai thanh hook + số 539,0-539,5 (x 178-901); chú giải hook 539,0; nhãn/chữ hook 539,0-540,0; phụ đề 539,0-539,5 (y 1318-1412, dưới 1440, đủ); khối tiêu đề nhịp 2, 3, 6, 7, 8 và chữ 539-540; thẻ code lookup / build_ring 539,5-540 (x 178-901); khối chữ chốt 539,5; 1/(N+1) và hai thanh nhịp 6 539,5; vòng 720 ô nhịp 5 540 (ring x 285-795); vòng nhịp 7 sau 61 s 539,5. Ngoại lệ: M1, M2, m1, m2, m3. Vùng an toàn: không chữ ngoài x 180-900 (bbox 178-179 là viền khung 2 px). Chữ nhỏ nhất ~30 px. **Hở**: ring-chữ nhịp 7 min 14 px (771 so với 785, t=60,1-60,5 s, 24 fps), không vòng/chấm/hạt nào che chữ; quét 155 khung không thấy chồng hình; dải hở 9-11 px đo được đều là **cùng một khối chữ** (khoảng cách dòng phụ đề 10-11 px, "1 điểm/nút..." 9 px), không phải đối tượng khác nhau (minor, kiểu chữ). Vòng E nhịp 5 (100 chấm san hô ngoài vòng) chạm/sát mép ngoài vòng theo thiết kế, không đè chữ. Chuyển cảnh (9,7 · 18,15 · 25,75 · 34,4 · 44,35 · 54,3 · 65,9 · 73,45 s, 5 khung mỗi điểm): trục lăn sạch, không chồng ngoài ý đồ. Zoom nhịp 5 (37,5-43,5 s): khung cửa sổ x 180-900, chú giải không bị che. Không nhấp nháy mạnh (chỉ bar lăn ~0,5 s/chuyển cảnh).
5. **Phụ đề:** 31 cụm (có cả outro), <= 2 dòng x 30 ký tự (đạt, dòng dài nhất 30), khớp lời đọc/chính tả (virtual node, Azure, shard giữ nguyên), số bằng chữ số. m4, m5 ở trên.
6. **Nghĩa hình:** nhịp 2: 20 ô, 4 vàng + 16 coral (= 80% đổi, khớp N/(N+1)); nhịp 3: mũi tên dày A-D, hai mũi tên mảnh vào E, độ dày không mang số (storyboard ghi rõ), chưa có nhãn số trên mũi tên: không bị đọc là số liệu; mũi tên dày tạo vòng A-B-C-D-A (hơi gợi chuỗi vòng thay vì "các cặp"): chấp nhận; nhịp 4: chấm key-0 đi theo chiều kim đồng hồ qua đỉnh vòng tới B (đúng); nhịp 5: 147/720 ô coral = 20,4% khớp 2049/10000; nhịp 7: các cung bán sắc đậm nhạt tượng trưng cho tải (nhẹ nhất/nặng nhất) không có số trên cung; lúc nhãn "1,81 ×" chưa gõ xong ở ~55 s hiện "nhẹ nhất 0" tạm thời (wipe, trước khi ra "0,30"), không đáng kể.
7. **Mực:** xem m7.
8. **Code 32 px** (< 34 px docs/04): ghi nhận, mục mở của series (đã nằm trong BUILD-NOTES, production-lemo). Không tính lỗi tập.
9. **License:** `assets/LICENSES.md` có Be Vietnam Pro, JetBrains Mono (OFL 1.1), sample CC0 (Lemo: Karoryfer/VCSL/FreePats), foley tự tạo, VieNeu-TTS (theo voice.md), riso.js (theo LICENSE thư viện). Đạt (còn dòng mẫu rỗng đầu bảng, vô hại). Mô tả có ghi chú TTS: `publish.md` chưa có, kiểm ở bước publisher-prep (series tech-shorts không có dòng "làng hư cấu").
10. **Poster:** M3.

## Cần người nghe (không đo được bằng số)
- Nghe toàn bộ VO: `pronunciation.tsv` vẫn `ear?` (80%, 20%, "N", 5980, 2049, 1/(N+1), 99,0%, 0,9%, 1,81, 1,10, "virtual node", "Azure", "shard", "hash"); nhịp ngắt câu ở các cụm ngắn (cụm 13, 20); ba lặng (33,74 · 43,62 · 53,69 s) có tự nhiên không; nhạc/foley không lấn lời (mix.py ghi lời hơn nhạc 10 dB, chưa tự tách lớp).
- Xem trên máy thật ở 100% khung chuyển cảnh và lớp bán sắc ở bitrate nền tảng (24 fps chưa thử trên nền tảng).

## Việc cần làm trước khi pass
1. Sửa M1 (parallax nhịp 3), M2 (chú giải nhịp 5), M3 (poster).
2. Nên sửa/ghi ngoại lệ m1, m2, m3 trong storyboard.
3. Chạy lại ffprobe + ebur128 sau khi dựng lại (true peak <= -1,5) và đo lại tâm các khung đã đổi.

