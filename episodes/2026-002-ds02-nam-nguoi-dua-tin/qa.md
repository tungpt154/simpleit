# QA — 2026-002-ds02-nam-nguoi-dua-tin

- **File kiểm:** exports/2026-002-ds02-nam-nguoi-dua-tin.vi.all.mp4 (v3) · captions/ds02.vi.srt
- **Ngày:** 2026-10-26
- **Kết quả:** passed (0 blocker, 0 major, 5 minor, 3 info). Không có lỗi chặn; các minor khuyến nghị sửa nếu còn thời gian dựng lại. Mục chỉ con người kiểm được ghi ở cuối.

## Spec (ffprobe / ffmpeg ebur128)
- Kích thước: 1080x1920, yuv420p · FPS: **24** (ngoại lệ Lemo theo docs/04, chưa xác nhận với nền tảng) · H.264 High + AAC-LC 48 kHz stereo
- Độ dài: video 83.875s (2013 frame), audio/container 83.900s; khớp VO 79.90 + đuôi 4.0; nằm trong 30-90s
- Loudness: **-14.0 LUFS integrated**, LRA 3.7 LU, true peak **-1.1 dBTP** (đạt -14 / <= -1). Không clip. Chỉ im lặng ở 83.04-83.90 (đuôi). Không frame đen/tối (luma trung bình nhỏ nhất ~157/255).

## Lỗi

| Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|
| 00:46.4-00:50.7 (B9) | Mũi tên từ bàn phân thư tới server: 46.4-47.4 chỉ vào ô thứ 4, là ô có cột thư CAO nhất, đúng lúc VO nói "ít thư nhất / ít kết nối nhất"; sau đó nhảy sang ô 2 (thấp nhất), quét qua ô 3, 5, 4, rồi chốt ô 2 từ ~50.7. Trạng thái cuối đúng (storyboard: "chọn cột thấp nhất"), nhưng ~1.5s đầu hình mâu thuẫn tạm thời với lời. Đề xuất: mũi tên không hiện hoặc đã nằm ở ô thấp nhất ngay từ đầu nhịp. | nội dung (hình) | minor |
| 01:21.15-01:23.90 (đuôi) | Dòng "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." chỉ hiện ~2.75s (từ ~81.15; 13 từ ~0.21s/từ), dưới mức ~0.3s/từ (3.9s) của docs/04; tập 1 giữ ~4s. Trước đó 79.9-81.15 là khoảng giấy trống + ấn đỏ. Đề xuất hiện chữ sớm hơn (cùng lúc ấn đỏ) hoặc kéo dài. Chân mô tả đầy đủ vẫn do publisher-prep. | khả năng xem | minor |
| 01:14.55-01:16.45 (B13) | Cartouche đỏ: dòng 1 "Thêm người chưa đủ." vào 74.55; dòng 2 "Phải chia việc cho đều." chỉ hiện từ ~75.75 tới 76.45 (~0.7s), chậm ~0.4s so với VO và dưới 1.2s tối thiểu của docs/04 cho dòng này; cả cartouche tổng ~1.9s cho 9 từ (< 0.3s/từ = 2.7s). Câu kết series, vẫn đọc được vì VO nói cùng lúc nhưng tắt tiếng thì hơi gấp. | khả năng xem | minor (điểm storyboard đã cảnh báo) |
| 00:00.0 | Khung đầu (0.1s) chưa có chữ hook, nền nhạt, nét đen; chữ "5 NGƯỜI ĐƯA TIN" vào trước 0.5s. Nếu nền tảng lấy khung 0 làm bìa thì bìa kém. Hook rõ trong 3s kể cả tắt tiếng. | khả năng xem | minor |
| storyboard.md dòng 89, 128-129 (và vài chỗ tương tự) | Tài liệu storyboard còn mô tả cũ "ô xanh (Dừa) thấp nhất", "ô Dừa xám dần" ở B6/B9/B10, mâu thuẫn với v3 (ô xám là Quýt, ô giữa). KHÔNG ảnh hưởng video: render đúng Quýt. Cũng `cast.js` còn chú thích Dừa ngồi v1/v2 (vô hại). | nội dung (tài liệu) | minor, không chặn |
| 00:34.0 (lật B7) | Nhảy luma giữa hai khung liên tiếp lớn nhất ~20/255 (hai khung, lật giấy sang mặt sau, 0.08s). Không có chớp trắng/đen, không vi phạm ngưỡng nhấp nháy; lớn hơn tập 1 (~17). | khả năng xem | info |
| 00:18.5-00:18.7, 00:22.96-23.0 | Các bước nhảy luma 8-10/255 ở rửa mực chuyển cảnh (B5, B6). | khả năng xem | info |
| 00:00-01:19 (words.json) | Nhận dạng giọng nói (Whisper) nghe lệch nhiều chỗ (vd. B1 "4 người ngập thư", B2 "Làng Bình Sinh", B8 "Royal Robin", B9 "List Connections", B12 "tự do" thay "tự dò"). Giống tập 1: nhiều khả năng là sai số ASR; người làm báo đã nghe VO ổn, tôi không nghe được. Riêng "Một người" (B1) bị nghe thành "4" nên ưu tiên nghe lại 1 lần. | nội dung (TTS) | info (dựa vào xác nhận của người làm) |
| LICENSES.md | TTS (VieNeu-TTS v3 Turbo): license "còn mở" (dữ liệu huấn luyện / "personal use"). Còn lại đủ license (CC0 / OFL / tự tạo), mõ ghi rõ là xấp xỉ. | nội dung | blocker cho PUBLISH, không cho QA |
| N/A | `publish.md` chưa có, nên chưa kiểm được dòng "làng hư cấu" + TTS trong mô tả (chuyển publisher-prep). Trên video đuôi đã có 2 dòng tương ứng. FPS 24 chưa xác nhận trên 3 nền tảng. | nội dung / kỹ thuật | không chặn QA |

