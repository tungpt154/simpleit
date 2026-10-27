# QA — 2026-007-ds07-hai-con-dao-mot-don

- **File kiểm:** exports/2026-007-ds07-hai-con-dao-mot-don.vi.all.mp4 (mtime 01:51) · captions/ds07.vi.srt (36 cue) · so với script.vi.md (v3), storyboard.md, fact-check.md (passed), assets/audio/vo.vi/vo.json (video/vo.json là symlink tới file này), assets/LICENSES.md, series/dinh-sinh/{bible,publish-notes,pronunciation.tsv,outro.vi.txt}
- **Ngày:** 2026-10-27 · **Vòng 1**
- **Kết quả: passed** (có điều kiện: phần nghe VO/mix phải do người làm) — 0 blocker, 0 major, 5 minor, 3 info.
- Không chạy ASR lần này; toàn bộ phần nghe ghi ở cuối.

## Spec (ffprobe / ebur128 / volumedetect)
- 1080x1920, yuv420p, **24 fps** (ngoại lệ Lemo theo docs/04, chưa xác nhận với nền tảng), H.264 High + AAC LC 48 kHz stereo.
- 2009 frame = **83.708s**, audio 83.697s (đúng lưới storyboard "2009 frame / 83.71s"). Trong 30–90s.
- Loudness **-14.0 LUFS**, LRA 2.9 LU, true peak **-1.3 dBTP** (đạt <= -1), max sample -1.3 dB. Không clip. Im lặng cuối 81.40–83.70 (2.29s, sau khi VO outro xong 81.46).
- Chớp sáng (độ sáng trung bình 16x28, 2009 frame): chỉ 7 bước nhảy > 12 đơn vị (18.17; 31.42/31.71 lật mặt sau; 70.96/71.17 lật về; 78.83/78.88 wash về giấy), mỗi bước <= 15 đơn vị, đều là chuyển cảnh theo thiết kế. Không nhấp nháy lặp.

