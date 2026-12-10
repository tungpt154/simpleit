# QA — EXP-06 "Một log debug làm đầy ổ cứng" (2026-12-09, reviewer độc lập)
Kết luận: **FAILED** (2 major, 4 minor, 1 đề xuất style). Không sửa video.

## Kỹ thuật (đo trên exports/*.vi.mp4)
- H.264 High yuv420p 1080x1920, **24 fps** (ngoại lệ Lemo theo docs/04, chưa xác nhận nền tảng); AAC LC 48 kHz stereo; A/V cùng 87,79 s, start 0, đồng bộ OK.
- Độ ồn -14,2 LUFS, LRA 1,5, true peak **-2,3 dBTP** (đạt ≤ -1,5), không clip.
- Độ dài: lời đọc 83,18 s (> 82 s 1,2 s), tổng VO 86,58 s ≤ 88 s, phim 87,79 s ≤ 90 s: **chấp nhận** (minor, trong trần nền tảng).
- Tâm x=540 đo trên pixel: cờ 539,5; tiêu đề 539,5; phụ đề 539,5; cụm biểu đồ 539,5; outro 541 (lệch 1 px, còn trong sai số làm tròn chữ). Đạt.

## Nội dung
- Chữ trên hình khớp script/storyboard (đã đối chiếu từng nhịp). Cờ "Tình huống giả định / mô phỏng" hiện suốt, chỉ mất ở khung outro (chấp nhận). Không chip mã tập. Hook frame 0: cờ + tiêu đề + "ổ 10 GB" + app.log; thanh ổ và "ghi mỗi request" hiện trong ~1 s đầu, đủ thông tin trong 3 s. Đạt.
- Nhãn opinion: "nên", "hợp lý", "thường không nên" còn trong lời đọc. Đạt. Không PII.
- Nhãn TTS "Giọng đọc tạo bằng TTS (AI)" và câu Follow cố định có ở outro. Đạt. Mô tả (publish.md) chưa có: chưa đánh giá, cần ghi TTS note khi publisher-prep.
- Số: phụ đề "10000", "1000000" (không dấu chấm) vs hình "1.000.000", "10000/10000". Nhất quán một phần: **minor** (1000000 vs 1.000.000; theo quy tắc "digits in subs" chấp nhận được, nhưng nên ghi nhận).
- Asset: Patrick Hand (OFL, có OFL-patrickhand.txt) thay Caveat vì thiếu glyph tiếng Việt: hợp lý, ghi trong LICENSES.md. Nhạc tổng hợp bằng code. Đạt. Lưu ý thư mục fonts vẫn còn Caveat-VF.ttf không dùng (minor, đừng đóng gói).
- DEMO >= 4/6: TREATMENT.md liệt kê 6 điểm khác (dữ liệu, biểu đồ, cấu trúc, mở đầu, kết, nhạc). Đối chiếu hình: đạt, nhưng engine giấy+bút chì dùng lại nên "cảm giác" giống demo ở phông, giấy, bút.

