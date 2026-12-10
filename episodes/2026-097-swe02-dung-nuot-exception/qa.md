# QA · SWE-02

- **Bản kiểm tra:** `exports/2026-097-swe02-dung-nuot-exception.vi.all.mp4`
- **Ngày:** 2026-12-07
- **Người kiểm:** QA độc lập
- **Kết quả:** passed · 0 blocker, 0 major. Ghi chú minor về phát âm ở cuối.

## Hình và nội dung

- Hook hiện từ frame đầu với cả thông báo “Đã xuất báo cáo” và trạng thái “Tệp chưa được tạo”. Thấy rõ nhãn “Ví dụ giả định” ở hook và cảnh lỗi ghi.
- Hai đoạn Python khớp với hàm `export_bad` và `export_fixed` trong AST của `research/code/demo.py`, bao gồm thụt lề. Điểm sáng lần lượt chỉ thao tác ghi, `pass` và `print`. Cảnh sửa ghi rõ “Trích kết quả” trước khi hiện ngoại lệ. Lần chạy thành công tạo tệp trước khi báo xong.
- Bản MP4 có phụ đề trong hình. Hai bản SRT trong `exports/` và `captions/` giống nhau và khớp 21 cue của timeline. Chữ khớp lời đọc đã duyệt sau khi chuẩn hóa xuống dòng. Mỗi cue tối đa 2 dòng, tối đa 35 ký tự mỗi dòng. CTA cuối hiện dưới dạng thẻ và có trong SRT.
- Đã xem các cảnh ở độ phân giải 1080×1920, ảnh mẫu mỗi giây và dải ảnh quanh các điểm chuyển cảnh. Khung tiêu đề, cụm hình, phụ đề và outro căn trục x=540. Kiểm bố cục từng frame báo lệch tâm tối đa 0 px và không phát hiện chữ đè nhau hoặc vượt vùng an toàn. Chuyển cảnh không có nháy mạnh.
- Cảnh cuối và mô tả nháp trong storyboard có “Giọng đọc tạo bằng TTS (AI)”. Không có ý kiến cá nhân, trải nghiệm thực tế hay dữ liệu nhận diện. Ảnh bìa lấy cảnh mở đầu, không mất phần chữ chính.

## Thông số bản xuất

- 1080×1920, 9:16, 24 fps theo Lemo Opuscar, 1.249 frame, 52,04 giây. H.264 BT.709 yuv420p và AAC stereo 48 kHz. Âm lượng −14,1 LUFS tích hợp, true peak −1,5 dBTP. Blackdetect không báo đoạn đen.
- Chữ nằm trong biên nội bộ của repo. Preview ngay trên từng nền tảng vẫn là bước kiểm tra trước khi đăng.
- Tiếng hiệu ứng tổng hợp bằng mã của tập. Đo stem trước khi master, lời đọc hơn hiệu ứng tối thiểu 26,6 dB RMS trên mỗi nhịp. Bản xuất không vượt giới hạn true peak. Đối chiếu PCM giải mã từ MP4 với bản mix tại 6 mốc từ đầu đến outro cho độ trễ 0 mẫu tại từng mốc.

## Ghi chú phát âm

Whisper trên cả 8 nhịp của bản MP4 nhận được “Python” và “truyền lên”. Từ lệch có thể đến từ giọng đọc hoặc nhận dạng. Các vị trí nên nghe lại được xếp minor vì phụ đề và hình nói rõ nội dung:

| Mốc | Cụm cần nghe | Tín hiệu kiểm tra |
|---|---|---|
| 00:04,34 | Python | ASR nhận đúng. Đối chiếu cách phát âm tiếng Anh khi nghe. |
| 00:06,18 và 00:08,16 | một tệp báo cáo, mô phỏng | ASR trên bản MP4 ghi “tệ” ở vị trí “tệp” đầu nhịp. Căn từ trên VO gốc nhận đúng “tệp” nhưng có lần nhận “phỏng” thành “phòng”. |
| 00:27,96 | tự sửa quyền ghi | ASR trên bản MP4 ghi “sở”. ASR trên VO gốc của cùng take mới nhận “sửa”. |
| 00:35,56 | ghi được tệp | ASR trên VO gốc và MP4 đều ghi “tẹp”. Phụ đề và tiêu đề hiển thị “tệp”. |

Môi trường kiểm tra không phát âm thanh trực tiếp cho reviewer. Đối chiếu lời đọc dựa trên nhận dạng giọng, đo tín hiệu và phụ đề. Khi nghe lại trước lúc đăng, dùng các mốc trong bảng.

---

# Bản telestrator (dựng lại, QA 2026-12-08)

