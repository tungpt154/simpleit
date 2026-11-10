# QA — tập 56 «Công tắc ở quầy bà Hai»

## QA lần 1 (2026-11-11) — bản MD5 `5b179b82eb2a9289cbc9dc964818b809`

**Kết quả: PENDING — chờ người nghe VO + bản mix.** Hình và kỹ thuật: **0 blocker, 0 major, 8 minor**. Gate không được `passed` vì phần nghe (liệt kê ở mục "Cần người nghe") chưa ai nghe; không có lỗi nào bắt buộc `failed`.

Người kiểm độc lập, chỉ đọc và đo, không sửa video/script/storyboard. Kết quả chỉ áp dụng cho hash trên.

### Kỹ thuật (đo trên chính file mp4)
- MD5 khớp `exports/render-log.json`. `ffprobe`: H.264 High yuv420p, **1080×1920, 24 fps** (ngoại lệ Lemo theo `docs/04` + `docs/06`; chưa xác nhận từng nền tảng, nên đăng nháp trước), AAC LC 48 kHz stereo; video 76,167 s, audio 76,157 s. **≤ 90 s đạt** (lề ~13,8 s).
- `ebur128` tự chạy lại: **−14,0 LUFS** tích hợp, LRA 3,0 LU, **true peak −1,6 dBFS** (không clip); `volumedetect` max −1,7 dB. Khớp render-log.
- `layout-check.json` (người dựng chạy, chỉ tham khảo): 31 cue = 31 cue trong SRT, 0 cue > 2 dòng, 0 cue < 1,2 s, 0 chồng cue, 13 nhịp, 0 lỗi lệch tâm (≤ 1 px), 0 tràn plaque.
- `tools/check-sync.py` chạy lại (dung sai 0,25 s): 0 cue bị cờ. Lệch lớn nhất: nhịp 10 cue đầu +0,22 s (như đã biết), nhịp 6 +0,16 s, nhịp 7 +0,14 s (cả ba là cue mở nhịp, lệch do khoảng nghỉ đầu nhịp). Các cue khác 0,00 s.
- Tôi không tự đo được tâm ≤ 1 px bằng công cụ độc lập (môi trường không có PIL/numpy); tâm dựa vào `layout-check` (0 lỗi) và đo bằng mắt trên frame đủ độ phân giải: khung tiêu đề, cartouche, plaque phụ đề (x 138–942), đường nền hình (183–897), sơ đồ mặt sau đều đối xứng quanh 540. Ước bbox nhịp 12 ≈ 180–890 (lệch ≤ 5 px theo mắt, trong sai số đọc ảnh), không thấy lệch trái/phải rõ.

### Nội dung
- **Chữ trên hình ↔ script v1.2**: đủ và khớp 13 nhịp + outro (tiêu đề, khe nhãn, `feature flag`, `đường cũ/đường mới`, `deploy`/`release` + chú giải, `từ lúc tắt`, `dựng lại bản cũ` gạch chéo, `đã mở cho mọi người`, `technical debt`, `ở làng/trong hệ thống`, `đã dựng · cần thử · cần giữ`, cartouche đỏ nhịp 11, `Tập sau: Lời hứa với xóm bên`). Không có số liệu, số dân, chữ «thị trấn», `if/else`, «tức thì/ngay lập tức», chữ «dấu», «canary».
- **Phụ đề ↔ script**: ghép 31 cue, khớp từng chữ lời đọc của 12 nhịp + câu outro «Follow kênh và ấn thích để không bỏ lỡ video mới!» (bỏ «(tiếng mõ)» đúng ý). «xóm khác», «các xóm hỏi», «dễ thành nợ kỹ thuật», «từ lúc ấy» đúng v1.2.
- **Hình ↔ fact-check (Vòng 3)**: deploy ≠ release đạt (hộp `deploy` → ống có nắp → `release`, một nhóm nhỏ 3/8 người, không % không mũi tên tăng dần). Kill switch đạt (hành vi quay về từ vạch «từ lúc tắt», vạch dòng ghi bên trái vẫn còn; hộp «dựng lại bản cũ» bị gạch). «Dễ thành» nợ kỹ thuật đạt (chỉ 2/4 hàng công tắc có thẻ «đã mở cho mọi người», 2 hàng còn dùng). Nhịp 10: tấm gỗ bên làng chỉ là đồ vật, đường mới bên hệ thống xám nhưng vẫn nằm trong khối chương trình + 3 thẻ. Nhịp 4: dòng ghi vẫn nằm sau khi đậy lại (xem ghi chú chưa kiểm hết ở dưới). Nhịp 12: bà Thơm (nón lá), ông Sành, bà Hai, ông Kình; không đội đưa tin cùng khung nên không trùng màu khăn.
- **Nối ds55 nhịp 13**: nhịp 1 có vải phủ trước, cần gạt hiện sau (N2 đạt). Không đối chiếu được với hình ds55 vì ds55 chưa có bản render (storyboard ds56 là chuẩn; ghi nhận cho lúc ds55 xong).
- **Outro**: có `Làng Đình Sinh là làng hư cấu` và `Giọng đọc được tạo bằng TTS`, con ấn đỏ giữa, lời kêu gọi đúng nguyên văn, tâm 540.
- **Nhãn opinion**: câu kết nhịp 11 vẫn ở dạng trích dẫn trong cartouche, đúng script (OPINION kiểu câu kết series).
- **Mô tả video (dòng TTS + dòng «làng hư cấu»)**: chưa có `publish.md` ở bước này; nháp trong storyboard đã có cả hai dòng. Thuộc `publisher-prep`, không chặn QA hình.
- **PII/nhạy cảm**: không có (hình vẽ bằng mã; không terminal/tab/tên thật).
- **Licence**: `assets/LICENSES.md` + `CREDITS.md` khớp asset dùng (VieNeu-TTS Apache-2.0 có xác nhận chủ series 2026-10-26; Lemo engine MIT; font OFL; VCSL/VSCO CC0; SFX tổng hợp). Không asset ngoài danh sách.

