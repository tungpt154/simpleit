# QA — IT-19 Garbage Collection hoạt động thế nào? (bản render cuối, vi)

Ngày: 2026-12-08. Reviewer độc lập. Kết quả: **FAILED** (3 major, 5 minor). Không sửa video/script.
Phương pháp: ffprobe/ffmpeg; trích frame 1 s (0–3 s: 0,25 s) và các frame chuyển cảnh; xem ở 1080x1920; đo bounding box mực bằng numpy trên mp4 (mực = pixel tối hoặc bão hòa; vùng y 200–1280; phụ đề y 1300–1440, chữ tối). Bút/tẩy nằm trong bbox ở nhiều frame nên chỉ lấy frame không bút hoặc loại bằng mắt.
**Âm thanh: reviewer KHÔNG nghe được, không khẳng định đã nghe.**

## Major
1. **M1 (0–5 s) Hook không hiện đủ thông tin từ frame đầu (quy tắc 1 của người dùng).** t=0 là bảng trống (chỉ có 3 cây bút). Tiêu đề "Ví dụ minh hoạ, Python 3.9.6 / đã gc.disable()" viết dần 0,5–3 s; 2 dòng code hiện đủ khoảng 2,8 s; kết quả "còn sống: True True" (bằng chứng của hook) chỉ viết xong khoảng 4,7–5 s (frame 4 s chưa có, frame 5,9 s đủ). Producer ghi hook xong ở 2,3 s là không đúng trên mp4. Khi tắt tiếng, 3 s đầu chỉ thấy code + hai khối, chưa thấy "True True"; câu hỏi chỉ rõ nhờ phụ đề. Xếp major vì vi phạm chữ của quy tắc 1, dù không có cận cảnh cắt thông tin. Đề xuất: hiện sẵn (không viết dần) khối hook ở frame 0, hoặc chủ kênh ghi nhận miễn trừ bằng văn bản (AI-01 làm kiểu này; nếu chủ kênh chấp nhận thì hạ xuống minor). Poster.jpg là trạng thái cuối hook (đủ thông tin, tốt).
2. **M2 (72–77,1 s, nhịp 9 + outro) Cụm hình chính lệch trái, vi phạm luật 10.** Cụm `keep` + mũi tên + khối chiếm x≈238–420, tâm ≈329 (lệch ≈ −211 px so với 540); nửa phải trống. Tiêu đề (tâm ≈539), dòng "còn giữ tham chiếu" (≈540), nhãn TTS (≈540) thì đúng. Treatment mô tả hai khối (nối và cô lập bị tẩy) nhưng bản render chỉ còn một cụm, không có ghi chú "lệch có chủ ý" trong storyboard. Hình này hiện liên tục ~5 s gồm cả cảnh outro. Đề xuất: đặt cụm tại tâm x=540 (hoặc dựng lại đối xứng hai khối).
3. **M3 (64–67,7 s, nhịp 8) Công tắc không có nhãn "tắt tự động".** Gate yêu cầu công tắc là "tắt tự động". Trên mp4 công tắc chỉ có nhãn "gc" + `gc.disable()`; không có chữ "tự động" (fact-check delta mục Minor 2 cũng đã nêu). Kết hợp tiêu đề "TẮT ĐƯỢC BỘ THU CHU TRÌNH", người xem dễ hiểu là gỡ hẳn bộ thu, trong khi `gc.disable()` chỉ tắt thu gom tự động (chính nhịp 6 gọi `gc.collect()` thủ công). Rủi ro chính xác kỹ thuật (ưu tiên số 1). Đề xuất: thêm "tự động" dưới công tắc hoặc đổi nhãn thành "gc tự động".