- **Bản kiểm tra:** `exports/2026-097-swe02-dung-nuot-exception.vi.all.mp4` (style Sports Telestrator của Lemo-Opuscar). Mục phía trên là của bản dark-keynote v1, giữ nguyên để đối chiếu, không áp dụng cho bản này.
- **Người kiểm:** QA độc lập, tự đo trên MP4 xuất, không dựa báo cáo producer.
- **Kết quả: FAILED** · 0 blocker, **2 major**, 7 minor. Hai major đều sửa nhỏ (một cụm chữ ở cảnh tua, một dòng credit); nội dung kỹ thuật và hình đều ổn.

## Lỗi

| # | Mức | Mốc | Lỗi | Đề xuất |
|---|---|---|---|---|
| M1 | **major** | 4,33–5,20 (cảnh tua; ~26 frame) | Mũi tên ◀ thứ hai của "◀◀ TUA LẠI" đè lên nét trái chữ "T", chữ đọc thành "◀◀UA LẠI". Xem ở 4,5 s và 4,7 s, cỡ gốc, cách cắt vùng x 250–900, y 960–1180. Chồng icon–chữ ngoài ý đồ. | Thêm khoảng hở ≥ 16 px giữa biểu tượng và chữ (hoặc thu nhỏ biểu tượng). |
| M2 | **major** | Publish (không phải hình) | Mẫu trống MuldjordKit là CC BY 4.0, cần ghi công. `video/CREDITS` và `assets/LICENSES.md` có, nhưng `publish.md` không có dòng credit nào (grep "Muldjord/CC BY/nhạc" không ra), và video không hiện credit. Ghi chú: CREDITS ghi "Không sửa mẫu gốc; đã chỉnh cao độ/âm lượng khi phối", CC BY 4.0 yêu cầu nêu có chỉnh sửa. | Thêm vào mô tả cả 3 nền tảng: `Nhạc nền: mẫu trống "MuldjordKit" của Lars Muldjord (drumgizmo.org), CC BY 4.0, có chỉnh cao độ/âm lượng.` Sửa lại câu trong CREDITS. |
| m1 | minor | `publish.md` | Thông số lỗi thời: ghi 24 fps, 52,04 s, −1,5 dBTP. Bản này 30 fps, 52,07 s, −14,1 LUFS, −2,2 dBTP. Chú ý "chú nghe lại" vẫn đúng. | publisher-prep cập nhật. |
| m2 | minor | 31,9–32,3 | Tia lửa của lỗi lơ bay qua `write_report()` và chữ "báo" của dòng `print`, che chữ ~0,2 s. | Chấp nhận, hoặc lùi hiệu ứng ra ngoài vùng code. |
| m3 | minor | 9,17–10,47 | Nhãn "PermissionError / Không có quyền ghi" đáy y≈1168, cách thanh tỉ số (y 1182) 14 px: gần chạm nhưng không đè. Cũng gần với nhãn "Tệp chưa được tạo" ở 10,9–11,8. | Chừa ≥ 24 px nếu sửa lại. |
| m4 | minor | 0,8–4,13 | Hook gần như đứng yên 3,3 s (diff khung < 0,15) trong lúc VO đang nói 3 câu; chỉ có vòng vàng 0,5 s và khoanh đỏ 1,6 s. Đủ thông tin nhưng là chỗ trống hình duy nhất dài. | Tuỳ chọn: thêm chuyển động nhẹ (nhích máy) ở 2,5–3,9 s. |
| m5 | minor | 45,57–48,07 | Con dấu giữ yên 2,33 s (storyboard ghi ≥ 2,9 s; TREATMENT ghi ≥ 2,5 s). Đủ đọc, nhưng số liệu storyboard sai. | Sửa tài liệu cho khớp. |
| m6 | minor | 43,3–45,2 | Câu "Với việc bắt buộc như ghi báo cáo" hiện hai lần cùng lúc (dòng giữa màn hình và phụ đề). | Chấp nhận (nhịp chốt), hoặc bỏ một. |
| m7 | minor | 8,53 · 12,83 · 15,13 · 33,17 | Chớp trắng đóng băng: độ sáng trung bình nhảy từ ~22 lên ~73 rồi tắt trong ~4 frame; hai lần gold-wipe (19,8 / 26,6 / 48,2) lên ~85. Mỗi lần cách nhau > 2 s, không lặp > 3 lần/giây, không dưới ngưỡng gây khó chịu, nhưng ở màn nền tối nên khá chói. | Giảm cường độ chớp nếu muốn. |

## Nội dung