## Khớp chữ / phụ đề / VO
- SRT (36 cue; trừ 3 cue cuối) ghép lại == văn bản 14 nhịp trong vo.json **từng ký tự (True, kiểm bằng script, từng nhịp cũng True)**. Cue 34 = "Follow kênh và ấn thích để không bỏ lỡ video mới!" nguyên văn (== outro.vi.txt == vo.json nhịp `outro`). Cue 35–36 là disclaimer.
- Câu dẫn nhịp 7: "Trong hệ thống, việc này gọi là idempotency:" đúng ở vo.json (nhịp 7), SRT cue 15 và hình (31.6–34.4). Không còn "phần mềm" ở VO/SRT/hình.
- Chữ trên hình khớp script/bảng biến: "1 ĐƠN HÀNG / 2 con dao"; LÀNG ĐÌNH SINH / 1.000 người; chip "không thấy biên nhận → gửi lại"; GỬI LẠI MỘT LẦN / rèn hai lần; KHO XUẤT GẠO / hai lần; MÙA MƯA / đồ làm trùng chất đống; MỖI ĐƠN MỘT SỐ HIỆU / không trùng; Hai-73; chip "số đã có → chỉ gửi lại biên nhận"; IDEMPOTENCY / làm 1 lần = làm nhiều lần + ×1 ×2 ×3; IDEMPOTENCY KEY / số hiệu đơn; "bên gửi"/"bên nhận"; "→ lần 2: trả kết quả cũ"; deduplication / khử trùng lặp; "ghi số + làm việc = một bước"; idempotent sẵn / có việc tự nó đã vậy; "= 10" ✓ và "+ 10" 10/20/30 ✗; “ĐÚNG MỘT LẦN” / ⚠ không có miễn phí; at-least-once; bỏ qua bản trùng; KHÁC VỚI LÀNG / số hiệu chỉ được nhớ một thời gian; cartouche đỏ nguyên văn câu kết; TẬP SAU / Cả làng gửi lại cùng một lúc. Chính tả/dấu đúng, không cắt chữ.
- **Cấm:** không thấy "exactly-once", "Stripe", "24 giờ" ở khung nào xem được; grep video/*.js cũng không có chuỗi hiển thị nào (chỉ comment trong back.js:105 và comment "stall" ở props). Hàng 3 B11 có nhãn `effectively-once` từ ~62.9 (khung 62.9 và 63.1 đã xem), không có chữ exactly-once.
- Nhãn opinion: câu kết nhịp 13 giữ nguyên văn trong VO, SRT, cartouche đỏ.

## Nhãn "minh hoạ" của khoá (B8)
- Đo tự động từng frame (24 fps, 30–54s) vùng header `Idempotency-Key: 7f3a9c…` và vùng `key_note`: cả hai **cùng hiện ở 37.88 và cùng tắt ở ~44.79**, không có frame nào có mã mà thiếu nhãn. Khung xem tay ở 38.3, 39.5, 41, 42.5, 43.8: nhãn "minh hoạ — thực tế dùng mã ngẫu nhiên, không trùng (vd. UUID)" nằm ngay dưới mã, cùng một khung viền, chữ italic đọc rõ. `7f3a9c` không xuất hiện ngoài B8. **Đạt.**
- Gạch chân đỏ dưới mã đến ~41.7, sau đó điểm đỏ là dấu biên nhận cũ (không đo, xem khung 42.5 và 43.8).

## Màu / điểm đỏ / Cam
- Hook: khối màu đã đủ ở 0.6s; bác Thiết (khăn đỏ) cách chấm đỏ tờ đơn ~350px+. Mặt sau: phần lớn một điểm đỏ tại mỗi thời điểm (dấu = ở B7, gạch chân/biên nhận ở B8, khung gộp ở B9, ✗ ở B10, ô kết quả ở B11).
- Teaser (76.0, 77.5): **Cam rõ** (khăn đỏ, to nhất khung, tiền cảnh bờ trái, cầm thư giơ cao nhất ở 77.5). Cầu gãy đọc ra ngay: hai đầu gãy lởm chởm, khe hở thấy nước, mảnh tre nổi; vá lại ở 77.5. Na khăn trắng đứng trước khối teal. Có một người áo đỏ bờ phải cạnh nhóm nhưng không chen khăn Cam.
- Vàng chỉ dải đất hẹp + tạp dề + khăn Quýt; không có mảng vàng lớn.

## Hình / safe zone
- Phụ đề cartouche y≈1365–1462 (<1470), x≈145–860, chữ 44px, tối đa 2–3 dòng; plaque y≈260–440; chip y≈1235–1320; không chữ nào ở x>900. Phụ đề không chồng plaque/sơ đồ ở các mốc xem.
- Đủ thời gian đọc: cue ngắn nhất 1.14s (cue 7 "Chú Tào xuất cả hai."), 1.30s ("Cộng thêm…"); còn lại >= 1.6s.
- Hook: 1.5s đã có plaque "1 ĐƠN HÀNG / 2 con dao", tờ đơn, hai con dao (dao thứ hai bên bác Thiết), phụ đề -> hiểu được khi tắt tiếng. Khung 0.1s mới là nét đen (khối màu vào dần, theo thiết kế).

## Đuôi / outro (79.14)
- 79.14: giấy trắng + ấn mờ dần hiện; 79.25: phụ đề outro đang in, **chưa có plaque**; **79.4: plaque đủ** ("Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS."). Trễ so với 79.14 khoảng 0.15–0.26s (giống ds06). Plaque giữ tới hết 83.7 (~4.3s).
- Câu outro trên hình và SRT nguyên văn. SRT cue 34–36 cùng bắt đầu 79.140 và chồng nhau (cue 35–36 kéo tới 83.648).
- Mô tả bài đăng: script.vi.md có "Metadata đăng bài (nháp)" ở storyboard đã có đủ dòng "làng hư cấu" + dòng TTS; `publish.md` chưa có -> kiểm lại ở publisher-prep.

## Mõ / license
- events.json có đúng các sự kiện nền; mõ `log_drum` dùng một lần ở 31.49s theo LICENSES.md (không nghe được).
- LICENSES.md đủ: VCSL CC0 (đàn tranh/woodblock/gong), VSCO 2 CE CC0 (sáo, mõ xấp xỉ), SFX tổng hợp, nhạc nền ~83.7s (khớp độ dài), hình vẽ bằng mã (kể cả props5/6/7, cầu tre gãy), font Alfa Slab One/Noto Serif/Noto Sans Mono (OFL), TTS VieNeu v3 Turbo (Apache-2.0 + xác nhận 2026-10-26). Không thấy asset ngoài danh sách.

## Lỗi
| # | Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|---|
| 1 | 79.14–79.4 | Plaque disclaimer trễ ~0.15–0.26s so với lúc outro bắt đầu đọc; phụ đề outro hiện trước plaque. Đủ ~4.3s để đọc | Nội dung | minor |
| 2 | SRT cue 34–36 | Ba cue cùng bắt đầu 79.140 và chồng nhau; có thể bị trình phát/nền tảng xử lý lạ khi upload | Kỹ thuật | minor |
| 3 | ~25–28 | Thẻ "Hai-73" trượt vào từ trái bị cắt chữ "H" sát mép khung (x<60) ở ~27.0; tay/cuộn của bác Thiết đè lên "Hai-73"/"Hai-74" trong sổ ở 27.0–27.8 làm mất một phần chữ | Khả năng xem | minor |
| 4 | 24–28 | "Hai-74" xuất hiện trên hình nhưng không có trong script (đã ghi ASSUMPTION ở storyboard #5, ví dụ minh hoạ, không phải phát biểu kỹ thuật). Cần người quyết giữ hay đổi | Nội dung | minor |
| 5 | 27.0 | Chip "số đã có → chỉ gửi lại biên nhận" hiện mờ (đang in) chồng dải đất, gần phụ đề; thoáng qua, đọc hết ở 27.8 | Khả năng xem | minor |
Info: (a) 24 fps chưa xác nhận trên từng nền tảng. (b) "Follow", "effectively-once", "UUID" không có trong pronunciation.tsv (idempotency, idempotent, deduplication, message, retry có). (c) Cue 7 (1.14s) và "Cộng thêm mười đồng" (1.3s) ngắn nhưng hết câu, đọc kịp.

## Checklist
**Nội dung**
- [x] Chữ/số trên màn hình khớp script đã pass (trừ #4).
- [x] Phụ đề == VO từng ký tự; thuật ngữ đúng chính tả.
- [ ] Giọng TTS: **không nghe được** (xem dưới).
- [ ] Mô tả bài đăng: `publish.md` chưa có; kiểm ở publish-ready.
- [x] Nhãn opinion giữ; hư cấu ẩn danh (bà Hai, bác Thiết...).
- [x] PII: hình vẽ bằng mã, không terminal/tab/ảnh thật.
- [x] LICENSES đủ.

**Kỹ thuật**
- [x] 1080x1920, H.264/AAC, 83.7s; 24 fps (ngoại lệ Lemo).
- [x] -14.0 LUFS, TP -1.3 dBTP. Nhạc không lấn lời: **không nghe được**.

**Khả năng xem**
- [x] Safe zone, chữ >= 44px, đủ thời gian đọc.
- [x] Hook rõ trong 3s kể cả tắt tiếng.
- [x] Không nhấp nháy mạnh.

## Cần người (không kiểm được bằng khung tĩnh/số đo)
1. **Nghe toàn bộ VO**, đặc biệt: "Trong hệ thống" (31.64); idempotency / idempotency key / idempotent / deduplication / message / "at-least-once" (nhịp 7–11); ack không dùng ở tập này; "Ngọ" không dùng; "rèn" (nhịp 3); "Khác với làng" (63.6); nhịp ngắt ở dấu "—" và ":"; "Follow" ở outro (79.14); giọng/tốc độ đều giữa các nhịp.
2. **Nghe mix**: mõ đúng một lần (~31.49), nhạc không lấn lời, im lặng cuối.
3. **Xem chạy liền trên điện thoại**: lật 31.4–31.8 và 70.9–71.2, wash 78.8, reveal plaque outro, UI nền tảng che safe zone, xem Cam ở teaser.
4. Khai báo AI và mô tả khi đăng (publisher-prep, con người).