## Minor
- m1 (34–38 s, nhịp 4) Sau khi tẩy khối đếm, còn sót mảnh viền khối (gạch trái ~x 398 và dấu ngoặc phải ~x 680, y 715–915) hiện suốt cuối nhịp 4 (~4 s), trông như ký hiệu lạ. Tương tự vài mảnh nhỏ ở ~(440,553) khi tẩy khối z nhịp 7 (63 s).
- m2 (62,5 s, nhịp 7) Khối `z` và mũi tên từ `keep` đã bị tẩy trong khi "còn sống: True" còn đang viết và VO còn đang nói "gc.collect() cũng không thu"; hình hơi chạy trước lời, làm mờ ý "khối vẫn sáng sau khi quét".
- m3 (34–37 s, nhịp 4) Vệt mờ/ghost của tẩy và bút (có pixel hóa màu cam ở 34 s) đè lên chữ "về 0 → giải phóng" khoảng 1 s; hộp "CPython" cách hộp phụ đề chỉ ≈12 px (y≈1285 so với 1297). Chấp nhận như chuyển động, ghi nhận. Vệt mờ nhịp 7 (56,2 s, whip 6→7) và zoom 0,27 ở 67,9–68,05 s (toàn bảng, phụ đề phủ lên chữ nhỏ) là chuyển cảnh, ngắn, chấp nhận; whip 56,2 s làm "False False" cuối nhịp 6 gần như không đọc được (viết xong sát lúc chuyển).
- m4 Hook: code trái-căn (x 210–753, tâm khối ≈481) không có khung; tâm toàn cụm hook 540,5 nhờ khung tiêu đề nên không tính lỗi, nhưng khối code lệch trái ~60 px. "Python 3.9.6" ở nhịp 6 nằm dòng dưới `gc.collect()`, cách "→ 4" ~110 px chéo; đọc được là nhãn của dòng đó, chấp nhận ("cạnh" theo nghĩa rộng).
- m5 Thư mục `captions/` trống; SRT ở `exports/subtitles_vi.srt`. Chưa có `publish.md` nên chưa kiểm được dòng ghi chú TTS trong mô tả (việc của bước publish-ready; nhãn "Giọng đọc tạo bằng TTS (AI)" có trên hình ở 74–77 s). Script bảng nhịp 1 (3 dòng) và nhịp 5 (A ⇄ B) lệch hình (2 dòng, 2 mũi tên), đã ghi trong fact-check, không sai nội dung.

## Căn giữa x=540 (đo trên mp4)
| Thành phần | Thời điểm | Tâm đo | Kết luận |
|---|---|---|---|
| Hộp phụ đề (cạnh 272/808, 328/752, 302/778) | 5, 13, 71 s | 540,0 / 540,0 / 540,0 | đạt |
| Chữ phụ đề (bbox mực) | 77 mẫu 1 s | 537,5–541,5 | lệch ≤2,5 do glyph bất đối xứng; hộp đúng 540 |
| Hook: bbox toàn cụm (không bút) | 5 s | 540,5 | đạt (khối code lệch trái, m4) |
| Hook hai khối + mũi tên | 3 s | 538,5 | đạt (≤1,5 px, mực bbox 222–855) |
| Nhịp 2 tiêu đề / khối / khung đứt | 13,7 s | 540–541 / 540,5 | đạt |
| Nhịp 3 đồ thị / nhãn mark-and-sweep | 26 s | ≈537 / 540 | đạt (đồ thị ≤3 px, do nét tay) |
| Nhịp 4 tiêu đề, hai vòng tròn | 37 s | 539,0 / 540 | đạt |
| Nhịp 5 A–B, khung đứt | 46,6 s | 538,5 / 540 | A-B lệch 1,5 px (nét tay), chấp nhận có ghi |
| Nhịp 6 khung code | 55 s | 540,5 | đạt |
| Nhịp 7 `keep`, code | 62 s | 540 | đạt |
| Nhịp 8 công tắc, tiêu đề | 66,5 s | 540 / ≈540 | đạt |
| Nhịp 9 tiêu đề, dòng chữ, nhãn TTS | 76 s | ≈539–540 | đạt |
| **Nhịp 9 cụm `keep`+khối** | 72–77 s | **≈329** | **LỆCH (M2)** |
Ghi chú: ngưỡng ≤1 px không đạt chặt cho một số cụm nét tay (đồ thị nhịp 3, A–B nhịp 5: 1,5–3 px); đây là sai số run nét tay có chủ đích của engine, xếp chấp nhận, không tính lỗi riêng. Các số đo trước đây của producer (C/H/I ≤2,5 px) chỉ đúng với chữ và khung, bỏ sót cụm hình ở nhịp 9.