- **Chữ khớp script:** mọi chuỗi trên hình đối chiếu với `storyboard.md` (bảng chữ) và `fact-check.md` mục Delta (telestrator, passed). Code `export_bad`/`export_fixed` đọc từng ký tự trên frame: khớp (thụt lề, ngoặc, chuỗi "Đã xuất báo cáo"). Kết quả "PermissionError / Không có quyền ghi" (30–34 s) và bảng "Cùng một lần chạy" (1 / 0 / 0) khớp `research/code/output.txt` và `verify.log`. Tỉ số 1–0, 0–0, 0–1, 1–1 đúng theo từng bước. Không có mã tập.
- **Phụ đề:** 21 cue trong `cues.json` trùng 21 cue của `exports/subtitles_vi.srt` và `captions/subtitles_vi.srt` (hai file giống hệt). Chữ trên frame khớp SRT ở mọi cue đã xem (0,5 / 1,9 / 3 / 4,4 / 6,5 / 8,6 / 10,6 / 12,6 / 14 / 15,5 / 17,5 / 18,9 / 20 / 22 / 25 / 27 / 29 / 30,5 / 32 / 33,5 / 35 / 36,5 / 39 / 41 / 43,6 / 44,5 / 46 / 48,6). Mốc từ so với `words.json`: cue chuyển đúng ở chỗ ngắt câu. Chữ số viết bằng số, "Python" và "Follow" giữ chữ Latin.
- **Lời đọc (TTS):** **không nghe được** (môi trường không phát âm thanh, không có Whisper). Giữ nguyên VO đã render ở bản v1; điểm cần người nghe: "Python" (4,34), "tệp báo cáo" (6,18), "mô phỏng" (8,16), "sửa quyền ghi" (28), "ghi được tệp" (35,6). Đọc `pronunciation.tsv`: chỉ có Python (pass trên Whisper-en).
- **Nhãn opinion/experience:** script không có ý kiến cá nhân hay câu chuyện trải nghiệm. "Ví dụ giả định" hiện suốt từ 0 s đến hết cảnh chốt. Không có PII, tên khách hàng, đường dẫn hay terminal thật: toàn bộ là bản ghi dựng bằng code.
- **Mô tả:** `publish.md` có dòng TTS ở cả TikTok, YouTube, Facebook. (Đình Sinh: không áp dụng.) Thiếu credit CC BY, xem M2.

## Kỹ thuật (tự ffprobe/ebur128)

- H.264 High, yuv420p BT.709, **1080×1920, 30/1 fps, 1.562 frame, 52,067 s**; AAC LC stereo 48 kHz, 52,143 s (lệch 76 ms, bình thường). Bitrate ~873 kb/s.
- **−14,1 LUFS tích hợp**, LRA 2,0 LU, **true peak −2,2 dBFS**, max sample −2,2 dB: không clip. Khoảng im thật 47,58–48,27 s (0,69 s, trước outro) và cuối 51,1–52,1 s. Blackdetect 0,2 s: không có đoạn đen.
- Tỉ lệ giọng / nhạc: không tách được stem từ MP4 (mix.wav trong `video/out/` dài 78 s, khác bản xuất nên không dùng làm bằng chứng). Chỉ kết luận được: tổng mức ổn, LRA hẹp, không thấy chỗ nhạc lấn trên dạng sóng. **Cần người nghe** xác nhận nhạc không lấn lời (nhất là các nhát kèn/timpani ở ba lần đóng băng).

## Bố cục và tâm x=540 (đo ink bbox trên 1.562 frame của MP4)

| Phần tử | Cách đo | Kết quả |
|---|---|---|
| Bug "SOI LẠI LẦN CHẠY" + chế độ (y 261–339) | bbox khác nền trên **1.425 frame**, mọi frame có bug | 279–800, tâm **539,5**, không đổi một px suốt phim. 125 frame còn lại là nhịp quét vàng/outro. |
| Thanh tỉ số (rule vàng 1182) | **1.432 frame** | 180–899, tâm **539,5** |
| Phụ đề (chữ trắng, y 1316–1440) | ~1.430 frame | tâm 539–540 ở trạng thái ổn định; ≤ 1,5 px lệch do glyph (vd. 538,5). Ngoại lệ chỉ ở 19,8–19,97 và 26,57–26,67 s (quét vàng che chữ) |
| Hộp phụ đề (rule vàng) | | 180–899 |
| Cụm code (y 470–860) | từng nhịp mẫu | 539,0–539,5 (trước khi thu hàm: 230–849; sau: 208–870; về 220–858). Một số mốc đo ra 550–630 là do vòng vàng/nhãn/đường lỗi lọt vào vùng đo (không phải lệch cụm). |
| Thẻ "Tệp đâu rồi?" | frame hook | 320–760, tâm 540 |
| Thẻ chốt (con dấu) | 46 s | cạnh 1.231–1.778 trên ảnh pair (đã quy đổi): tâm 540 |
| Outro (thẻ CTA) | 48,9–52,07, 48 frame lấy mẫu | chữ x 245–833, tâm **539**; thẻ 180–900; thanh vàng trái làm bbox thô lệch về trái (507,5) nhưng thẻ đối xứng. Không đổi suốt 3,2 s |

