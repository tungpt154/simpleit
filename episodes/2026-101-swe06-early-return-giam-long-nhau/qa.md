# QA · SWE-06

- **Bản kiểm tra** `exports/2026-101-swe06-early-return-giam-long-nhau.vi.all.mp4`
- **Ngày** 2026-12-07
- **Người kiểm** QA độc lập
- **Kết quả** passed. Bản mở rộng 85 giây có ghi chú minor từ nhận dạng giọng nói.

## Hình và nội dung

- Hook đọc được trong 3 giây đầu khi tắt tiếng. Khung đầu và ảnh bìa có nhãn “Ví dụ giả định” và nêu tình huống lớp còn chỗ nhưng đã đóng đăng ký. Các nhận định mang tính kinh nghiệm giữ “Theo mình”.
- Hai đoạn mã hiển thị khớp các hàm `nested` và `guarded` trong AST của `research/code/demo.py` và giữ nguyên thụt lề. Chạy lại 6 ca trong `verify.py` cho kết quả khớp `output.txt` và 4 ca đưa lên hình. Lớp mở cho `FULL` hoặc `OK` theo số chỗ. Lớp đóng cho `CLOSED` kể cả khi lớp hết chỗ.
- Cảnh 7–9 nêu đủ năm lợi ích và gắn chúng với ví dụ. Điều kiện cùng cấp giảm tầng lồng, kết quả đặt gần điều kiện giúp đọc dễ hơn, dễ lần theo luồng xử lý, dễ sửa hoặc thêm điều kiện dừng khi giữ đúng thứ tự ưu tiên, và nhánh lớp đã đóng bỏ qua việc kiểm tra số chỗ.
- Cảnh 10–12 nêu khi nên trả về sớm và khi cần cân nhắc. Có các tình huống đầu vào sai, thiếu quyền, trạng thái chưa cho phép, trường hợp biên có kết quả riêng và nhiều điều kiện dừng. Cảnh cuối nội dung nhắc về nhiều điểm trả về rải rác và việc giải phóng tài nguyên trên mọi lối thoát, với `with` hoặc `try…finally` trong Python.
- Hai file SRT giống nhau và khớp timeline cùng lời đọc. Có 38 cue, dài từ 1,80 giây, tối đa 2 dòng và 34 ký tự mỗi dòng. 37 cue nội dung được ghi vào hình. CTA có thẻ riêng và nằm trong SRT. Outro hiện “Giọng đọc tạo bằng TTS (AI)”. Giữ câu này trong mô tả đăng bài.
- Đã xem ảnh trích mỗi giây, các trạng thái nhấn chữ và điều kiện ở độ phân giải 1080×1920, cùng các khung trước và sau chuyển cảnh của phần mở rộng. Kiểm bố cục trên cả 2.040 frame báo lệch tâm tối đa 0 px so với x=540. Chữ và phụ đề nằm trong vùng an toàn nội bộ. Các khung đối chiếu không có chồng nội dung ngoài chủ ý hoặc nhấp nháy mạnh.

## Kỹ thuật bản xuất

- MP4 1080×1920, dọc 9:16, 24 fps theo Lemo Opuscar, 13 cảnh, 2.040 frame và 85,00 giây. H.264 BT.709 yuv420p và AAC stereo 48 kHz. −14,2 LUFS tích hợp, LRA 2,2 LU và true peak −1,5 dBTP. Blackdetect không báo đoạn đen.
- Lời đọc cao hơn hiệu ứng 25,75–32,71 dB RMS theo từng nhịp trước master. Đã đối chiếu 8 điểm nhấn âm thanh với timeline và xác nhận có 13 âm chuyển cảnh. So PCM giải mã AAC với mix tại 13 điểm vào nhịp cho độ trễ đo được 0 mẫu.

## Ghi chú phát âm

Whisper nhận đúng “đã đóng đăng ký” và “ví dụ giả định” ở hook trong lần kiểm trước. Đối chiếu cảnh 1–6 theo bản trước do giữ nguyên các take và mốc dựng. Với phần mở rộng, cảnh 10, 11 và outro khớp lời đọc. Các sai khác dưới đây được xếp minor vì phụ đề và chữ trên hình vẫn truyền tải đúng nội dung.