## Checklist

**Nội dung**
- [x] Chữ trên màn hình khớp script v3 (trích frame từng nhịp): "5 NGƯỜI ĐƯA TIN / 1 người ngập thư", "LÀNG ĐÌNH SINH / 1.000 người · 5 người đưa tin", "THƯ ÍT / không vấn đề", "THƯ NHIỀU / dồn hết vào Cam", "QUÝT ỐM / thư vẫn tới tay Quýt", "BÀN PHÂN THƯ" + chip "lần lượt", "ai ốm thì nghỉ", "LOAD BALANCER" (+ "bộ cân bằng tải" trong phụ đề), `round robin = chia lần lượt`, `least connections = ít việc đang làm nhất`, `health check` ✓ khoẻ / ✗ không khoẻ, "CÁI GIÁ: một chỗ mọi request phải qua", "KHÁC VỚI LÀNG: máy hỏng không nói được — phải dò", cartouche kết, "TẬP SAU: Người đưa tin đứng chờ ở ngõ". Nhãn phụ ngoài bảng on-screen ("Client") có trong cột visual. Không có con số/tên sản phẩm nào ngoài script (chỉ 1.000, 5, "ba ngày" ở VO). Không có "2x", "NGINX", "AWS" trên màn hình.
- [x] Lời đọc: `vo.json` text == script v3 cho cả 14 nhịp (so từng ký tự sau chuẩn hoá); tts_text == text. Phụ đề: ghép 31 mẩu SRT == ghép text 14 nhịp (khớp 100%); mốc SRT trùng `start` các nhịp (0, 3.34, 9.24, 12.18, 18.72, 23.1, 34.36, 41.06, 46.4, 52.46, 58.52, 63.86, 74.24, 76.78). Phụ đề cháy trong video khớp SRT ở mọi frame đã lấy. Mẩu ngắn nhất 1.41s (5 từ) >= 1.2s; tốc độ 2.7-5.3 từ/s (nhanh nhất mẩu 14, 12 từ/2.25s).
- [x] Nhịp thay đổi v3: "Quýt ốm" ở B5 (chữ + hình Quýt đắp chăn trên chõng khoảng 20-23s), ô giữa xám + "Quýt nằm" ở B10 (52-58s), ảnh Quýt trong B12; bốn người ngồi gốc đa ở B1/B4 (Dừa, Mít, Na, Quýt) không còn Dừa-ốm. Nhịp 7: VO và phụ đề đều "Trong hệ thống, cái bàn ấy là load balancer". Không sót chữ "Dừa" nào trong video, phụ đề, VO; chỉ còn trong cast.js/storyboard.md (xem lỗi minor).
- [x] Đồng bộ cảnh ốm Quýt: chữ "QUÝT ỐM" và hình Quýt nằm hiện từ ~20s (VO "Rồi Quýt ốm" bắt đầu 18.72, câu hình in sau ~1s); "Thư nằm im ba ngày" 21.7-23.1 trùng hình chồng thư. Ô xám/✗ trong B10 xuất hiện sau chip "health check" (~54s), trùng "Bỏ qua người ốm". Đạt.
- [~] Giọng TTS: không nghe được. Đối chiếu `pronunciation.tsv`: load balancer, round robin, least connections, health check, request, server đều "ok". Người làm xác nhận đã nghe VO nhịp 5/7 tạo lại và thấy ổn. Cần nghe lại 1 lần: "Một người" (B1), "tự dò" (B12), "Quýt" (B5), nhịp ngắt ở dấu "—".
- [~] Mô tả: chưa có `publish.md`. Đuôi video có dòng hư cấu + TTS ở dạng rút gọn.
- [x] Nhãn: không câu FACT nào bị bóp méo (B8 "có thể lệch tải", B9 "ít kết nối nhất" đúng nguồn; B11 "bản dự phòng" giữ; B12 "thường không nói được"). B13 là OPINION kỹ thuật của series, nằm trong cartouche. Không có EXPERIENCE.
- [x] PII/nhạy cảm: không thấy ở frame nào (hình vẽ bằng mã, không terminal/tab/ảnh thật). Không tên công ty/sản phẩm.