- **Ngoại lệ có chủ ý đã ghi:** rung ngang ±13 px lúc tua (4,33–5,2); nhích máy ≤ 4,7 % lúc đóng băng; nghiêng khi làm phẳng (43,3–44,0). Ghi nhận, chấp nhận.
- **Chữ trong x 180–900:** code 206–889, nhãn, bảng và con dấu đều trong 190–905. Chỉ có nét vẽ (khoanh đỏ quanh số 0 ở bảng đến x≈907, đường lỗi lơ ở x≈940–950, tia lửa) vượt 900, đúng ngoại lệ của storyboard.
- **Phụ đề y ≥ 1310:** rule vàng của hộp ở y 1310–1313 (hai dòng) và ~1356 (một dòng), chữ y 1324–1419. Đạt.
- **Đáy các phần tử ≤ 1290:** nội dung thấp nhất là thanh tỉ số (đáy ~1282) và rule vàng 1290–1291; không chữ nào ở y 1296–1308 (kiểm mỗi 3 frame, chỉ 8 frame trùng với nhịp quét vàng). Đạt.
- **Không đè chữ:** đã xem ở cỡ ≥ 1.080 px chiều ngang mọi nhịp (28 mốc, xem thêm các frame chuyển cảnh). Duy nhất M1 và m2 (xem trên). Nhãn "Ghi báo cáo" / "Bắt lỗi ở đây" / "Lỗi bị bỏ qua" / "Tệp đã được tạo" nằm trong băng y 1090–1165, không chạm hộp kết quả (đáy ~1000) hay thanh tỉ số.

## Khả năng xem và hồ sơ từng nhịp

- **Hook (0–3 s):** đạt. Frame đầu đủ: tiêu đề, code `export_bad` (đủ 6 dòng, không bị cắt), hộp kết quả "Đã xuất báo cáo", thẻ "Tệp đâu rồi?" + "Tệp chưa được tạo", tỉ số 1–0, nhãn "Ví dụ giả định", phụ đề. Hiểu được khi tắt tiếng. Vòng vàng từ 0,5 s.
- **Tua ngược (4,33–5,2):** hoạt động, vạch nhiễu, F200 → F078 đếm lùi. Lỗi M1. Kết quả bị xoá, tỉ số về 0–0 là hợp lý.
- **Ba lần đóng băng:** ① 8,53 (lỗi lơ + nhãn) đứng 1,30 s; mảng đỏ "Tệp chưa được tạo" 10,43–11,83 đứng ~0,9–1,4 s. ② 12,83 vòng `except` + "Bắt lỗi ở đây" đứng 1,3 s. ③ 15,13 mảng đỏ trên `pass` + "Lỗi bị bỏ qua" đứng ≥ 1,2 s. Mỗi lần chỉ một phát hiện, một nhãn. Đạt.
- **Con trỏ lao xuống `print` và bộ đếm 0 → 1:** đạt, đồng bộ "thông báo thành công" ở 19,2 s.
- **Bảng "Cùng một lần chạy" (19,87–26,57):** đạt. Hàng 3 xuất hiện ~24,9 s và đứng yên **1,37 s** (25,03–26,40), đủ ngưỡng 1,2 s; hai hàng đầu đứng 2,2 s. Storyboard ghi "giữ ≥ 1,8 s", thực tế bảng đủ cả 3 hàng giữ 1,4 s: đúng mức tối thiểu, ghi nhận.
- **"Chạy lại bản sửa" (26,57–34,63):** đạt. Kết quả 2 dòng "PermissionError / Không có quyền ghi" + nhãn "Trích kết quả" đứng từ ~33,3 đến 34,6 s ≈ 1,3–1,4 s (chuyển động nhỏ trong vùng này < 0,2/255). Đạt ngưỡng. Vòng quanh tên hàm, thu hàm, đường lỗi lơ bay lên ô "Tầng gọi": rõ.
- **Chạy được (34,63–43,23):** "Tệp đã được tạo", tỉ số 0–1 → 1–1, ô "Tầng gọi" sáng + hai dòng chữ. Đạt.
- **Con dấu (45,57–48,07):** "Báo xong sau khi ghi xong" đứng 2,33 s, chữ ≥ 70 px. Đạt (xem m5).
- **Outro (48,3–52,07):** thẻ CTA "Follow kênh và ấn thích / để không bỏ lỡ video mới!" khớp `outro.vi.txt`, kèm "Giọng đọc tạo bằng TTS (AI)". Đạt. Có hai khoảng im thật trước/sau.
- **Poster (`exports/poster.jpg`):** 1080×1920, lấy từ hook không có phụ đề, đủ thông tin chính, tâm đúng. Đạt.
- **Vùng trống khi VO nói:** ngoài hook (m4) không có đoạn > 1,3 s nào đứng im mà chưa có điểm nhấn mới. Không thấy khoảng trống khi VO nói.
- Cuối clip còn lại sạch: không còn chữ ngoài outro, không chữ bị cắt, không watermark.

## Bản quyền và license