### Khả năng xem
Đã xem: toàn tập mỗi 2 s (8 contact sheet) + full-res 1080×1920 các điểm nhịp 1 (3,6 s), 3b (14,5), 4c (17,5), 4d (21,8), 6a (29,6), 8 (46–53, 1 khung full-res ở 52,0), 9 (54,3), 10 (61,0), 11 (66,5), 12 (70,5), outro (sheet), cộng chuỗi 0,25 s quanh lật giấy nhịp 11 (65,4–69,4) và đáy khung nhịp 8→9 (51,6–53,2). Không phát hiện: chữ đè chữ, chữ ra ngoài plaque, chữ ngoài safe zone, nhấp nháy mạnh. Chữ nhỏ nhất ~36–40 px (đọc được trên điện thoại). Hook nhịp 1 đọc được khi tắt tiếng (tiêu đề «Dựng xong · chưa ai dám mở» + hàng quầy phủ vải + bà Hai).
- Lật giấy nhịp 6 (~28,8–29,4) và nhịp 11: chuyển cảnh dạng cross-fade/ẩn hiện, không nhấp nháy mạnh.
- Cần gạt nhịp 4 (4a–4d): thấy rõ ở mọi khung đã xem (nút đỏ + thanh nâu); trong 4a thân/tay bác Thiết chồng lên trụ phải quầy nhưng cần gạt vẫn hiện ra, không bị che. Tay bác Thiết cách khách xa (búa phía trái, không có khách trong khung 4a); nhịp 3b có hàng khách ở phía phải, không dưới búa.