**Kỹ thuật**
- [x] 1080x1920, H.264/AAC, 83.9s (trong 30-90s), -14.0 LUFS, -1.1 dBTP, không clip. FPS 24 (ngoại lệ Lemo).
- [~] Nhạc không lấn lời: không đo được từng stem; mix tổng đạt LUFS, nhạc thiết kế thấp hơn VO ~8 dB. Cần người nghe (người làm đã nghe).

**Khả năng xem**
- [x] Safe zone: plaque tiêu đề bắt đầu y~260 (>=250); phụ đề đáy y~1460, B14 (3 dòng) hộp y 1248-1461, x 152-847, đều < 1470 và trong 60-900; cartouche B13 y~1150-1320, x trong 100-900; sơ đồ B7-B12 trong lề. Phụ đề 3 dòng B14 đủ chỗ, không chồng nhãn.
- [~] Cỡ chữ: tiêu đề plaque dài co nhỏ (vẫn đọc rõ), phụ đề/nhãn 44px; không đo từng plaque.
- [x] Thời gian đọc: phụ đề >= 1.41s; plaque giữ suốt nhịp; ngoại lệ ở lỗi minor (cartouche B13, đuôi).
- [x] Hook: 0.5-3s có Cam ngập thư + bốn người ngồi quạt + plaque "5 NGƯỜI ĐƯA TIN / 1 người ngập thư", hiểu được khi tắt tiếng.
- [x] Nhấp nháy: không chớp; bước nhảy luma lớn nhất ~20/255 ở lật giấy 34.0s (xem info).

## Không kiểm được
- Nghe TTS và cân bằng nhạc/lời bằng tai (dựa vào xác nhận của người làm; chỉ có ASR words.json lệch như tập 1).
- Chuyển động/độ mượt 24 fps, hiệu ứng in mực trên thiết bị thật; hiển thị trong UI Facebook/TikTok/YouTube (safe zone chỉ đo theo quy ước nội bộ).
- Khai báo AI từng nền tảng, license TTS (còn mở), `publish.md` — thuộc publisher-prep/người quyết.

---

# QA lần 2 — bản v3.1

- **File kiểm:** exports/2026-002-ds02-nam-nguoi-dua-tin.vi.all.mp4 (v3.1) · captions/ds02.vi.srt
- **Ngày:** 2026-10-26
- **Kết quả:** passed (0 blocker, 0 major, 3 minor còn lại, 2 info mới). Cả 3 lỗi sửa đã hết.