## Lỗi
**MAJOR-1 (chồng hình), nhịp 8, ~t=45-49 s**: nhãn đỏ "ENOSPC" bị mũi tên đứng đâm xuyên giữa chữ ở cả hai cột ("ENO|SPC"). Trước đó (~t=44) bút chì cắt qua dòng tiêu đề "…→ ENOSPC". Cần dời nhãn sang cạnh mũi tên hoặc ngắt mũi tên quanh nhãn.
**MAJOR-2 (TTS, chưa nghe được)**: bản ASR kiểm lại (`words.json` "heard") cho thấy nghi ngờ đọc sai: "ENOSPC" nghe thành "N-OXVC" (t~31-32) và "NOS PC" (t~46-47); "OWASP" thành "OWAS yếu" (t~75,8); nhịp 12 nghe "Đừng cảnh báo" thay vì "Ba: nên cảnh báo" (t~69,4) — nếu thật sự đọc "đừng" thì **đảo nghĩa**; "log" nghe "lock" (có thể chỉ là ASR). Tôi không nghe được audio. Bắt buộc người nghe lại các điểm trên (t 31-33, 46-47, 69-70, 75-77); sai thì sửa pronunciation.tsv và render lại.
- Minor-1: phụ đề cue 31 (73,86-77,02) hiện "OWASP ưu tiên đặt log ở" sớm ~1,9 s so với lời (75,76). Đây là hiện tượng producer nêu (~1,6 s); đánh giá: chấp nhận được vì dòng trên cùng cue còn đang đọc, nhưng nên tách cue tại 75,7 s.
- Minor-2: bút chì đè nội dung thoáng qua: t~1-3 s (cắt thanh ổ), t~22 s (đè đường 10 GB), t~44 s (đè tiêu đề nhịp 8), t~84 s (chạm tiêu đề bị gạch). Đều ngắn, theo ý đồ vẽ, không che chữ đang cần đọc trừ t~44 (gộp vào MAJOR-1).
- Minor-3: nhịp 5, dòng "Chỉ tính log ứng dụng" sát trục ngày (cách ~10 px), hơi chật.
- Minor-4: bố cục dồn trên: nội dung kết thúc ~y 1330, phần dưới ~y 1340-1920 trống (cả phụ đề cách xa nội dung); chữ nhịp 11-14 nhỏ so với khung. Không vi phạm safe zone nhưng thiếu cân đối.
- Phụ đề: tối đa 2 dòng, đạt; vài cue ngắt giữa cụm ("thao tác / ghi trả lỗi", "Hai: dùng / RotatingFileHandler"): chấp nhận.
- Không nhấp nháy mạnh. Chữ >= 30 px.

## Trùng style với tập 114 (EXP-04)
Cùng `dataviz`: giấy kẻ chấm, bút chì xanh-đỏ, cờ khung xanh trên đầu, tiêu đề serif, phụ đề cùng vị trí, cùng chữ tay, cùng cách gạch tiêu đề cuối. Mức giống: **cao** (khó phân biệt nếu xem liền hai tập). Đề xuất: (1) ưu tiên dựng lại 116 bằng style Lemo khác chưa dùng gần đây (screencast/terminal hợp chủ đề log; hoặc game-show); (2) nếu giữ, ít nhất đổi hai trong: nền (tối), bảng màu, vị trí cờ, bỏ bút chì; (3) tách lịch đăng 114 và 116 cách vài tập khác style. Quyết định thuộc chủ kênh.

## Gate
gates.qa: failed (sửa MAJOR-1, nghe lại MAJOR-2, quyết định style rồi QA lại).

---

# Lần 2 (2026-12-09) — bản dựng lại ascii-crt, reviewer độc lập
Kết luận: **PASSED có điều kiện** (0 major, 4 minor). Điều kiện: **người nghe VO** các điểm ở mục TTS trước khi publish. Không sửa video.

## Kỹ thuật (đo lại trên exports/exp06-log-debug-lam-day-o-cung.vi.mp4)
- H.264 1080x1920, **24 fps** (ngoại lệ Lemo, docs/04 ghi chưa xác nhận nền tảng), AAC 48 kHz; A/V cùng 87,458 s (phim 87,46 s đúng). 2099 frame.
- ebur128: -14,1 LUFS, LRA 1,9, true peak -2,0 dBTP: đạt, không clip. captions/subtitles_vi.srt trùng exports/subtitles_vi.srt.
- Đã xem frame mỗi 1 s (87 khung) + nhịp 8 mỗi 0,5 s ở độ phân giải đầy đủ (crop 1080x640).