- Font: Inter, JetBrains Mono, Barlow Condensed đều SIL OFL 1.1; có file OFL trong `video/fonts/`; khớp `assets/LICENSES.md` và `video/CREDITS`.
- Nhạc: FreePats (CC0), VSCO 2 CE (CC0), VCSL (CC0), MuldjordKit (CC BY 4.0) — khớp giữa LICENSES và CREDITS. Thiếu ghi công ở publish (M2). Foley tổng hợp bằng numpy, không dùng mẫu ngoài. Hình vẽ bằng code, không logo/ảnh bên thứ ba. Không ghi là sản phẩm của LemoLab (đúng). Lời đọc: VieNeu-TTS v3 Turbo, quyền dùng đã xác nhận trong `series/dinh-sinh/voice.md` (không kiểm lại).

## So với bản dark-keynote cũ: nhịp phim và độ hấp dẫn (ý kiến của QA)

- **Tốt hơn rõ rệt.** Bản cũ chủ yếu là các thẻ chạy tuần tự; bản này có cấu trúc "tua từ kết quả ngược về nguyên nhân", ba cú đóng băng khác nhau (lỗi lơ, vòng vàng, mảng đỏ), một "bàn thắng" là bộ đếm 0 → 1 đúng lúc `print` chạy, hai cú chuyển (quét vàng) và lùi máy. Đổi hình mỗi 2–5 s, mỗi lần chỉ một ý. Thanh tỉ số giữ vai trò dẫn dắt từ đầu đến cuối.
- **Hạn chế:** sáu cú chớp/quét sáng khá gần nhau ở 8–20 s; hook đứng im 3,3 s; phần 35–43 s (chạy được → ô Tầng gọi) hơi nhiều chữ nhỏ (dòng 38 px). Không đòi sửa.
- Không phát hiện vi phạm "không clickbait": hook "Tệp đâu rồi?" được nội dung chứng minh bằng chính lần chạy.

## Không xem/nghe được

- **Âm thanh:** không nghe được VO, nhạc, foley; không kiểm được phát âm, nhịp ngắt giọng, nhạc có lấn lời không. Chỉ có số đo LUFS/peak/silence.
- Không có Whisper trong môi trường nên không ASR lại.
- Không xem trên ứng dụng thật (preview UI TikTok/Reels/Shorts). Chỉ kiểm theo safe zone của repo.
- Video chưa được xem ở dạng chuyển động liên tục; kiểm bằng 1.562 frame rời, trong đó ~60 frame xem trực tiếp.

## Điều kiện để chuyển passed

1. Sửa M1 (khoảng hở "◀◀" và chữ "TUA LẠI"), render lại, xem lại 4,3–5,2 s.
2. Sửa M2 (credit CC BY 4.0 trong `publish.md` / mô tả, cập nhật CREDITS) và m1 (thông số trong publish).
3. Người nghe VO ở các mốc phát âm trên.

---

# Lượt 2 (telestrator) — QA độc lập 2026-12-08

- **Bản kiểm tra:** `exports/2026-097-swe02-dung-nuot-exception.vi.all.mp4` (bản đã sửa, 5.633.167 B). Tự đo lại, không dựa báo cáo producer: 1.562 frame trích đủ (PNG), xem ở cỡ gốc hoặc crop.
- **Kết quả: PASSED (có điều kiện ngoài hình)** · 0 blocker, **0 major**, 4 minor còn lại (m6 vẫn còn, m2 còn dư, hai minor mới nhỏ). Điều kiện để publish: người nghe VO; thêm credit CC BY 4.0 vào `publish.md` (không phải lỗi video).
- **Kỹ thuật (đo lại):** H.264, 1080×1920, 30/1 fps, 52,067 s; AAC 48 kHz stereo. **−14,1 LUFS**, LRA 2,0 LU, **true peak −2,2 dBFS** (không đổi so với lượt 1, không clip).

## Bảng cũ → mới