| Mốc gần đúng | Cụm cần nghe | ASR trên bản xuất |
|---|---|---|
| 00:02,10 | hàm trả lời gì | Ghi “ham”. |
| 00:07,88 | đọc tới nhánh | Ghi “đọc tờ nhánh”. |
| 00:19,18 | trả kết quả hết chỗ | Ghi “chả kết quả hết chỗ”. |
| 00:27,26 và 00:28,44 | vẫn báo | Ghi “vân báo”. |
| 00:37,05 | ví dụ | Ghi “ý dụ”. |
| 00:44,90–00:47,76 | tầng lồng, luồng, sửa, dừng | Ghi “tăng lông”, “luôn”, “xửa”, “rừng”. |
| 00:57,24 | hàm bỏ qua | Ghi “ham bỏ qua”. |
| 01:13,29–01:18,87 | quá nhiều, rải rác, tài nguyên | Ghi “qua nhiều”, “giải giác”, “tay nguyên”. |

Môi trường QA không có chế độ nghe trực tiếp. Kiểm tra âm thanh dựa trên nhận dạng giọng nói, đo tín hiệu và đối chiếu phụ đề. Các mốc trong bảng hỗ trợ nghe lại trên thiết bị phát.

---

# Bản circuit-board (v2, dựng lại 2026-12-08)

- **Bản kiểm tra** `exports/2026-101-swe06-early-return-giam-long-nhau.vi.all.mp4` (bản circuit-board; bản dark-keynote ở mục trên và `exports-dark-keynote-v1/` chỉ để đối chiếu)
- **Người kiểm** QA độc lập, 2026-12-08
- **Kết quả** **passed**, không có lỗi major. Có 6 ghi chú minor (bảng dưới) và 3 việc con người cần nghe/xem trước khi đăng.

## Kỹ thuật (tự đo bằng ffprobe và ffmpeg)

| Mục | Đo được | Đánh giá |
|---|---|---|
| Khung, fps, codec | 1080×1920, 30 fps (2550 frame), H.264 High yuv420p BT.709, AAC LC 48 kHz stereo | Đạt (docs/04) |
| Độ dài | 85,000 s (video và audio) | Đạt |
| Loudness | −14,1 LUFS tích hợp, LRA 2,1 LU, true peak −2,1 dBTP, 0 mẫu chạm 0 dBFS | Đạt (mục tiêu −14 LUFS, ≤ −1 dBTP). Mức −2,1 dBTP dư địa tốt. |
| Dung lượng | 37,45 MB (video 3,3 Mbps, audio 191 kbps); bản cũ ~6 MB | `docs/04` không nêu giới hạn dung lượng; không có mốc để đối chiếu. Nguyên nhân là hạt nền và bokeh. Minor: nếu nền tảng chậm tải thì giảm bitrate (không ảnh hưởng gate). |
| Đen/nhấp nháy | blackdetect không có đoạn đen; độ sáng trung bình mỗi frame 83,1–94,6, chênh lớn nhất giữa hai frame liền kề 2,96 (không có bước nhảy > 8) | Đạt, không có nhấp nháy mạnh |

## Nội dung

