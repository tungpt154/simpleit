# QA — 2026-003-ds03-dung-cho-o-ngo

- **File kiểm:** exports/2026-003-ds03-dung-cho-o-ngo.vi.all.mp4 · captions/ds03.vi.srt
- **Ngày:** 2026-10-26
- **Kết quả vòng 2 (2026-10-26): passed** — xem mục "Vòng 2" ở cuối file. Phần trên là vòng 1 (lưu để tham chiếu; kết quả vòng 1: **failed** (1 major, 6 minor, vài info). Lỗi chặn: phụ đề nhịp 7 ("Trong hệ thống") khác lời đọc trong VO ("Trong phần mềm"). Ngoài ra còn các mục chỉ người nghe được (xem cuối).)

## Spec (ffprobe / ffmpeg ebur128)
- 1080x1920, yuv420p · FPS **24** (ngoại lệ Lemo theo docs/04, chưa xác nhận với nền tảng) · H.264 High + AAC-LC 48 kHz stereo
- Độ dài: video 80.458s (1931 frame), audio 80.445s; khớp 76.46 VO + 4.0 đuôi; trong 30–90s
- Loudness **-14.0 LUFS**, LRA 2.5 LU, true peak **-1.2 dBTP**; max sample -1.2 dB (không clip). Im lặng chỉ ở 79.67–80.45 (đuôi).
- Mõ: `exports/_build/events.json` có đúng 1 sự kiện `mo` ở t=34.11 (khớp storyboard và LICENSES). Không nghe được; chỉ xác nhận qua dữ liệu dựng.

## Lỗi

| Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|
| 00:34.36–00:37.8 (B7) | **Phụ đề–giọng đọc lệch.** SRT (#18) và video cháy chữ "Trong hệ thống, đứng chờ ở ngõ là gọi", nhưng VO `beat_07.wav` (`vo.json` beat 7), `script.vi.md` v2, `words.json` ("Trong phần mềm…") và storyboard đều là "Trong phần mềm". Đối chiếu cả 14 nhịp: ghép SRT == ghép `text` VO, chỉ khác đúng cụm "phần mềm" -> "hệ thống". Người xem bật tiếng sẽ nghe "phần mềm" khi đọc "hệ thống". Checklist "phụ đề khớp lời đọc" bị vi phạm. ds02 xử lý cùng thay đổi bằng cách sửa script (v3), fact-check lại nhịp 7 VÀ tạo lại VO nhịp 7 (xem lịch sử sửa script ds02), không để phụ đề lệch VO. | nội dung | **major** |
| script/fact-check | Đổi nội dung nhịp 7 sau khi fact-check pass mà `script.vi.md` (v2), `fact-check.md`, `status.yaml: fact_check: passed` chưa cập nhật. Theo docs/03 dòng 40 phải reset `fact_check: pending` và chạy lại cho phần đổi. Nhận xét của QA: rủi ro kỹ thuật thấp (ds02 đã kết luận "hệ thống" vẫn khớp nguồn, chỉ minor về diễn đạt chung; ở đây vế sau đã giới hạn "gọi synchronous — đồng bộ: bên gọi phải chờ việc xong…" nên khớp S3/S4). Nhưng QA không được thay fact-checker: **cần chạy lại fact-check nhịp 7**, ghi v3 vào script, và cập nhật storyboard/`vo.json`/`words.json`. Tôi không sửa các file này. | quy trình | major (cùng nguyên nhân với dòng trên; hai cách giải quyết: (a) fact-check lại, đổi script v3, tạo lại VO beat 7 và cập nhật mốc; hoặc (b) hoàn nguyên phụ đề về "phần mềm") |
| 00:09.0–00:09.9 (B2) | Chip `Gửi → đứng chờ → mang trả lời về`: "Gửi" hiện ~8.6, "đứng chờ" ~9.0, mảnh thứ ba ("mang trả lời về") mới hiện mờ ở ~9.4 và biến mất khi chuyển sang B3 (~9.6–9.9). Cả chuỗi chỉ đọc đủ trong ~0.3s, lệch ~1s so với VO ("đứng chờ thư trả lời" ở ~8.0–9.6). Chip chỉ lặp lại ý đã có ở phụ đề, nên không mất thông tin. | khả năng xem | minor |
| 00:00–00:00.3 (B1) | Khung đầu gần như tranh tô nét trắng, chưa có chữ hook; plaque "5 NGƯỜI ĐƯA TIN / 5 người đứng chờ" vào khoảng 0.4–0.5s. Hook rõ trong 3s đầu kể cả tắt tiếng (năm người ngáp + plaque + phụ đề). Nếu nền tảng lấy khung 0 làm bìa thì bìa kém. | khả năng xem | minor |
| 00:21–00:24 (B5) | Cỡ điện thoại (360px rộng): nhận ra được 5 ô + bàn thư chất cao + chữ plaque, phụ đề đọc được. Nhân vật trong ô nhỏ chỉ ~150px (1080), chỉ nhận ra qua màu áo/khăn; khăn Quýt (vàng) trên áo đen ở ô ruộng và khăn Na (trắng) ở bến khó phân biệt ở cỡ nhỏ. Hàng ô trên chạm sát đáy plaque (khoảng 5px), chồng thư bay đè mép dưới ô giữa; đáy ô dưới y≈1297 < 1320 đạt. Không có chữ trong các ô nên không ảnh hưởng thuật ngữ. | khả năng xem | minor |
| 00:40–00:45 (B8) | Ổ khoá vàng trên mũi tên chỉ ~40px; "lá thư việc khác bị ✗" ở góc dưới trái chỉ ~25px, ở cỡ điện thoại hầu như không thấy. Ý "không làm được việc khác" vẫn truyền bằng plaque `blocking = bị chặn khi chờ` và phụ đề. Về ổ khoá vs mutex: không có chữ lock/mutex; ổ khoá đứng trên mũi tên đi vào khoảng chờ, cùng lúc VO nói "bị chặn"; plaque định nghĩa "blocking = bị chặn khi chờ". Không dẫn tới hiểu sai rõ ràng, nhưng người biết lập trình có thể liên tưởng mutex. Đề xuất (không bắt buộc): phóng to biểu tượng hoặc đổi sang thanh chắn. Nhãn "Bên gọi" ở B7–B8 có mép trái x≈56px (<60px, sát biên trái). | khả năng xem / nội dung | minor |
| 00:64–00:70 (B12) | Glyph "≠" trong `differs_label` ("chờ ≠ đứng không") vẽ ra như "=/" ở 64px; đọc được là "không bằng" nhưng không đẹp, ở cỡ nhỏ dễ đọc nhầm thành "=/". Storyboard đã ghi chưa kiểm glyph. | khả năng xem | minor |
| 00:69.9–00:74.3 (B13) | Cartouche đỏ 3 dòng (89 ký tự) 44px, hiện ~4.4s (≈20 ký tự/s). Nằm trong safe zone (trong x 100–900, đáy ≈ y 1400 < 1470), chữ trắng trên nền đỏ son tương phản tốt, ngắt dòng hợp lý ("Đứng chờ không làm việc xong / nhanh hơn. Nó chỉ làm người / chờ không làm được việc gì khác."). Lượng chữ khá nhiều cho 4.4s nếu tắt tiếng nhưng VO cùng lúc; chấp nhận. Cartouche hiện nguyên 3 dòng cùng lúc (không in 2 câu tách như storyboard). | khả năng xem | info |
| B4, B6 hai khăn đỏ | B4 (15.5/17.8s): bác Thiết (cỡ to, bên phải, cạnh lò) và Cam (nhỏ, bên trái/ngồi xổm) tách xa, dễ phân biệt. B6 (28.5/31s): bác Thiết cạnh lò, Cam không xuất hiện trong khung (đúng ý "bóng Cam" mờ nếu có; không thấy rõ ở 31s). Không có hai khăn đỏ sát nhau. Bà Hai (yếm đỏ) ở khung riêng, không cạnh Cam. Đạt. | khả năng xem | info (đạt) |
| 00:00–01:20 (words.json) | Nhận dạng giọng nói (Whisper) trên VO nghe lệch ở nhiều chỗ, ví dụ B1 "Tăm người đưa tin", B7 "Synchronize", B9 "Hóa thư là MessageQ", B10 "dãn sàng", "tạch rồi", "Ba khiết bận". Có thể là sai số ASR, nhưng không có bằng chứng ai đã nghe. **Tôi không nghe được âm thanh.** | nội dung (TTS) | cần người nghe (xem dưới) |
| LICENSES.md | Đủ: CC0 (VCSL, VSCO 2 CE), OFL (Alfa Slab One, Noto Serif, Noto Sans Mono), hình vẽ bằng mã, foley tổng hợp; mõ ghi rõ là xấp xỉ, mốc 34.11s đúng (không sao chép nhầm 33.95s của ds02). TTS: Apache-2.0 theo trang mô hình; publish-notes ghi "được phép dùng" nhưng LICENSES vẫn ghi "còn mở", cần đồng bộ. | nội dung | info |
| publish.md | Chưa có. Không kiểm được dòng mô tả "làng hư cấu" + ghi chú TTS. Trên video đuôi có đủ hai dòng. | nội dung | không chặn QA; chuyển `publisher-prep` |
| N/A | FPS 24 chưa xác nhận trên 3 nền tảng. | kỹ thuật | minor – đăng nháp thử |

## Checklist

**Nội dung**
- [~] Chữ trên màn hình khớp script v2: "5 NGƯỜI ĐƯA TIN / 5 người đứng chờ", "LÀNG ĐÌNH SINH / 1.000 người", chip "Gửi / đứng chờ / mang trả lời về", "THƯ NGẮN / không vấn đề", "THƯ DÀI / đứng chờ cả buổi", "CẢ ĐỘI ĐỨNG CHỜ / thư mới ùn ở đình", "HÒM THƯ TRƯỚC CỬA / bỏ thư rồi đi", "SYNCHRONOUS / đồng bộ", `blocking = bị chặn khi chờ`, "MESSAGE QUEUE / hàng đợi tin nhắn", `asynchronous = bất đồng bộ`, `decoupling = tách rời`, "CÁI GIÁ: một chiều — trả lời phải đi đường riêng", "KHÁC VỚI LÀNG: chờ ≠ đứng không", cartouche đỏ (nguyên văn nhịp 13), "TẬP SAU: Hòm thư tràn", đuôi hư cấu + TTS. Đều khớp. Thuật ngữ viết đúng chính tả (không có "message kiu" trên hình). Trừ B7 đã nêu (phụ đề ≠ VO/script). Chữ phụ ngoài bảng script ("Bên gọi", "Bên gửi", "Bên nhận", "request", "response") là nhãn sơ đồ, không có số liệu mới.
- [ ] Phụ đề khớp lời đọc: 13/14 nhịp khớp 100%; **nhịp 7 lệch** (major).
- [ ] Giọng TTS: **chưa kiểm được** (xem phần cần người).
- [~] Mô tả: chưa có publish.md; đuôi video đủ dòng hư cấu + TTS.
- [x] Nhãn: nhịp 8 giữ "Nếu chờ kiểu đứng im như Cam" (khớp v2, tránh đánh đồng sync = blocking); nhịp 12 tách rõ; nhịp 11 "Cái giá" giữ; B13 là câu kết series (OPINION kỹ thuật) trong cartouche. Không có EXPERIENCE.
- [x] PII/nhạy cảm: toàn bộ hình vẽ bằng mã, không terminal/tab/màn hình thật/tên thật.
- [x] Mõ chỉ một lần (34.11s) theo `events.json` (không nghe thử).
- [x] Ẩn dụ: hòm thư = queue, Cam đứng chờ = bên gọi bị giữ (đúng). Hòm thứ hai ở B11 vẽ là "đường trả lời riêng" (không chữ reply queue); hơi gợi ý "luôn cần hòm thứ hai" nhưng phụ đề/VO chỉ nói "đường trả lời riêng" nên chấp nhận. Hòm thư B10 (Bên nhận mờ vì bận, thư vẫn nằm trong hòm) truyền đúng decoupling; B6 hòm thư trống của bà Hai + "…" truyền đúng "chưa biết kết quả".

**Kỹ thuật**
- [x] 1080x1920, H.264/AAC, 80.46s, -14.0 LUFS, -1.2 dBTP, không clip. FPS 24 (ngoại lệ Lemo).
- [ ] Nhạc không lấn lời: **cần người nghe**.

**Khả năng xem**
- [x] Safe zone: plaque y≥260, phụ đề cartouche đáy ≈ y 1460, cartouche đỏ trong x 100–900, tranh B5 không xuống dưới y 1320. Ngoại lệ nhỏ: nhãn "Bên gọi/Bên gửi" x≈56 (minor).
- [x] Cỡ chữ: phụ đề 44px; plaque tiêu đề Alfa Slab không bị co (đọc rõ, "SYNCHRONOUS"/"MESSAGE QUEUE" vừa trong khung).
- [~] Thời gian đọc: phụ đề B1/B4/B5/B10 ngắn (1.1–1.5s) được thay thẳng bằng mẩu kế tiếp, đọc được ở tốc độ VO; chip B2 quá ngắn (minor).
- [x] Hook: 3s đầu có năm người ngáp + plaque "5 người đưa tin — 5 người đứng chờ" + phụ đề; hiểu được khi tắt tiếng.
- [x] Nhấp nháy: không phát hiện chớp sáng/tối đột ngột ở các khung đã lấy (chuyển cảnh rửa mực/lật 2D). Chỉ kiểm tĩnh.
- [ ] Chuyển động liên tục (8 fps, ngáp, lật giấy, búa) mượt/dễ chịu: **cần người xem**.

## Phần cần người thật kiểm (tôi không kiểm được)
1. **Nghe toàn bộ VO**, đặc biệt beat 9 ("message kiu" trong `tts_text`, trạng thái từ điển `ear-ok`, ghi chú "cần nghe lại"), "asynchronous", "decoupling", "synchronous", "Bác Thiết", "Quýt", nhịp ngắt ở các dấu "—" và ":"; nhịp đọc cụm "Trong phần mềm" nếu giữ nguyên VO.
2. **Nghe mix**: nhạc/foley không lấn lời, mõ chỉ một tiếng ở lúc lật mặt sau và không có tiếng mõ nào khác, âm "cạch" ổ khoá, tiếng búa không gắt.
3. **Xem chuyển động liên tục** trên điện thoại thật: ngáp ở B1, lật 2D B7/B13, các ô trong B5, chuyển động chờ B4 (mặt trời hạ).
4. Cân nhắc quyết định của người: chốt lại license TTS trong LICENSES cho khớp publish-notes; ảnh bìa riêng thay khung 0; tạo `publish.md`.

## Đề xuất cho người sửa (không tự sửa)
1. **Xử lý nhịp 7 (bắt buộc)**: chọn một: (a) đổi script lên v3 ("Trong hệ thống"), reset `fact_check: pending`, chạy fact-check nhịp 7 (dự kiến minor/passed như ds02), tạo lại `beat_07.wav` (mốc các nhịp sau dịch nếu độ dài đổi; so ds02 v3), cập nhật `vo.json`/`words.json`/storyboard (dòng 168), dựng lại; hoặc (b) hoàn nguyên `sub_b7a` về "Trong phần mềm" (không cần fact-check lại).
2. Làm chip B2 đủ ba mảnh sớm hơn (đồng bộ với "đứng chờ thư trả lời").
3. Tuỳ chọn: phóng to ổ khoá và "việc khác" ở B8; sửa glyph ≠ (vẽ bằng hình); dịch hàng ô trên B5 xuống ~10px.

## Kết luận gate
`gates.qa: failed`. Lý do: phụ đề nhịp 7 khác lời đọc (major), kèm nội dung chưa qua fact-check lại theo docs/03. Sau khi xử lý nhịp 7 (và nghe VO/mix, đặc biệt beat 9) có thể đánh giá lại, không còn blocker nào khác được xác nhận.

## Vòng 2 — 2026-10-26 (sau khi xử lý nhịp 7 theo phương án a)

**Kết quả vòng 2: passed.** Blocker 0, major 0. Minor vòng 1 giữ nguyên (liệt kê dưới). Có mục chỉ người nghe/xem mới kết luận được (cuối mục), không phải điều kiện chặn theo docs/03.

### 1. Lỗi major vòng 1: đã hết
- SRT #18 "Trong hệ thống, đứng chờ ở ngõ là gọi" (34.36–35.95) và #19–20; `vo.json` beat 7 (`text` và `tts_text` đều "Trong hệ thống…"); `script.vi.md` dòng 25 (v3); `words.json` beat 7 (căn lại Whisper, từ "hệ thống" ở 34.5–34.88); `storyboard.md` dòng 168; frame video 35.0s cháy chữ "Trong hệ thống, đứng chờ ở ngõ là gọi". Tất cả khớp nhau.
- Đối chiếu máy 14 nhịp: ghép phụ đề SRT == `text` trong `vo.json` (chỉ so chữ; mốc nhịp 1–6, 8–14 không đổi: start 0 / 3.42 / 9.88 / 13.06 / 18.56 / 24.94 / [34.36] / 40.26 / 45.12 / 53.5 / 59.88 / 64.26 / 69.92 / 74.3). Chỉ `beat_07.wav` và `vo.vi.wav` có thời điểm ghi mới (12:06); `beat_01–06, 08–14` giữ nguyên thời điểm 07:29–07:30, tức không bị tạo lại. `git diff` của `vo.json` chỉ đổi 2 dòng (`text`, `tts_text` beat 7); `duration` beat 7 vẫn 5.6.
- Fact-check: `fact_check: passed` và mục "Re-check (v3)" cuối `fact-check.md` đã có, phạm vi đúng chỉ nhịp 7. Lỗi quy trình vòng 1 đã giải quyết.

### 2. Spec lại (ffprobe, ebur128, volumedetect)
- 1080x1920, yuv420p, H.264 High + AAC-LC 48 kHz stereo; 24 fps (ngoại lệ Lemo, như vòng 1). Video 80.458s, **1931 frame**; audio 80.445s. Đạt.
- Integrated **-14.0 LUFS**; LRA 2.7 LU (vòng 1: 2.5); true peak **-1.1 dBTP** (vòng 1: -1.2); max sample -1.2 dB: không clip, trong ngưỡng -1 dBTP thường dùng. Chênh nhỏ do VO nhịp 7 mới; chấp nhận.
- `exports/_build/events.json`: đúng 1 sự kiện `mo` ở t=34.11. Không nghe được, chỉ xác nhận bằng dữ liệu dựng.

### 3. Nhịp 7: hình so với mốc từ mới
Mốc từ (`words.json`): "hệ thống" 34.5–34.88; "đứng chờ ngõ" 34.88–35.56; "gọi" tới 35.88; "synchronous" 35.88–36.56; "đồng bộ" 37.0–37.62; "bên gọi" từ 37.74; "xong" 38.58–39.0; hết 39.66.
Sự kiện hình (`story.js`) và frame đã trích:
- callerBox 34.71, callerTag 34.88, reqArrow 34.95, reqTag 35.20 vs "hệ thống" xong 34.88: hiện trong/ngay sau cụm đầu. Frame 35.0 thấy ô Bên gọi (mới hiện, nhãn đang vào). Khớp.
- waitFrame 35.50–35.90 vs "đứng chờ ở ngõ là gọi" 34.88–35.88: khung đỏ hiện trễ ~0.15–0.6s sau "đứng chờ" (đến lúc "gọi"). Chấp nhận (khung xuất hiện trước khi nói tới "synchronous").
- syncPlaque 35.95–36.25 vs "synchronous" 35.88: lệch ~0.07s. Khớp. Frame 36.0 thấy plaque đang mờ vào, 36.4 đã rõ cùng phụ đề "synchronous — đồng bộ:".
- waitDots 36.30–36.60 (frame 36.4 có "…") trong lúc "synchronous" kết thúc 36.56; khớp.
- procBox 37.95–38.30, respArrow 38.25–38.95, respTag 38.45 vs "bên gọi phải chờ việc xong" 37.74–39.0: lò rèn vào ~0.2s sau "bên gọi", mũi tên response trong "chờ việc xong". Frame 37.9 chưa có lò, 38.6 thấy lò và mũi tên đang vẽ, 39.6 đủ. Khớp, lệch tối đa ~0.2s.
- Phụ đề: #19 chuyển sang #20 ở 37.78 (từ "bên" bắt đầu 37.74): lệch 0.04s.
- Khoảng nghỉ trước nhịp 8: VO hết 39.66, nhịp 8 bắt đầu 40.26 (0.6s, tăng ~0.16s so với trước do đệm im lặng). Hình giữ tĩnh nên không có khoảng "chết"; chấp nhận.
- Kết luận: lệch nhỏ (≤ ~0.2s, trừ khung đỏ sớm hơn lời ~0.3s hoặc trễ tùy cách tính) **chấp nhận được**, không cần sửa. Không thấy lỗi vẽ/chồng chữ ở các frame 34.0–39.6 (frame 34.0 là mặt trước đang lật, 34.4 là giấy trống sau lật, như thiết kế).

### 4. Frame đã nhìn
34.0, 34.4, 35.0, 36.0, 36.4, 37.1, 37.9, 38.6, 39.6 (thu nhỏ). Chữ: "Bên gọi", "request", "response", "SYNCHRONOUS / đồng bộ" đúng chính tả; phụ đề nằm dưới, không chồng hình. Nhãn "Bên gọi" ở frame 35.0 đang vào nên bị cắt đuôi "gọi" (hiệu ứng hiện, ~0.1s), không phải lỗi.

### 5. Các minor vòng 1: chưa sửa, không đổi
Không yêu cầu sửa vòng này; tôi không thấy chúng thay đổi:
1. B2 chip "Gửi → đứng chờ → mang trả lời về" đủ ba mảnh chỉ ~0.3s (minor).
2. B1 khung 0 gần trống, bìa nếu lấy khung 0 kém (minor).
3. B5 nhân vật ô nhỏ, khăn vàng/trắng khó phân biệt ở cỡ điện thoại; hàng ô sát đáy plaque (minor).
4. B8 ổ khoá ~40px và "việc khác bị ✗" ~25px quá nhỏ; liên tưởng mutex; nhãn "Bên gọi" x≈56 (<60) (minor).
5. B12 glyph "≠" vẽ như "=/" (minor).
6. FPS 24 chưa xác nhận trên 3 nền tảng (minor).
7. Info: LICENSES.md còn ghi license TTS "còn mở" trong khi publish-notes ghi được phép dùng; `publish.md` chưa có (thuộc `publisher-prep`, không chặn QA).

### 6. Tôi không kiểm được (cần người nghe/xem)
- **Âm thanh**: nghe toàn bộ VO; đặc biệt nhịp 7 mới ("Trong hệ thống" có tự nhiên không, ngắt sau "gọi", nối vào "synchronous", đệm im lặng cuối); phát âm "message kiu" (nhịp 9, từ điển `ear-ok`, ghi chú "cần nghe lại"), "asynchronous", "decoupling", "Quýt", "Bác Thiết". Whisper nghe nhịp 7 là "Thông hệ thống" cho từ đầu (t0 33.86), tương tự các sai số ASR vòng 1 ("Tăm người đưa tin"...); có thể do ASR hoặc do nhận sai "Trong", không kết luận được nếu không nghe.
- **Mix**: nhạc có lấn lời không, mõ 1 tiếng ở 34.11, ổ khoá, tiếng búa.
- **Chuyển động**: ngáp, lật 2D, ô B5 mượt hay không, trên điện thoại thật.
- **Nhấp nháy**: chỉ kiểm tĩnh; chưa quét toàn bộ phép đo chớp sáng.
- Các điều trên là kiểm của người trước khi đăng (đăng nháp thử), không phải blocker theo docs/03: không có bằng chứng lỗi, chỉ là phần máy không đo được.

### Kết luận vòng 2
`gates.qa: passed`. Điều kiện: người làm nghe VO/mix một lượt trước khi publish; nếu nghe thấy lỗi phát âm (đặc biệt nhịp 7 và nhịp 9) thì mở lại QA.