## Lỗi lần 1: kiểm lại
- **MAJOR-1 (mũi tên xuyên nhãn ENOSPC) — ĐÃ SỬA.** Nhịp 8 (42,5-49,5 s): hộp ASCII "cùng ổ" bên phải, hai mũi tên `------>` dừng cách thành hộp ~30 px, nhãn ENOSPC nằm TRONG hộp, không chạm viền/mũi tên ở mọi khung 0,5 s; chuyển cảnh 42-44 s (chỉ có hộp, bên trái trống) và 49-50 s (xoá) không chồng. Cụm nhịp 8 tâm 422/844 ≈ 540. Không thấy hình/chữ chồng nhau ở bất kỳ khung nào.
- **MAJOR-2 (TTS) — chưa thể xác nhận bằng tai, ASR cải thiện.** Whisper medium (faster-whisper, tiếng Việt) trên audio của mp4: ENOSPC ~31,2 s nghe "Eno Space/InnoSpace", ~45,8 s "InnoSpace" (đúng ý "e no space", không còn "N-OXVC"/"NOS PC"). Nhịp 12 ~68 s: ASR "3," rồi "nên cảnh báo khi dung lượng sắp hết" (68,6-69,9); **không có "Bà" và không có "Đừng"** trong lần chạy này (khớp VO "Ba: nên cảnh báo"; chạy cả cửa sổ riêng 66-72 s: "3. Nên cảnh báo"). "Bốn" nghe "4"/"bốn" ở 70,4-70,6 (đúng). OWASP ~75,1 s nghe "OWASP" (cửa sổ riêng "OWASD"; không còn "OWAS yếu"). "log" vẫn bị ASR nghe "lock/Lock": giọng đọc "log" kiểu "lốc"? **Cần người nghe**: không thể kết luận phát âm tự nhiên; ASR không thay tai. Điểm bắt buộc nghe: ~31 s, ~46 s (ENOSPC), 68-70 s (Ba/nên cảnh báo, Bốn), 75-77 s (OWASP), và "log/logging" nói chung.
- **Giống 114: ĐÃ XỬ LÝ.** Contact sheet 113/114/115/116 (t=5, t=30): 116 nền đen, phosphor hổ phách, chữ monospace VT323, cờ cong đảo màu, phụ đề dải LOG: khác hẳn 113 (heatmap tím), 114 (giấy + bút chì), 115 (khối code xám). TREATMENT.md §7 liệt kê 6/6 điểm khác demo (dữ liệu, cấu trúc, mở đầu, kết, khung/lưới, màu/âm); đối chiếu hình: đạt >= 4/6 (dùng lại engine term.js/crt.js và foley của style, có chủ ý).

## Nội dung
- Chữ trên hình khớp storyboard/script đã pass (đối chiếu từng nhịp): mức 10/20/30/40; "Mặc định: WARNING"; 4.005.046 B (4 MB) / 758.890 B (0,76 MB); "Giả định: 1.000.000 request/ngày, ổ 10 GB -> ~25 ngày"; ENOSPC "No space left on device"; 10000/10000; RotatingFileHandler(path, maxBytes=200_000, backupCount=3); 605.728 B <= 800.000 B (0,6 MB); WARNING: disk space low (ví dụ docs Python); [x] mật khẩu/token/dữ liệu cá nhân; hộp "hệ điều hành"/"log" + OWASP. Chưa thấy lỗi ký tự. ("~" hiển thị như "N-gạch", là glyph VT323; đọc được là "~25".)
- Cờ "Tình huống giả định / mô phỏng" hiện suốt, kể cả outro (đã xem t=3, 30, 86,5, 87,3). Không chip mã tập. Hook frame 0: cờ + tiêu đề "Một log debug làm đầy ổ cứng" + app.log + "ghi mỗi request" + "ổ 10 GB" + thanh ổ + dòng log DEBUG: đủ thông tin ở frame 0. Đạt.
- Nhãn opinion trong lời đọc ("hợp lý", "nên", "thường không nên"): còn. Nhãn TTS + câu Follow ở outro: có. Mô tả (publish.md) chưa có: chưa đánh giá, cần dòng TTS khi publisher-prep.
- Phụ đề: dùng chữ số ("10000", "1.000.000", "0,76 MB"); mọi cue <= 2 dòng; cue ngắn nhất 1,20 s (cue 13), tất cả >= 1,2 s. Cue 32 "OWASP ưu tiên đặt log ở" bắt đầu 75,24 s, ASR nghe OWASP ở 75,1-75,2 s: khớp (lần 1 lệch 1,9 s: đã sửa). Cue 29 "Ba: nên cảnh báo" 67,94 s khớp ASR 68,0-68,6.
- Không PII/secret. License: VT323 OFL-1.1 (video/fonts/OFL-VT323.txt, ghi ở assets/LICENSES.md và CREDITS); nhạc/foley tổng hợp bằng code; TTS VieNeu local. Dòng placeholder rỗng đầu bảng LICENSES.md còn thừa (nhỏ).