- Chữ, mã, kết quả: đã xem ở 1080×1920 từng nhịp (hook, bản lồng, trả về sớm, hai đường còn lại, đối chiếu, trở lại hook, ba lợi ích, bảo trì, bỏ qua, khi nào dùng, ca cần dừng, cân nhắc, outro). Mã `nested` và `guarded` khớp script/demo đã pass (giữ nguyên thụt lề; `seats <= 0` ở `guarded`, `seats > 0` ở `nested`). Nhãn chân IN, OPENED, SEATS, NOT OPENED, CLOSED, FULL, OK, RETURN khớp tên biến và chuỗi trả về của mã. Chữ mới "Python · with / try...finally" khớp phần fact-check của cảnh 12. Chữ trên hình khớp script/storyboard, không có số liệu hay "nhanh hơn" mới.
- Hook frame 0 (xem trực tiếp, và `exports/poster.jpg`): có đủ nhãn "Ví dụ giả định", "Còn chỗ, nhưng đã đóng", hai đầu vào "Còn chỗ" và "Đã đóng đăng ký", chip "?", "Kết quả nào?", phụ đề "Lớp còn chỗ, nhưng đã đóng đăng ký.". Không cận cảnh cắt thông tin, đọc được khi tắt tiếng. Cờ "Ví dụ giả định" nằm ở khối tiêu đề, chữ nhỏ và xám nhạt (minor, xem M6). Ảnh bìa là hook không phụ đề, đạt.
- Nhãn opinion: "Theo mình" còn trong phụ đề cue 24 (00:48,62) và cue 29 (00:59,26) và trong VO theo script; cảnh 11–12 giữ cụm "Hãy kiểm…", "có thể làm luồng khó theo dõi" đúng script. Không thấy khẳng định mới.
- SRT: `exports/subtitles_vi.srt` và `captions/subtitles_vi.srt` giống nhau (diff trống), 38 cue. Phụ đề trên hình khớp từng cue SRT ở các frame đã xem (kể cả 2 dòng, ngắt dòng đúng cue). Số viết bằng chữ số trên hình. Không có chip mã tập (đã quét cả 85 frame mỗi giây).
- Outro (84 s): "Follow kênh và ấn thích / để không bỏ lỡ video mới!" + "Giọng đọc tạo bằng TTS (AI)". Khớp câu outro cố định và nhãn TTS. `publish.md` có dòng TTS ở cả ba nền tảng và nêu ví dụ giả định; không có dòng "làng hư cấu" vì không phải series Đình Sinh. Lưu ý `publish.md` còn ghi **24 fps, −14,2 LUFS, −1,5 dBTP** của bản cũ: cần sửa thành 30 fps, −14,1 LUFS, −2,1 dBTP (minor, không phải lỗi video).
- Nhạy cảm/PII: không có tên người, công ty, credential, terminal hay tab trình duyệt nào trên mọi frame đã xem.
- License: `assets/LICENSES.md` và `video/CREDITS` giống nhau (Inter OFL, JetBrains Mono OFL, VieNeu-TTS Apache-2.0, engine circuit-board của Lemo-Opuscar, âm tổng hợp bằng mã). `video/fonts/` có OFL-inter.txt và OFL-jetbrainsmono.txt. Khớp. Không phát hiện asset ngoài chưa ghi. Điều kiện giấy phép của thư viện Lemo-Opuscar là "xem LICENSE" chưa được chép vào bảng: con người xác nhận khi đăng.

## Khả năng xem và bố cục

