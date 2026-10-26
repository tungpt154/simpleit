# QA — 2026-001-ds01-tin-nhan-qua-truong-lang

- **File kiểm:** exports/2026-001-ds01-tin-nhan-qua-truong-lang.vi.all.mp4 · captions/ds01.vi.srt
- **Ngày:** 2026-10-26
- **Kết quả:** pending (không có blocker nào được xác nhận qua máy; còn 3 mục CHỈ NGƯỜI kiểm được, trong đó nghe thử TTS là điều kiện bắt buộc trước khi chuyển `passed`)

## Spec (ffprobe / ffmpeg ebur128)
- Kích thước: 1080×1920 (9:16), yuv420p · FPS: **24** (không phải 30; docs/04 chấp nhận cho tập Lemo nhưng "chưa xác nhận với nền tảng") · Codec: H.264 + AAC 48 kHz stereo
- Độ dài: 79.000s (video = audio = 79.0; khớp 74.94 VO + 4.0 đuôi; nằm trong 30–90s)
- Loudness: **-14.0 LUFS integrated**, LRA 2.2 LU, true peak **-1.1 dBTP** (đạt mục tiêu -14 / ≤ -1). Không clip. Im lặng chỉ ở 78.04–79.0 (đuôi, đúng thiết kế). VO riêng -19.8 LUFS (nhạc/sfx do mix.py quyết định, xem mục cần người kiểm).
- Bitrate video ~2.9 Mbps; không có frame đen, không cắt đột ngột.

## Lỗi

| Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|
| 00:02–00:75 (nhiều nhịp) | `words.json` (nhận dạng giọng nói trên VO) nghe ra nhiều chỗ lệch so với lời: B2 "Lạng Đình Sinh", "gần làng có một điều"; B4 "chuyện tình", "Gước lang đánh đề đấy"; B5 "cả làng trở cụ", "tới chưa"; B6 "Cũ bá vút dâu", "đôi tin"; B12 "Học với là người chỗ", "trường ái", "của án bức đó"; B13 "Thế thống". Có thể là lỗi ASR chứ không phải lỗi giọng, nhưng không có bằng chứng nào cho thấy người đã nghe. Tôi không nghe được âm thanh. | nội dung (TTS) | **major – cần người nghe trước khi `passed`** |
| 00:00–00:01 | Khung đầu gần như giấy trắng + nét đen; chữ hook chỉ vào ~1.0s. Nếu nền tảng lấy khung 0 làm ảnh bìa thì bìa trống. Hook vẫn rõ trong 3s đầu kể cả tắt tiếng (hình hàng người + plaque). | khả năng xem | minor |
| 00:01–00:02 (B1) | Plaque hook (2 dòng Alfa Slab) bị co về ~50–62px, dưới mức ≥64px của docs/04; các plaque khác co tới 50px khi tiêu đề dài (vd. "CẢ LÀNG XẾP HÀNG — ĐỂ NHẮN MỘT CÂU", "ĐỘI ĐƯA TIN"). Vẫn đọc rõ trên khung 1080, nhưng vi phạm số chữ. Dòng phụ trong plaque cỡ 44px đạt. | khả năng xem | minor (đã biết) |
| 00:07–00:09.5 (B2) | Sơ đồ "Người A → Trưởng làng → Người B": hộp nhãn kéo từ x≈70 tới x≈930, vượt biên phải x≤900 (chữ "Người B" vẫn trong 900). Nhãn B4 theo báo cáo dựng cũng rộng hơn cột 900; trong render không thấy nhãn cuộn "Việc đê/Việc mùa" ở 15.5–17.4 (cuộn hiện không chữ), nên không đo được. | khả năng xem | minor |
| 00:49–00:52 (B10), 00:38–00:42 (B8) | Phụ đề 3 dòng (B8 "Khi mọi yêu cầu phải…", đỉnh hộp y≈1250) lấn vùng tranh; đáy vẫn y=1460 < 1470. Ở B9 hộp `latency` cách phụ đề chỉ ~38px, không chồng. Không che nội dung quan trọng. | khả năng xem | minor (đã biết, chấp nhận được) |
| 00:57–00:58 (B11) | Biểu tượng cụ Bá thu nhỏ đè lên hàng ô thứ 5 (mũi tên ra + dấu tick). | khả năng xem | minor |
| 00:17.2–00:17.7 | Cuối B4 plaque "200 NGƯỜI" biến mất ~0.2s trước hết VO; sau đó rửa mực về giấy trắng ~0.4s với phụ đề "Việc làng đành để đấy." còn mờ dần. Là hiệu ứng chủ ý, chữ vẫn đọc được. | khả năng xem | info |
| 00:32.7–00:33.6, 01:07.0–01:07.9 (lật B7, B13) | Lật 2D 0.9s: có 3–4 khung trang co gần 0 chỉ còn nền kem phẳng (chênh luma nhỏ). Không thấy đốm lỗi ở các khung quanh điểm lật; phụ đề giữ nguyên chỗ trên nền lật (frame đầu lật, chữ phụ đề có vệt mực). | khả năng xem | info |
| 01:08–01:09 (B13) | Lúc in cartouche đỏ có khung trung gian lốm đốm đỏ (hiệu ứng in). Không phải lỗi. | khả năng xem | info |
| mô tả | `publish.md` chưa có, nên chưa kiểm được dòng "làng hư cấu" + TTS trong mô tả (publish-notes.md bắt buộc). Trên video đuôi có 2 dòng: "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." (74.94–78.94, ~4s, 44px) — bản rút gọn so với chân mô tả đầy đủ. | nội dung | không chặn QA; chuyển cho `publisher-prep` |
| LICENSES.md | TTS: license "còn mở" (dữ liệu huấn luyện / ý "personal use" chưa rõ, voice.md). Các asset khác ghi đủ (CC0 / OFL / tự tạo). | nội dung | **blocker cho PUBLISH, không cho QA** – con người phải chốt trước khi đăng |
| N/A | FPS 24 chưa xác nhận trên 3 nền tảng (docs/04). | kỹ thuật | minor – đăng nháp thử trước |