## Căn giữa (đo ink trên mp4, ngưỡng sáng 90)
- Cờ 539,5; tiêu đề 540,5-541,5 (khung t=3, 23,5; đã gõ xong); dòng nguồn/nhịp 5 538-539,5; phụ đề đầy 538-539,5 (cờ+dải LOG 539,5); outro dòng 1 "Follow kênh và ấn thích" 540,5; dòng 2 535 (201-867); **nhãn "Giọng đọc tạo bằng TTS (AI)" 552,5-553 (+13 px)**. Producer báo outro 525,5: **không khớp số đo của tôi** (tôi thấy dòng 1 và dòng 2 trong -5..+0,5 px, nhãn +13 px; trọng tâm sáng lệch trái 13-26 px chỉ vì độ dài dòng, không phải tâm bố cục). Lệch 15 px/13 px ở dòng chữ nhỏ: **minor** (chưa đạt "<= 1 px", nguyên nhân có vẻ do lưới ô monospace/đệm trong căn giữa cột, không phải bố cục dịch trái); nên khóa căn giữa theo ink cho nhãn TTS và dòng 2 nếu dựng lại. Hình trung tâm (hộp nhịp 8, thanh # nhịp 1/5, cụm [x]) tâm ~540.

## Bố cục và khả năng xem
- Safe zone: nội dung y ~256-1380, bên phải trái đều >= 60 px; phụ đề y ~1298-1380 (< 1470 vùng cấm đáy). Đạt.
- Phụ đề 40 px, nhãn lớn nhất 30+ px; **chữ nhỏ hơn mức docs/04 (nội dung >= 44, code >= 36)**: dòng log trang trí nhịp 1 (~24 px, có chủ ý trang trí), dòng nguồn nhịp 14 (~26 px), "ENOSPC" trong hộp và "cùng ổ"/"ghi file" (~30 px), "Chỉ tính log ứng dụng". **Minor-1.**
- Bố cục dùng khung: vẫn chỉ dùng y ~256-1380 (28% đáy trống, phần này là vùng cấm UI); trong vùng an toàn nhịp 7, 12 (y ~450-1250 gần trống, "Cảnh báo..." và thanh nằm riêng lẻ) và nhịp 13 vẫn thưa/dồn nửa trên. **Minor-2** (đã tốt hơn bản dataviz, không còn dồn trên cực đoan).
- Chuyển cảnh/animation: không thấy chồng hình; bút/con trỏ chỉ là khối nhấp ở cuối dòng gõ. Không nhấp nháy mạnh (CRT glow/degauss nhẹ; chưa đo tần số, **minor-3**: người xem nên xem lại khung cắt điện nhịp 6 ~30 s).
- Nhịp 8: "khác ------>" cách nhãn ~20 px (hơi sát, không chạm). Minor-4.

## Gate
status.yaml gates.qa: **passed** (có điều kiện nghe VO ENOSPC/Ba/Bốn/OWASP/log; sai thì sửa pronunciation.tsv và render lại, QA lại). Còn tồn: 24 fps cần thử đăng nháp; cỡ chữ nhỏ và độ lệch tâm nhãn TTS là việc chủ kênh quyết.