## Kỹ thuật
- H.264 High yuv420p 1080x1920, **24 fps** (chuẩn Lemo, docs/04 chưa xác nhận từng nền tảng), AAC-LC 48 kHz stereo; thời lượng video 77,125 s, audio 77,10 s (đúng mục tiêu 30–90 s).
- Loudness (ebur128): integrated −14,1 LUFS (đạt −14), LRA 2,0 LU, true peak −2,5 dBTP (≤ −1,5 đạt), sample peak max −2,5 dB: không clip. Nhạc có lấn lời hay không: không nghe được, cần người nghe.
- Video bitrate ≈1,3 Mbps (nền trắng, ổn). Không thấy nhấp nháy mạnh; whip/blur ngắn (<0,3 s).

## Nội dung
- Chữ trên hình khớp script/storyboard: "gốc: cách hiểu chung" (nhịp 3, có), "Python 3.9.6" kèm "→ 4" (nhịp 6, có), số 4 hiện trên hình nhưng VO không đọc (tts_text của nhịp 6 không có "bốn"), không có `__dict__` (đạt), nhãn "Ví dụ minh hoạ" + "đã gc.disable()" ở hook, "đã tắt GC tự động để minh hoạ" ở nhịp 6 (cờ giả định hiện suốt phần ví dụ), nhãn TTS ở 74–77 s. Công tắc nhịp 8: **không đạt** (M3).
- Phụ đề (30 cue) khớp VO/vo.json: mốc bắt đầu 0, 6,54, 14,44, 26,98, 38,24, 47,02, 56,04, 63,30, 67,68, 72,84 trùng vo.json; số viết bằng chữ số (0, 1960); thuật ngữ đúng chính tả (garbage collection, mark-and-sweep, McCarthy, CPython, gc.collect()). Cue 11 dài 4,3 s, cue ngắn nhất ~1,5 s: đủ đọc. Phụ đề chạy tới cuối outro.
- Không thấy PII/credentials/tab trình duyệt. Không chip mã tập. Không có nhãn OPINION/EXPERIENCE cần giữ (tập không có).
- "Giọng đọc tạo bằng TTS (AI)" có. Dòng "làng hư cấu" không áp dụng (không phải series Đình Sinh).

## Khả năng xem
- Chữ nhỏ hơn: nhãn "gốc: cách hiểu chung", "mark-and-sweep (McCarthy, 1960)" ~30–34 px, tiêu đề lớn; đọc được. Safe zone: phụ đề 1297–1440 (≤1440 theo style); hộp phụ đề gần đáy nhưng trên y=1470. Chip/nhãn đáy y 1430–1465: không có.
- Chồng hình: bút che chữ khi đang viết (chủ ý). Không thấy chữ đè chữ ngoài ý đồ ở trạng thái nghỉ, trừ mục m1/m3.

## Danh sách cần người NGHE (reviewer không nghe)
McCarthy (en_check FAIL mọi biến thể), mark and sweep (FAIL), "C Python", "G C dot disable", "G C dot collect", "list" (dễ nghe thành Lisp), "delete" cho `del`, "garbage, collection" (dấu phẩy chen vào cụm), "G C", stack, năm "một nghìn chín trăm sáu mươi", "không" (bộ đếm về không), nhịp ngắt câu và khoảng lặng 53,25–53,90 / 72,25–72,83, nhạc có lấn lời không.

## Verdict
**FAILED**: 3 major (M1 hook, M2 nhịp 9 lệch tâm, M3 công tắc thiếu "tự động"). Sau khi sửa phải chạy lại QA delta trên mp4 mới. Không chuyển publish-ready.


## Sửa sau QA lần 1 (producer, 2026-12-08)
Không đổi lời đọc, không đổi mốc nhịp (beat). Dựng lại toàn bộ bằng `video/build.sh` (loudnorm chạy đúng một lần, `LOUDNORM_TP=-2.5`, nay nằm trong build.sh). Gate `qa` giữ **failed** cho tới khi QA độc lập chạy lại. Số đo dưới đây lấy từ mp4 xuất ra (ffmpeg trích frame, bbox mực: pixel tối hoặc bão hòa, vùng y 200–1285, loại bút/tẩy bằng cách chọn frame hoặc vùng).