Lỗi hình (tất cả **minor**):
- **M1 (nhịp 8, ~46,2–51,3 s)**: tiêu đề «KILL SWITCH» (ô đỏ) chỉ hiện từ ~51,3 s, tức lúc VO đọc «Gọi là kill switch», không phải từ đầu nhịp như storyboard (D4/M4). Khoảng ~5 s khung tiêu đề y 290–440 trống, fork thu nhỏ ở y 480–720 và nửa dưới (y ~1000–1290) trống trong ~3 s đầu (đến khi hiện trục thời gian ~48 s). Đọc vẫn rõ nghĩa nhờ phụ đề; đúng với việc producer báo nhịp 8 đầu nhịp nửa dưới trống. Đề xuất: hiện tiêu đề từ đầu nhịp hoặc chấp nhận (người duyệt chọn; trái với D4).
- **M2 (nhịp 11, ~66,2–67,2 s)**: cartouche đỏ son của câu kết hiện muộn ~1 s sau khi VO bắt đầu «Dựng xong chưa có nghĩa là phải mở» (khung trên trống khoảng 1 s, rồi mờ dần vào). Nên cho cartouche vào cùng cue.
- **M3 (nhịp 9, ~54 s)**: kính lúp đi qua che chữ «người» của thẻ «đã mở cho mọi người» (có chủ ý «kính lúp đi qua» nhưng che chữ ~1 s).
- **M4 (nhịp 5, ~25,1–27,8 s)**: khe nhãn «quầy đầy cần gạt, không ai nhớ cái nào để làm gì» lặp y nguyên phụ đề ngay dưới (ở một vài khung nhãn nằm sát trên plaque phụ đề); thừa chữ nhưng không chồng.
- **M5 (phụ đề)**: ngắt cue ở giữa tên riêng/cụm danh từ: «Đình | Sinh» (cue 29/30, 69,4–71,4), «công | tắc tính năng» (cue 12/13), «Dựng xong, | nắp vẫn đậy». Không sai chữ, chỉ ngắt kém; nhịp 6 cue đầu bắt đầu muộn +0,16 s, nhịp 10 +0,22 s so với lời (≤ 0,25 s, chấp nhận).
- **M6 (nhịp 1, 3,6 s)**: bà Hai đặt tay giơ cạnh dây, bàn tay không chạm cần gạt như script («tay đặt lên cần»); cần gạt của quầy giữa nằm thấp bên phải bà. Chấp nhận như phương án D1(a); không ảnh hưởng nghĩa.
- **M7 (nhịp 6a ~29,2–31 s, 7a ~37,8–39 s)**: nửa dưới thân trống ngắn (cần gạt lớn ở giữa, hoặc chỉ hộp `deploy`); hình tờ trước «mờ xuyên qua» ở mặt sau gần như không thấy. Ngắn, chấp nhận.
- **M8 (tài liệu)**: `storyboard.md` vẫn ghi mốc ước («chưa có VO») trong khi bản render là 76,17 s với `vo.json` thật; nên đồng bộ lại (không ảnh hưởng video). Ghi chú ds55 trong script lỗi thời (ds55 nay v1.3) đã được fact-check ghi nhận.

Chưa kiểm hết (ghi rõ để khỏi hiểu nhầm là đã passed): từng khung chuyển động ngắn trong nhịp 2 (chấm đỏ/ván vá), 3a (chấm đỏ lan), 4d (chấm đỏ, vòng đỏ quanh sổ, dòng ghi trong sổ ông Lành vẫn còn sau khi gạt đậy lại) và 8b (cảnh dòng ghi) chỉ xem ở contact sheet 2 s/khung và vài khung full-res; bản vẽ dòng ghi nhỏ trong sổ không chụp được ở các khung đã xem full-res. Producer nên tự xác nhận ⚠1 (dòng ghi vẫn còn) trên khung ~22–23 s.

### Cần người nghe (không thể kiểm bằng công cụ; chưa đánh dấu passed)
Nghe hết VO trên bản mix, đối chiếu `pronunciation.tsv` của tập (tất cả đang `ear?`) và `series/dinh-sinh/pronunciation.tsv`:
- **bán chịu** (nhịp 1), **Mở cho cả chợ** (nhịp 3), **Bác Thiết** (nhịp 4), **nắp đậy / đậy lại** (nhịp 4, 10; ASR dễ nghe «đây»), **Bà Hai gạt** (nhịp 4; «gạt/gạc»), **Trong hệ thống** (nhịp 6, nhịp 10), **Đưa tính năng** (nhịp 7), **công tắc** (nhịp 6–9; dễ «công tặc»), **Đổi lại** (nhịp 9), **Khác với làng** (nhịp 10), «gỡ» (nhịp 5, 9), «cần gạt».
- **kill switch** (nhịp 8) — chỗ đáng lo nhất: cụm tiếng Anh đọc có tự nhiên không, và có tách khỏi «tắt công tắc: từ lúc ấy…» đủ rõ để hiểu «từ lúc ấy» (⚠1) không. Cũng nghe **feature flag**, **release** (đối lập **deploy**).
- Nhịp ngắt câu (nhịp 4 dài ~15 s, nhịp 8, 10), tiếng mõ (log drum) ở nhịp 6 có lấn lời không, nhạc nền/SFX chợ nhịp 1, 3, 4, 5, 11 có che VO không.
Nếu có từ đọc sai: ghi vào `pronunciation.tsv`, thu lại nhịp liên quan, chạy lại QA phần nghe.

### Kết luận
Hình, chữ, phụ đề, kỹ thuật, licence: đạt (0 blocker, 0 major, 8 minor; M1 và M2 nên sửa nếu còn thời gian dựng). Gate `qa` giữ **pending** cho đến khi có người nghe xác nhận mục trên; sau đó có thể `passed` mà không cần dựng lại, trừ khi phát hiện lỗi phát âm hoặc quyết định sửa M1/M2 (khi đó render lại và chạy lại QA hình).