| Mục | Lượt 1 | Lượt 2 (đo trên MP4 mới) | Trạng thái |
|---|---|---|---|
| **M1** TUA LẠI (4,3–5,2 s) | mũi tên ◀ đè nét trái chữ "T" | Ink bbox màu cyan, 25 frame (4,37–5,17 s) chạy ổn định: mũi tên 2 kết thúc x=425, chữ "T" bắt đầu x=470: **hở 44 px**; hai mũi tên cách nhau 12 px; cả cụm 333–748, tâm **540,5** (≤1 px). Xem 10 frame crop cỡ gốc: không chạm. Có 2 frame đầu/cuối cảnh (4,33 và 5,2) đang quét nhiễu, không có chữ. | **Đã sửa** |
| **M2** credit MuldjordKit | CREDITS ghi "không sửa" | `video/CREDITS`: "Có chỉnh sửa: mẫu đã được chuyển cao độ và chỉnh âm lượng khi phối". `assets/LICENSES.md`: "mẫu đã được chuyển cao độ và chỉnh âm lượng". Hai file khớp nhau, đúng CC BY 4.0. `publish.md` **chưa có** dòng credit (grep Muldjord: không ra) và m1 thông số cũ chưa cập nhật: ghi nhận là điều kiện cho bước publish, không phải lỗi video. | **Đã sửa (video)** · publish chờ |
| m2 tia lửa 31,9–32,3 | che chữ "báo" ~0,2 s | Chữ "báo" và `print(...)` **không bị che** ở cả 6 frame xem (31,8–32,3). Tia lửa vẫn nảy ra ngay sau `write_report()` và đè mờ ngoặc ")" ở 31,9–32,1 (~0,2 s); ngoặc vẫn đọc được. | **Gần như sửa**, còn dư minor |
| m3 nhãn PermissionError (9–10,5) | cách thanh tỉ số 14 px | Đáy nhãn y=1155, rule vàng thanh tỉ số y=1182: **hở 26–27 px** (6 frame 9,0–10,5), ≥ 20 px. Cũng có ở 34,0–34,4 (nhãn "Dòng báo thành công…", hở 27 px). | **Đã sửa** |
| m4 hook đứng yên | 3,3 s không chuyển động | Diff khung vùng 400–1100: 0,01–0,45 ở 0,8–1,5 s; **1,5–3,6** ở 2,0–3,5 s; 0,7–2,9 ở 4,0–4,3. Bbox cụm code rộng 785 → 794 px (+1,1 % theo ink, đẩy máy nhẹ, lệch tâm do bbox chứ không do bố cục). Khoảng đứng yên dài nhất ~0,7 s. Hiện được là chuyển động nhẹ, không nhấp nháy. | **Đã sửa** (chuyển động ≈1–2 %, không đo ra chính xác 2,2 %) |
| m5 con dấu | 2,33 s | Còn lại yên từ 45,70 đến 48,07 s = **2,37 s** (≥ 1,2 s). Chữ "Báo xong sau khi ghi xong" ≥ 70 px. | **Đạt** |
| m6 câu "Với việc bắt buộc…" hiện đôi | hiện hai lần | **Vẫn còn.** Từ 44,13 đến 45,33 s dòng giữa màn hình "Với việc bắt buộc như ghi báo cáo" (cao 44 px, tâm 539) hiện cùng lúc phụ đề cue 19 "Với việc bắt buộc / như ghi báo cáo,". | **Chưa sửa** (minor) |
| m7 chớp trắng | nhiều lần | Không đổi, không dưới ngưỡng gây khó chịu. | Ghi nhận |

## Đoạn 43,3–45,3 s: có là vùng trống khi VO nói không?

- Đã đo (diff + ink vùng 420–1100): 43,27–43,77 s code bị làm phẳng/thu lại; **43,83–44,13 s màn hình trống hoàn toàn** (ink = 0, ~0,3 s); **44,13–45,33 s chỉ còn một dòng chữ nhỏ giữa màn hình** (diff = 0, đứng yên ~1,2 s) cộng thanh tỉ số và phụ đề. Nhìn tổng: ~1,5 s màn hình gần như trống trong lúc VO đọc "Với việc bắt buộc như ghi báo cáo," (cue 19).
- **Đánh giá: có thành vùng trống**, nhưng chấp nhận ở mức **minor** vì: (1) vẫn thấy thanh tỉ số 1–1 và phụ đề; (2) đây là nhịp chốt trước con dấu (45,37 chuyển sang con dấu); (3) không có thông tin bị mất. Vi phạm tinh thần "mỗi 2–5 s đổi hình" ở mức nhẹ, và dòng giữa màn hình trùng phụ đề nên không thêm thông tin. **Đề xuất:** bỏ dòng giữa (để chỉ phụ đề) hoặc thay bằng cú gợi ý hình (ví dụ khung "Tầng gọi" nhấp sáng, rút ngắn khoảng trống còn < 1 s) và/hoặc đưa con dấu vào sớm ~0,5 s.

## Tâm x=540 (đo ink bbox trên MP4 xuất)

Số frame đo: **42 frame** cách đều (1 frame/36, 0,63–51,03 s) cho nhóm chính, thêm **49 frame** (1 frame/30) cho rule vàng thanh tỉ số, hộp phụ đề, header, và **~490 frame** (1/3) cho phụ đề. Tổng đo > 40 trên MP4 xuất.