| Lỗi | Sửa | Đo trên mp4 |
|---|---|---|
| M1 hook | Toàn bộ nét hook (khung nhãn, 2 dòng code, hai khối, hai mũi tên, "còn sống: True True") được đặt hoàn tất trước frame 0 (cờ `pre` trong film.js); hai nhãn `x`, `y` có sẵn từ frame 0 và vẫn bị gỡ ở "delete" (2,7 s). Giữ "Ví dụ minh hoạ, Python 3.9.6 / đã gc.disable()". Không còn hiệu ứng viết dần ở hook. | Frame 0, 0,5 … 5 s (11 frame, xem ở 1080x1920): đủ nhãn + code + kết quả ở mọi frame; bbox mực x 191–890 (0 s) … 185–895 (5 s), tâm 540,0–540,5; y 278–1034. |
| M2 nhịp 9 + outro | Khối còn nối đặt giữa: `keep` (x 455–625), mũi tên, khối (455–625) đều trục 540; hai khối cô lập đặt đối xứng hai bên (tâm x 290 và 790), tẩy bằng hai lượt tẩy đối xứng. Sau khi tẩy chỉ còn một cột ở x=540. Kiểm các nhịp khác: nhịp 3, 4, 5, 7, 8 đã đối xứng (nhịp 7 là cột giữa; nhịp 3 sau tẩy còn 3 nút đối xứng). | Cụm `keep`+khối (y 600–920): x 447–632, tâm **539,5** ở 73, 74, 76, 77 s (trước: 329). Toàn nội dung (gồm tiêu đề, nhãn TTS) tâm 538,5 (độ lệch glyph, như QA lần 1). |
| M3 công tắc | Nhãn trên công tắc đổi từ "gc" thành **"gc tự động"** (em 72). Tiêu đề, `gc.disable()`, "chỉ khi chắc / không có chu trình" giữ nguyên. | Frame 66,5 s: thấy "gc tự động" trên công tắc, tâm bbox 537,5 (cả khung có bút); chữ nằm trong x 176–904. **Chữ mới, cần delta fact-check.** |
| m1 mảnh viền sau tẩy | Đường tẩy nhịp 4 và nhịp 7 mở rộng sang hai bên (x 320–760 và 340–740) vì đường cong làm hụt hai đầu. | 36 s và 37,5 s (nhịp 4): không còn gạch/ngoặc sót, bbox 207–872 (tâm 539,5). 63,3 s (nhịp 7): sạch, chỉ còn chấm nhỏ ở chân `keep`. |
| m2 khối `z` | Tẩy khối z và mũi tên dời từ 62,1 s sang 62,8–63,3 s (sau "không thu." kết thúc ở 62,78 s). Camera rời G chậm 0,25 s (63,35 s) và H bắt đầu viết trễ 0,15 s. | 62,5 s: `z` + mũi tên còn nguyên (VO đang nói "không thu"); 63,3 s: đã tẩy. |
| m3 "False False" | Chuỗi nhịp 6 sau `gc.collect()` viết song song nhiều bút; "False False" xong ~55,33 s (trước 55,94 s). Whip F→G dời từ 55,95 s sang 56,55 s (đến G lúc 57,25 s). | 55,9 và 56,4 s: "sau collect: False False" đọc rõ, không bút, không mờ; thời gian đọc trước whip ≈ 1,2 s. Hệ quả: hình nhịp 6 còn trên bảng ~0,5 s sau khi VO đã nói "Nhưng GC…". |
| m5 | Đã copy SRT sang `captions/subtitles_vi.srt` (giữ cả bản ở `exports/`). Script bảng nhịp 1 (2 dòng code) và nhịp 5 (hai mũi tên) đã đồng bộ với hình. | — |

Kỹ thuật sau dựng lại: H.264 1080x1920 24 fps, AAC 77,10 s / video 77,125 s; ebur128 integrated −14,0 LUFS, LRA 1,9 LU, true peak −1,9 dBTP (≤ −1,5). Poster.jpg sinh lại ở 5,9 s.
Còn lại / rủi ro: (1) "gc tự động" chờ delta fact-check; (2) reviewer vẫn phải nghe âm thanh; (3) m4 (code hook căn trái, tâm khối ≈ 481 trong cụm tâm 540) giữ nguyên; (4) hình nhịp 6 lưu lâu hơn lời ~0,5 s; (5) hai khối cô lập ở nhịp 9 (thay vì một) là thay đổi hình, không thêm khẳng định.