- **Tâm x=540 (đo trên MP4 xuất, 85 frame, mỗi giây một frame, ink bbox theo vùng):** khung tiêu đề tâm 539,5 ở 78/78 frame có khung; tấm phụ đề tâm 539,5 (186–893) ở mọi frame có phụ đề (trừ frame chuyển cảnh/fade); chữ phụ đề tâm 538,5–540,0 (trung bình 539,4) ở 75 frame; outro: thẻ CTA 208–872, tâm 540. Nhóm hình chính: mạch `guarded` 195–885 (540), ba thẻ danh sách 219–861 (540), thẻ bảo trì và cân nhắc đều 540; mạch `nested` 180–897 (538,5); trang đối chiếu 187–897 (542) (xem M3). Trục dây dẫn dưới phụ đề ở x=540. Sai số ≤ 1 px với khối chữ; một số sơ đồ lệch 2–6 px do hình học mạch (trục mạch guard ở x≈546, không phải khối chữ). Các frame khác trên 3 px mà script đo báo là do vignette/bokeh nền, đã xem lại bằng mắt.
- **Safe zone:** chữ nằm trong x 180–900 (CLOSED lên tới 897, ký hiệu tiếp đất 177–217 chạm mép trái 180 ở cảnh 12, minor); phụ đề y 1316–1436 (≥ 1310); đáy cửa sổ mã 1272 (≤ 1290); không có chữ ở y ≥ 1470.
- **Chữ chồng nhau:** không có chữ đè chữ. Các chỗ sát nhau ghi ở bảng minor.
- **Whip ~11,0–11,3 s (xem 15 frame/s từ 10,5 s, và 10 frame/s các đoạn 17,5 s, 29,7 s):** lớp chữ mờ trước, lớp mạch bị kéo mờ theo chiều dọc, không có frame đen hay khoảng trống: dây dẫn trục x=540 luôn có trên khung, trang mới hiện ra với tiêu đề fade-in. Có 2 frame mờ có khối tối nhoè (đúng hiệu ứng blur), không đọc nội dung nào. Phụ đề cũ vẫn còn trong lúc whip rồi đổi cue sau; đạt.
- **Chuyển 3→4 (17,78 s):** cùng trang, chữ dưới và mã mờ ra rồi vào lại, mạch giữ nguyên, khoảng 0,3 s chỉ còn mạch và phụ đề; không chồng, không giật. Đạt.
- **Chuyển 5→6 (29,90 s):** tiêu đề "Cùng kết quả" mờ ra, hàng nhãn mờ, hiện "Kiểm tra đóng trước" cùng bốn ô; 2 frame có tiêu đề cũ mờ còn trên khung trong khi phụ đề đã đổi sang "Quay lại câu đầu" (lệch 0,2 s). Không chồng chữ. Đạt.
- **Hết chỗ / OK / dải "Dễ đọc" (điểm producer báo):** đo bằng đếm điểm sáng theo từng 0,1 s, thấy dải "Dễ đọc: điều kiện cạnh kết quả" ở 39,4–41,0 s (1,6 s), dải kế tiếp "Nhánh hợp lệ nằm cuối hàm" 41,0–44,4 s. Bảng "Hết chỗ" và nhãn "OK" ở hàng "Mở, còn chỗ" đều ≥ 1,3 s ở các frame đã xem. Cả ba ≥ 1,2 s (quy tắc tối thiểu), và nội dung đồng thời có trong VO, phụ đề và mã được nhấn tương ứng, nên xếp **minor** (M4): 6 từ trong 1,6 s là nhanh với người đọc chậm; không mất thông tin vì lời đọc đang nói cùng ý. Không đạt mức 3,1 s mà readcheck đề nghị, nhưng quy tắc cứng là 1,2 s.
- **Camera tĩnh (b):** camera khoá ở mỗi trang, chỉ có whip và đẩy rất nhẹ. Nhịp thay đổi vẫn đủ: bố cục đổi 13 lần, xung sáng chạy, nhãn và dòng mã nhấn mới mỗi 1,5–3 s, sáu trang dùng chung bố cục `guarded`/bảng ba thẻ. Không quá đơn điệu cho 85 s nhưng nửa sau (37–81 s) dùng gần như cùng một khung (tiêu đề, một dải, ba thẻ). Xếp minor (M5), không chặn gate.
- **Font (c):** nhãn chân nét đồng chỉ viết hoa tiếng Anh/ký hiệu; chữ Việt ở Inter, mã JetBrains Mono 38 px, đúng treatment. Dấu tiếng Việt hiển thị đầy đủ, rõ ở mọi frame đã xem. Chấp nhận.

## Âm thanh

- Loudness và peak đạt (bảng trên); không clip.
- **Khoảng lặng #1 (32,0–32,65 s):** đo RMS 100 ms: −35 dB ở 32,1–32,5 s (chỉ còn hum), VO ở −12 dB trước và sau. Đúng thiết kế. Chưa nghe bằng tai.
- **Khoảng lặng #2 (58,15–58,88 s, M2):** **không phải lặng thật.** Theo `words.json` và biên độ, VO đang nói "…kiểm tra số chỗ" tới 58,74 s; chỉ có nhạc và foley bị rút xuống (RMS −15…−28 dB là giọng đọc). Chỉ có một khe VO rất ngắn ~58,8–58,9 s (−33 dB), tức lặng thật ≈ 0,1 s, không phải 0,73 s như storyboard ghi ("Im lặng thật 58,15–58,88 s"). Không lỗi nghe được, nhưng storyboard/treatment ghi sai hoặc cửa sổ lặng đặt lệch ~0,6 s so với biên nhịp 9/10. Đề xuất: sửa ghi chú, hoặc dời cửa sổ về 58,75–59,3 s như treatment. Minor.
- **Không nghe được:** môi trường này không có trình phát/nhận dạng giọng nói (không có whisper), nên tôi **không nghe** VO, nhịp ngắt câu, phát âm "early return", "guard", "with", "try…finally" hay chất lượng nhạc/foley. Chỉ đo số. Phát âm đã được ASR kiểm ở bản trước (xem mục trên); VO giữ nguyên bản đó. **Con người phải nghe toàn bộ** trước khi đăng, đặc biệt hai khoảng lặng và độ lấn của nhạc (nhạc/foley theo thiết kế thấp hơn lời 14–18 dB; chưa kiểm bằng tai).