| Phần tử | Kết quả |
|---|---|
| Bug "SOI LẠI LẦN CHẠY" + chế độ (gồm chip **CHẠY BẢN SỬA**, PHÂN TÍCH, ĐANG CHIẾU) | bbox 254–825, tâm **539,5** ở 42/42 frame (trừ 19,8 s đang quét vàng: 536). Bản thân chữ chip nằm trong cụm, chữ cyan 582–799 (tâm 690) là nửa phải của cụm đôi, không canh riêng; cụm đôi canh đúng. |
| Thanh tỉ số (rule vàng) | 180–899, tâm **539,5** ở 49 frame (trừ khung quét vàng 48,3 s). |
| Hộp phụ đề (rule vàng) | 180–899, tâm **539,5** ở mọi frame có phụ đề (trừ 48,3 s quét). |
| Chữ phụ đề trắng | ~490 frame: lệch ≤ 1,5 px (538,5–540,0); ngoại lệ chỉ 19,8 s (555,5) và 26,6 s (315): cả hai là khung quét vàng giữa cảnh. |
| Nhóm **TUA LẠI** | 333–748, tâm **540,5** (đủ 25 frame). |
| Tiêu đề thẻ giữa màn hình (con dấu, "Cùng một lần chạy", dòng 44–45 s) | 232–846 → tâm 539, "Cùng một lần chạy" cũng canh giữa. Xem thêm ở 11 frame hình tổng. |
| Header **KHUNG nnn** · "Trích hàm xuất · export_x" | bbox chữ 199–889, tâm **544,0–544,5**: lệch **+4 px** so với 540 ở cả 37 frame có header. Đây là một dòng trạng thái canh hai đầu trong thanh header, không phải tiêu đề, nhưng vượt ngưỡng 1 px. **Minor mới m8.** Storyboard không ghi ngoại lệ. |
| Outro | không đo lại bbox trên toàn bộ; xem frame 50 s: thẻ CTA canh giữa, "Follow kênh…" đủ, đúng như lượt 1 (tâm 539). |

- **Chữ trong x 180–900:** code và nhãn xem ở các frame mẫu đều nằm trong 190–905. Vòng/đường nét vẽ vượt 900 đúng ngoại lệ đã ghi.
- **Phụ đề y ≥ 1310:** rule vàng của hộp ở y 1310 (hai dòng) trở xuống; chữ 1318–1418. Đạt. Đáy phần tử khác ≤ 1290 (thanh tỉ số đáy ~1285). Đạt.
- **Không đè chữ:** xem cỡ gốc ở M1, 9–10,5 s, 31,8–32,3 s, 43,2–45,2 s, cộng 12 frame tổng ở 6,0 / 8,6 / 12,9 / 15,3 / 17,5 / 20,5 / 25,5 / 28,5 / 34,0 / 38,5 / 41,5 / 46,5 s. Không thấy chữ đè chữ. Ghi: ở 25,5–26,0 s dòng cuối "Thông báo không nhắc đến quyền ghi" cách rule vàng thanh tỉ số 15 px (không chạm; **minor m9**, ngưỡng 20 px lượt trước chỉ áp cho nhãn PermissionError).
- **SRT khớp VO:** `captions/subtitles_vi.srt` giống hệt `exports/subtitles_vi.srt`; 21 cue; cue 19 đúng "Với việc bắt buộc / như ghi báo cáo," và cue 21 outro. Chữ trên frame khớp SRT ở các mốc đã xem (6, 8,6, 12,9, 15,3, 17,5, 25,5, 28,5, 34, 38,5, 41,5, 44–45 s). Mốc cue khớp `words.json` (cue 19 bắt đầu 43,32 s).

## Không nghe/xem được

- **Âm thanh:** vẫn **không nghe được** VO, nhạc, foley. `words.json` ghi "heard" = "mô phòng" thay vì "mô phỏng" ở beat 2 (8,16 s) (ASR của lượt render trước, có thể chỉ là sai ASR): **cần người nghe** "mô phỏng", "Python", "tệp báo cáo", "sửa quyền ghi". Tỉ lệ nhạc/lời không kiểm được.
- Không xem ở dạng chuyển động liên tục hay trong ứng dụng thật; kiểm bằng frame rời (đủ 1.562 frame cho đo, ~35 frame xem trực tiếp).
- Không đo lại bbox outro toàn bộ, chỉ xem frame.

## Danh sách lỗi còn lại (lượt 2)

| # | Mức | Mốc | Lỗi |
|---|---|---|---|
| m6 | minor | 44,13–45,33 | Dòng giữa màn hình trùng phụ đề; kèm màn hình gần trống ~1,5 s (43,83–45,33) khi VO đang đọc. |
| m2' | minor | 31,9–32,1 | Tia lửa đè mờ ngoặc ")" của `write_report()` ~0,2 s (chữ vẫn đọc được). |
| m8 | minor | cả phim (header) | Dòng "KHUNG nnn · Trích hàm xuất" lệch tâm +4 px (544 so với 540); không ghi trong storyboard. |
| m9 | minor | 25,5–26,0 | Dòng phụ cuối bảng "Cùng một lần chạy" cách thanh tỉ số 15 px. |

## Điều kiện còn lại