---

# QA lần 2 (kiểm lại sau sửa), 2026-12-08

Kết quả: **PASSED** (0 major, 3 minor mới/ghi nhận). Reviewer độc lập, không sửa video/script. Phương pháp: ffprobe, ffmpeg trích frame trực tiếp từ `exports/it19-garbage-collection-hoat-dong-the-nao.vi.mp4` (không dùng số đo của producer), xem ở 1080x1920, đo bbox mực bằng numpy (pixel tối hoặc bão hòa, y 200–1285).
**Âm thanh: reviewer KHÔNG nghe được, không khẳng định đã nghe.**

## Kiểm lại ba major
| Mã | Kết quả | Bằng chứng (đo trên mp4) |
|---|---|---|
| M1 hook | ĐÃ SỬA | Frame 0, 0,5, 1 ... 5 s (11 frame): đủ khung "Ví dụ minh hoạ, Python 3.9.6 / đã gc.disable()", 2 dòng code, "còn sống: True True", hai khối + hai mũi tên + nhãn x, y (có ở frame 0; nhãn gỡ ở "delete" ~2,7 s). Không còn viết dần. Bbox mực x 191–889 (0 s) ... 186–895 (5 s), tâm 540,0–540,5, y 279–1034. Poster.jpg 1080x1920 đủ thông tin. Tắt tiếng: hiểu được (code + kết quả True True + hai khối trỏ nhau từ frame 0; câu hỏi "vì sao" nằm ở phụ đề/lời). |
| M2 nhịp 9 + outro | ĐÃ SỬA | Cụm `keep` + mũi tên + khối: nhìn frame 73 và 76 s thấy ba thành phần cùng trục 540 (keep ~452–628, khối ~448–632). Toàn nội dung (tiêu đề, cụm, dòng chữ, nhãn TTS) bbox 73 s 538,5; 74 s 539,5; 76 s 539,5; 77 s 538,5 (chênh ≤1,5 px do glyph tiêu đề/dòng chữ bất đối xứng, cùng loại sai số lần 1; cụm hình và hộp chữ nhìn thấy đối xứng). Không còn nửa phải trống. |
| M3 công tắc | ĐÃ SỬA | Frame 66,5 s: nhãn "gc tự động" trên công tắc, `gc.disable()`, "chỉ khi chắc", phụ đề "nếu bạn chắc chương trình không tạo chu trình." Bbox 537,5 (có bút). fact-check lần 2 đã xác nhận nhãn mới (dòng 111). |