## Danh sách lỗi (mức độ)

| ID | Mức | Thời điểm | Mô tả | Đề xuất |
|---|---|---|---|---|
| M1 | minor | 29,9–36,8 s (cảnh "Kiểm tra đóng trước", cả hai hàng) | Hai nhãn "CLOSED CLOSED" cách nhau 13 px (khe giữa chữ ~8 px), đọc liền như một từ. Không chạm nhưng sát. Tương tự "Có thể đăng ký" cách nhãn FULL ~15–18 px (20–24 s). | Tăng khoảng cách cột Trước/Sau hoặc cỡ nhãn nhỏ lại |
| M2 | minor | 58,15–58,88 s | Khoảng lặng #2 không lặng thật (VO đang nói); ghi chú storyboard sai. | Sửa ghi chú hoặc dời cửa sổ |
| M3 | minor | 24,2–36,8 s | Hai trang đối chiếu để trống y ≈ 830–1300 (khoảng 13 s, 15% thời lượng), bố cục dồn lên trên, tâm nhóm 542. | Dịch hàng xuống/giãn hàng cho cân đối |
| M4 | minor | 19–20,3 s (bảng "Hết chỗ"), 28,5–29,9 s (nhãn OK), 39,4–41,0 s (dải "Dễ đọc") | Thời gian hiện ngắn (1,3 / 1,3 / 1,6 s) nhưng ≥ 1,2 s và VO đang đọc cùng nội dung. | Kéo dài nếu còn chỗ trong nhịp |
| M5 | minor | 37–81 s | Nửa sau lặp bố cục, camera tĩnh (chỉ whip). | Không bắt buộc; ghi nhận cho tập sau |
| M6 | minor | 0–4,7 s | Nhãn "Ví dụ giả định" cỡ nhỏ, xám nhạt (đọc được ở 1080 px nhưng yếu hơn tiêu đề). Ảnh xem trên điện thoại nên kiểm lại. | Tăng độ tương phản nếu muốn nổi bật hơn |
| M7 | minor | 73–81 s (cảnh 12) | Ký hiệu tiếp đất ở x 177–217 chạm mép trái vùng chữ (180); dây vòng cách thẻ ~13 px. Dây dẫn mờ nhìn xuyên thẻ outro (84 s) nhưng không đè chữ. | Thu hẹp vòng dây vào trong 180–900 |
| M8 | minor | `publish.md` | Ghi thông số bản cũ: 24 fps, −14,2 LUFS, −1,5 dBTP; còn tham chiếu "captions/subtitles_vi.srt" đúng. | Cập nhật số liệu (không phải lỗi video) |

Không có lỗi major: không có chữ/hình đè nhau ngoài ý đồ, không lệch tâm, không mất thông tin hook, không lộ PII, không có khoảng trống đen ở whip.

## Việc con người còn phải làm

1. Nghe toàn bộ VO và hai chỗ im lặng (32,0–32,65 s, 58,15–58,88 s) trên loa điện thoại, kiểm nhạc không lấn lời và cách đọc "early return", "guard".
2. Xem bản MP4 trên điện thoại (kích thước chữ nhãn chân, chữ "Ví dụ giả định").
3. Sửa `publish.md` (M8) và khai báo nhãn AI/TTS theo từng nền tảng khi đăng; không agent nào tự đăng.