## Checklist

**Nội dung**
- [x] Chữ trên màn hình khớp script: tiêu đề "CẢ LÀNG XẾP HÀNG — ĐỂ NHẮN MỘT CÂU", "LÀNG ĐÌNH SINH · 50 người", "50 NGƯỜI — không vấn đề", "200 NGƯỜI — cụ chỉ còn chuyển tin", "1.000 NGƯỜI — cả làng chờ", "ĐỘI ĐƯA TIN: 5 người", "BOTTLENECK / nút thắt cổ chai", `centralized coordination`, `throughput = việc xong / giờ`, `latency = thời gian chờ`, `synchronous communication`, `scale out`, "Khác với làng: máy không mệt — nhưng vẫn có giới hạn", câu kết, "TẬP SAU: Năm người đưa tin, một hàng dài". Thuật ngữ viết đúng. Chữ phụ ngoài bảng on-screen của script (không phải số liệu): "mọi yêu cầu", "đợi xong mới làm tiếp", "Server trung tâm" (có trong cột visual của script), "Người A/B". Chấp nhận được; không có con số, đơn vị hay benchmark nào ngoài 50/200/1.000/5 của script.
- [x] Phụ đề khớp lời đọc: ghép 29 mẩu SRT == ghép `text` của 14 nhịp trong `vo.json` (so từng từ, bằng nhau 100%). Tốc độ 3.3–5.6 từ/s; mẩu #26 (5.6 từ/s, 14 từ/2.5s) và #16 (5.3), #20 (5.3) hơi nhanh; mẩu #28 (23 từ, 4.8s) là bản thay thế bằng cartouche đỏ ở B13.
- [ ] Giọng TTS: **chưa kiểm được** (không nghe được). Xem lỗi major ở trên; cần người nghe đối chiếu `series/dinh-sinh/pronunciation.tsv`, đặc biệt "làng", "Bá", "bottleneck", "throughput", "latency", "scale out", nhịp ngắt ở các dấu "—".
- [~] Mô tả: chưa có `publish.md`; đuôi video đã có dòng hư cấu + TTS.
- [x] Nhãn: video không có câu nào mang tính "FACT" bị bóp méo; B13 (OPINION/đúng kỹ thuật) là câu kết nằm trong cartouche, không có nhãn nói riêng, script đã được fact-check như vậy. Không có câu chuyện EXPERIENCE. B12 giữ "hoặc bị bỏ", B10 không đánh đồng đồng bộ với blocking (khớp v2).
- [x] PII: không có tên thật, màn hình, terminal, tab trình duyệt; toàn bộ hình vẽ bằng mã.

**Kỹ thuật** — đạt (1080×1920, H.264/AAC, 79s, -14.0 LUFS, -1.1 dBTP). FPS 24 (ngoại lệ Lemo, ghi nhận).
- [ ] Nhạc không lấn lời: **cần người nghe** (không đo được từng stem; VO -19.8 LUFS, mix tổng -14 LUFS).

**Khả năng xem**
- [x] Safe zone: plaque y≥260 (≥250); phụ đề đáy y=1460 (<1470); cartouche đỏ và nhãn trong x 100–900 (trừ sơ đồ B2, nhãn trái "mọi yêu cầu" bắt đầu x≈68 ≥60); chữ chính không chạm lề dưới 450px.
- [~] Cỡ chữ: phụ đề 44px, nhãn 44px; tiêu đề plaque co tới ~50px (minor, ở trên).
- [x] Thời gian đọc: phụ đề giữ ≥1.45s (mẩu ngắn nhất 5 từ); plaque giữ suốt nhịp (3–8s). Đuôi disclaimer ~3.5s cho 13 từ (đủ).
- [x] Hook: 3s đầu có hình hàng người dài + plaque "Cả làng xếp hàng — để nhắn một câu" từ ~1.0s, hiểu được khi tắt tiếng.
- [x] Nhấp nháy: không có chớp sáng; bước nhảy luma lớn nhất giữa hai khung liên tiếp ≈17/255 (rửa mực ở 17.3 và 25.2, lật giấy). Không có khung chớp trắng/đen.
- [ ] Chuyển động mượt/khó chịu, nhịp 8 fps: **cần người xem** (chỉ kiểm tĩnh được).

## Đề xuất cho người sửa (không tự sửa)
1. **Bắt buộc**: người nghe VO một lượt, tick các từ ở bảng lỗi major; nếu có chỗ sai thì thêm vào `pronunciation.tsv` và tạo lại nhịp đó.
2. Cân nhắc đặt ảnh bìa riêng (khung ~1.5s) thay khung 0.
3. Tuỳ chọn: tăng cỡ chữ/ giảm độ dài tiêu đề plaque hook để đạt 64px; thu hẹp hộp nhãn B2 vào x≤900; dịch cụ Bá thu nhỏ ở B11 khỏi hàng ô thứ 5.
4. Chốt license TTS trước khi đăng; tạo `publish.md` với chân mô tả đầy đủ + bật khai báo AI (Facebook, TikTok) theo publish-notes.

## Kết luận gate
`gates.qa: pending` – không có lỗi blocker nào xác nhận được, nhưng đạt `passed` chỉ sau khi người nghe VO (và xem nhanh chuyển động) và xác nhận. Nếu người nghe thấy phát âm sai ở các nhịp nêu trên, chuyển `failed` và render lại.