## Hồi quy toàn phim
- Căn giữa: nhịp 3–7 đã đo lại ở các frame: 36 s và 37,5 s (nhịp 4) tâm 539,5 (bbox 208–871); nhịp 6 (55,9 s) khung code x 190–888 nhìn đối xứng; nhịp 7 `keep` cột giữa; không phát hiện thành phần nào lệch ngoài ghi chú lần 1 (nét tay ≤3 px, glyph ≤2,5 px). Phụ đề: hộp tâm 540 (đo bằng mắt trên các frame 36, 55,9, 66,5, 71,8).
- Cờ minh hoạ còn: hook ("Ví dụ minh hoạ", "Python 3.9.6", "đã gc.disable()"), nhịp 6 ("Ví dụ minh hoạ", `gc.disable()`, "Python 3.9.6" dưới `gc.collect() → 4`, "đã tắt GC tự động để minh hoạ"). "gốc: cách hiểu chung" nhịp 3: theo QA lần 1 còn nguyên, không đổi code nhịp 3 nên không dựng lại frame; nhắc người nghiệm thu kiểm lại nhanh ở ~21–26 s.
- m1 mảnh viền sau tẩy: frame 36, 37,5 s sạch (chỉ còn hai vòng tròn nút và chữ, không gạch/ngoặc sót); 34,5–35 s còn cục tẩy đang quét (chuyển động); 38 s whip. 63,3 s (nhịp 7): sạch (chỉ còn chấm nhỏ ở chân `keep`, không đáng kể). ĐẠT.
- m3 "False False": 55,9 s đọc rõ, không bút, không mờ; 56,4 s hình tĩnh trọn vẹn; whip bắt đầu ~56,55 s, 56,7 s đã mờ chuyển cảnh. Thời gian đọc ≈1,2 s. ĐẠT. Chữ gõ dở: whip 34–38 s và 56,5–57 s không có chữ nửa chừng ngoài safe zone.
- m2 `z` đã tẩy sau 62,8 s: 62,5 s còn nguyên (VO còn nói), 63,3 s đã tẩy. ĐẠT.
- Kỹ thuật: H.264 1080x1920 24 fps, AAC 48 kHz; video 77,125 s, audio 77,10 s (đúng khoảng 30–90 s). ebur128: integrated −14,0 LUFS, LRA 1,9 LU, true peak −1,9 dBTP (≤ −1,5 đạt, không clip). `build.sh` gọi loudnorm một lần (dòng 22), LRA 1,9 LU không cho thấy xử lý chồng. Nhạc lấn lời: không nghe được, cần người nghe.
- Phụ đề: 30 cue, `captions/subtitles_vi.srt` giống hệt `exports/subtitles_vi.srt`; mốc bắt đầu cue (0; 3,42; 6,54; ...; 72,84) không đổi so với lần 1, đã khớp vo.json (không đổi lời đọc/beat theo producer). Cue cuối bắt đầu 72,84 s.
- PII/credentials: không thấy ở các frame kiểm. Không chip mã tập. Không lỗi nhấp nháy mới (whip ngắn).

## Hình nhịp 9 (hai khối cô lập)
Ở 70,4–71 s hai khối cô lập (tâm x≈290 và 790, không mũi tên) vừa được vẽ thì hai cục tẩy đối xứng quét ngay, đến 72,3 s chỉ còn cột giữa. Không có số đếm hay nhãn `gc.collect()`, nên không gây hiểu nhầm nguyên nhân; nghĩa "cô lập bị thu, còn nối thì ở lại" khớp lời "GC thu thứ không còn truy cập được. Còn giữ tham chiếu thì còn sống". Hạn chế: hai khối hiện rất ngắn (<1 s, một phần đã bị tẩy che), đối lập "nối / cô lập" khó thấy khi xem thường (minor m6).

## Lỗi/ghi nhận mới
- **m6 (70,4–71,2 s)** Hai khối cô lập chỉ thấy thoáng; tương phản "nối vs cô lập" yếu, không sai nội dung. Chấp nhận.
- **m7 (0 s)** Frame 0 chưa có hộp phụ đề (cue 1 bắt đầu 0,000 nhưng hộp fade-in); không ảnh hưởng hook vì chữ trên hình đã đủ. Ghi nhận.
- **m8 (hook)** Code hook vẫn căn trái (m4 lần 1), tâm cụm 540,0–540,5 nhờ khung tiêu đề: không phải lỗi luật 10. Nhịp 6 "hình lưu ~0,5 s sau lời" (producer đã nêu): chấp nhận. Script bảng nhịp 9 còn ghi "hai khối" lệch hình (đã nêu trong fact-check, không chặn).

## Còn cần người NGHE (reviewer không nghe)
McCarthy (en_check FAIL mọi biến thể), mark and sweep, "C Python", "G C dot disable", "G C dot collect", "list" (tránh nghe thành Lisp), "delete" cho `del`, "garbage, collection" (dấu phẩy chen cụm), "G C", stack, năm "một nghìn chín trăm sáu mươi", "không" (đếm về không), ngắt câu và khoảng lặng 53,25–53,90 / 72,25–72,83, nhạc có lấn lời không, và hook không còn tiếng nam châm rơi ở đầu (producer báo, chưa kiểm chứng bằng tai). Ngoài ra: dòng ghi chú TTS trong mô tả sẽ kiểm ở publish.md (chưa có).

## Verdict lần 2
**PASSED**: M1, M2, M3 đã sửa và xác nhận trên mp4 mới; không major mới; 3 minor ghi nhận. Điều kiện tiếp theo ngoài QA hình: người nghe danh sách thuật ngữ ở trên trước khi publish. Không đặt stage publish-ready.