1. Người nghe VO ở các mốc phát âm trên (đặc biệt "mô phỏng").
2. `publish.md`: thêm credit CC BY 4.0 có nêu "có chỉnh cao độ/âm lượng"; cập nhật thông số kỹ thuật (30 fps, 52,07 s, −14,1 LUFS, −2,2 dBTP). Không phải lỗi video.
3. (Tuỳ chọn) xử lý m6/m8/m9.

# Lượt 3 (telestrator) — QA delta độc lập 2026-12-08

Phạm vi: xác nhận m6, m8, m2', m9 sau bản build lại. Tự ffprobe, ebur128, trích lại toàn bộ 1.562 frame từ MP4 và xem trực tiếp các ảnh ghép cỡ gốc.

**Kỹ thuật:** H.264, 1080×1920, 30 fps, 52,067 s; AAC 48 kHz. −14,1 LUFS, LRA 2,0 LU, true peak −2,2 dBFS (không đổi, không clip).

| Mục | Kết quả (đo/xem trên MP4 mới) | Trạng thái |
|---|---|---|
| **m8** header "KHUNG nnn · Trích hàm xuất" | Ink bbox 195–885, tâm **540,0** ở mọi frame có header trong 35 frame lấy mẫu cách 40 frame (0,3–42,97 s): chế độ chiếu, dừng, tua, chạy bản sửa. Các cảnh bảng (≈20–26 s) và con dấu/outro không có header (đúng thiết kế). | **Đã đóng** |
| **TUA LẠI 4,3–5,2 s** | Xem 8 frame cỡ gốc: glyph ◀◀ cạnh "KHUNG nnn" (200→1), đếm lùi, không chồng chữ; chuyển sang ▶ KHUNG 000 ở cuối. | Đạt |
| **m9** bảng 25,5–26,0 | Dòng "Thông báo không nhắc đến quyền ghi" cách rule vàng thanh tỉ số ≈29 px (xem 4 frame), vòng đỏ không chạm chữ. | **Đã đóng** |
| **m2'** tia lửa 31,8–32,3 | 6 frame: chỉ còn vệt tia/hạt nằm trên đường nét đứt cyan, cách `write_report()` rõ; ngoặc ")" không bị che. | **Đã đóng** |
| **m6** 43,3–45,3 | Dòng giữa màn hình đã bỏ (chỉ còn phụ đề cue 19). Ô nét đứt vàng hiện mờ ~43,9 s, rõ dần đến 45,3 s, đúng vị trí và cỡ con dấu rơi 45,57 s (bbox 242–837, tâm 539,5). Màn hình trống thật sự vẫn ~1 s (43,3–44,0 khi code thu lại), sau đó có khung báo hiệu. | **Đóng**, còn ghi chú dưới |

**Ghi chú m6 (ý kiến QA):** ô nét đứt đủ báo hiệu "sắp có thứ rơi vào đây" và xoá cảm giác màn hình chết; nhưng nó là khung rỗng, không mang thông tin, trong lúc VO đọc cả câu 1,5 s. Chấp nhận (minor, không chặn); nếu muốn tốt hơn thì thêm chuyển động nhỏ trong ô.

**Tâm x=540 (ink bbox, MP4 xuất):** header 540,0; bug+chip chế độ (SOI LẠI LẦN CHẠY + PHÂN TÍCH/CHẠY BẢN SỬA/ĐANG CHIẾU) 254–825, tâm 539,5 ở 21/21 frame; thanh tỉ số rule vàng 180–899 tâm 539,5 (43 frame); hộp phụ đề 180–899 tâm 539,5; chữ phụ đề 538,5–540 (≤1,5 px); con dấu 242–837 tâm 539,5, chữ con dấu tâm 539; outro thẻ 182–898 tâm 540, chữ 268–811 tâm 539,5 (vạch vàng trái nằm trong thẻ).

**Xem rải toàn phim:** frame 0, 1,3, 10, 16, 29, 36, 49,6, 51,8 s và các ảnh ghép: không thấy hỏng, không đè chữ, không lỗi mới do thay đổi. Chữ "Đã xuất báo c" ở một frame là typewriter đang chạy, không phải lỗi.

**Không nghe/xem được:** VO, nhạc, foley không nghe được; cần người nghe (đặc biệt "mô phỏng", "Python", "tệp báo cáo"). Không xem chuyển động liên tục, chỉ frame rời.

**Kết luận lượt 3:** m6, m8, m2', m9 đã đóng; không có lỗi mới. Phần video: **đạt**. Điều kiện còn lại (không phải lỗi video): (1) người nghe VO; (2) `publish.md` thêm credit CC BY 4.0 MuldjordKit (có chỉnh cao độ/âm lượng) và cập nhật thông số (30 fps, 52,07 s, −14,1 LUFS, −2,2 dBTP). Gate qa đặt `passed` theo phần video; hai điều kiện trên phải xong trước khi publish.