## Spec
- 1080x1920, yuv420p, H.264 + AAC 48 kHz stereo, **24 fps** (ngoại lệ Lemo, chưa xác nhận nền tảng). 2040 frame, 85.000s (audio = video), trong 30-90s.
- -14.0 LUFS, LRA 3.7, true peak -1.1 dBTP, không clip. Im lặng chỉ từ 83.24 (đuôi). Luma trung bình thấp nhất ~153/255 (không frame đen). Bước nhảy luma lớn nhất 17.6/255 ở 34.04 (lật giấy), không chớp.

## Xác nhận 3 lỗi sửa
| Lỗi | Kết quả |
|---|---|
| B9 mũi tên | **Hết.** Mũi tên chỉ ô thứ 2 (thấp nhất) từ 46.6 đến hết nhịp; ở 46.40 chưa vẽ. Không còn nhảy sang ô cao nhất hay quét ô khác (kiểm các mốc 46.4/46.6/47/47.5/48/49/50/51/52). |
| Đuôi disclaimer | **Hết.** Ấn đỏ + 2 dòng "Làng Đình Sinh là làng hư cấu. / Giọng đọc được tạo bằng TTS." có mặt ở 80.7, 82.0, 84.9 (~4.3s), nền giấy sạch, trong safe zone. |
| B13 cartouche dòng 2 | **Hết.** Dòng 2 "Phải chia việc cho đều." hiện đủ ở 75.5-76.5 (~1.2s+). |

## Chỗ chồng cartouche / chuyển nhịp 14 (~76.55-76.75)
Cartouche mờ dần ~0.2s trong lúc cảnh trượt sang nhịp 14; ở 76.65 còn bóng chữ mờ chồng lên nền cảnh mới (ngõ + nhà đỏ). Chữ đã nhạt, không chồng lên phụ đề hay nhãn khác, không chớp. Đánh giá: **info, chấp nhận**, không ảnh hưởng đọc. Phụ đề SRT nhịp 14 bắt đầu 76.78, cartouche đã tắt.

## Hồi quy
- Phụ đề SRT: 31 mẩu, mốc nhịp 14 = 76.78, mẩu cuối kết thúc 80.12 (đuôi bắt đầu sau); nội dung không đổi so với lần 1 (đã khớp script v3). Phụ đề cháy khớp SRT ở các frame lấy (B9, B13, B14).
- Không sót Dừa-ốm: chữ/hình trong video và SRT không còn; "Dừa" chỉ còn là nhân vật (ô thứ 2) trong storyboard và chú thích code.
- Safe zone: phụ đề B14 đáy, cartouche, plaque, đuôi đều trong vùng; không đổi.
- Khung 0: vẫn chưa có chữ hook (minor 4 còn).
- Storyboard (minor 5): dòng 89/128 nay mô tả đúng v3 (Dừa ô thứ hai thấp nhất, Quýt ô giữa), có ghi v3 changelog, **đã sửa**. Tuy nhiên dòng 128 mô tả "mũi tên đã chỉ ô đó từ 46.40" khớp video. Còn lệch nhỏ: storyboard B9 ghi "≈50.32 mũi tên nhảy tới cột thấp nhất" (cũ) so với video; không chặn.

## Lỗi còn lại
| Timestamp | Mô tả | Mức độ |
|---|---|---|
| 00:00.0 | Khung đầu chưa có chữ hook (bìa kém nếu lấy khung 0). | minor |
| FPS | 24 fps, chưa xác nhận nền tảng. | minor |
| storyboard B9 | Mô tả ≈50.32 mũi tên "nhảy tới" cột thấp nhất cũ so với video đã sửa. | minor (tài liệu) |
| 76.65 | Bóng cartouche mờ ~0.2s chồng lúc chuyển. | info |
| Nhạc/đuôi dời | Chưa ai nghe nhạc và đuôi mới (80.62-85.00); tôi chỉ đo được mix tổng -14 LUFS, không clip. Cần người nghe 1 lần. | info |

Vẫn còn: TTS license mở (chặn publish), publish.md chưa có, không nghe được TTS (dựa vào xác nhận người làm về v3).
