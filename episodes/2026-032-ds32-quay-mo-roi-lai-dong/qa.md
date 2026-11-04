# QA — 2026-032-ds32-quay-mo-roi-lai-dong

- **File kiểm:** exports/2026-032-ds32-quay-mo-roi-lai-dong.vi.all.mp4 (QA làm mới hoàn toàn 2026-11-04, không dùng kết quả QA cũ)
- **Ngày:** 2026-11-04
- **Kết quả:** pending (không có lỗi blocker/major; còn 2 hạng mục bắt buộc chưa kiểm được vì reviewer không nghe được âm thanh — xem "Chưa kiểm được")

## Spec (ffprobe / ebur128, tự đo)
- Kích thước: 1080×1920 (9:16) · FPS: 24 (ngoại lệ Lemo, docs/04; chưa xác nhận với nền tảng, publish.md đã ghi thử đăng nháp) · Codec: H.264 High yuv420p + AAC-LC 48 kHz stereo · Độ dài: 85.92s (mục tiêu 70–90s: đạt)
- Loudness: −14.0 LUFS integrated, LRA 2.4, true peak −1.7 dBTP (đạt ≤ −1), không clip
- Căn VO: các điểm bắt đầu giọng đọc đo từ audio (3.72, 8.18, 10.71, 16.05, 20.27, 27.93, 33.06, 41.18, 49.3, 56.09 s) khớp `vo.json` và mốc SRT; outro 82.8–85.12s.
- Đếm âm tiết theo lệnh bible §6 trên `script.vi.md`: 321 (≤ 330, khớp header script).

## Lỗi

| Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|
| 00:00.0–00:03.7 và toàn tập (captions/ds32.vi.srt, phụ đề cháy) | Phụ đề ngắt giữa cụm: "…còn quầy / này.", "hết hàng là / đóng", "vẫn / mở", "bị / gạch". Dễ đọc vẫn đủ nhưng nhịp ngắt không tự nhiên, đặc biệt ở hook | khả năng xem | minor |
| SRT dòng 21–22, 27–29 | Nhiều dòng SRT dài 50–59 ký tự (> 42 ký tự/dòng của style guide). Bản cháy trong video tự xuống dòng nên không tràn; chỉ ảnh hưởng khi dùng SRT rời | khả năng xem | minor |
| 00:33–00:41 (nhịp 8) | On-screen script ghi `service registry` = "danh sách chỗ các máy đang chạy"; frame chỉ có nhãn `service registry` (không có định nghĩa tiếng Việt). Phần giải nghĩa chỉ nằm trong lời đọc | nội dung | minor |
| 00:41–00:49 (nhịp 9) | Biểu tượng nhà ds11 ở nhịp 9 (script: "nhà ông Lành ngập nước") hiện là ngôi nhà thường, không có nước; chỉ là hình nhắc nhẹ, không sai kỹ thuật | nội dung | minor |
| 01:14–01:18 (nhịp 14) | Script yêu cầu cartouche đỏ son và con dấu đỏ ở góc; frame 78s là cartouche chữ đen, không thấy con dấu đỏ | nội dung (lệch storyboard) | minor |
| 00:08–00:16 (nhịp 3–4) | "3 quầy", "20 quầy", "cả tháng" hiện trên màn hình dưới dạng số, không có nhãn "minh hoạ/giả định" ngay tại chỗ (script gắn ASSUMPTION; nhãn "Làng hư cấu" chỉ hiện ở đuôi). Không phải số liệu thật, chấp nhận được trong truyện | nội dung | minor |
| Toàn tập | Chữ trong sơ đồ (nhãn `máy`, `registry`, `bên gọi`, `router`) nhỏ hơn 44px ở vài chỗ (ước 36–40px); đọc được khi phóng to bản 1080 nhưng sát ngưỡng trên màn hình điện thoại nhỏ | khả năng xem | minor |

Không có lỗi blocker hoặc major được xác nhận.

## Checklist

**Nội dung**
- [x] Chữ trên màn hình khớp script: đối chiếu 16 frame (1.5, 6, 12, 19, 25, 31, 36, 44, 48, 53, 60, 65, 71, 78, 81, 84s) với bảng on-screen của script v3; thuật ngữ `service discovery`, `service registry`, `self-registration`, `third-party registration`, `heartbeat`, `client-side/server-side discovery`, `health check` viết đúng. Câu hook "Trang ghi vẫn còn quầy này — quầy đã đóng" đúng nguyên văn; teaser "Tập sau: Thư đi qua nhiều tay" khớp outline-s2 hàng 33. Chỉ có các lệch minor nêu trên.
- [x] Không có TTL / "dùng đến ngày…" trên hình trang ghi (khớp ràng buộc M5); không có con số heartbeat; không có từ cấm mùa 2 ("thị trấn", "vùng", "làng bên", mốc dân số) trong `content.json`, SRT, hình.
- [x] Phụ đề khớp lời đọc (so SRT với `vo.json` và script từng nhịp): đúng nội dung, đúng chính tả thuật ngữ, có câu outro "Follow kênh và ấn thích để không bỏ lỡ video mới!" (82.8–85.36s, đúng nguyên văn `outro.vi.txt`), hiện cùng khung "Làng hư cấu / Giọng đọc TTS".
- [ ] Giọng TTS: **chưa kiểm được** (xem dưới).
- [x] Mô tả: `publish.md` có dòng TTS và dòng "làng hư cấu" đúng văn bản `publish-notes.md`; có link nguồn hạng A (NIST SP 800-204, RFC 9664, RFC 9665) ở cả mô tả và caption TikTok; nhắc bật khai báo AI. (Phần publish chưa phải đối tượng gate; chỉ kiểm nội dung.)
- [x] Nhãn opinion/kinh nghiệm: câu kết nhịp 14 là OPINION của series, vẫn đúng kỹ thuật, trình bày như câu kết, không giả làm sự thật; nhịp 13 dùng "có thể" (không nói tuyệt đối), nhịp 12 dùng dạng có nguồn. Chấp nhận.
- [x] PII / nhạy cảm: toàn bộ là hình vẽ hư cấu, không terminal/tab/đường dẫn; không có credential. Ẩn danh hoá: không có câu chuyện kinh nghiệm thật.
- [x] Không có số liệu thiếu nguồn: số duy nhất trên video là "5 xóm", "3 quầy", "20 quầy" (hư cấu, ASSUMPTION trong script/fact-check).
- [x] Code trên màn hình: không có code (script xác nhận); không cần chạy thử.
- [x] License: `assets/LICENSES.md` + `CREDITS.md` liệt kê đàn tranh VCSL CC0, log drum VSCO2CE CC0, SFX tổng hợp bằng mã, font Alfa Slab One + Noto Serif (SIL OFL, file OFL có trong repo), engine Lemo MIT (kèm thông báo MIT), VieNeu TTS. Hạng mục nhạc/SFX khớp `mix.py`. Đủ. (Không xác minh lại giấy phép gốc ngoài tài liệu.)

**Kỹ thuật**
- [x] 1080×1920, H.264/AAC, 85.92s trong 70–90s. FPS 24 là ngoại lệ đã ghi nhận trong docs/04.
- [x] Âm lượng −14.0 LUFS, true peak −1.7 dBTP, không clip. Nhạc: `mix.py` hạ nhạc còn ×0.32 khi có lời (music gain .05, speech .8) và có hai quãng gần lặng (mõ 33.06s, nhịp 14 ở 74.3s). Theo thiết kế thì nhạc không lấn lời; **chưa nghe xác nhận**.

**Khả năng xem**
- [x] Safe zone: tiêu đề bắt đầu y≈280 (≥ 250), phụ đề kết thúc y≈1447 (< 1470 = 1920−450), mép phải chữ ≈ x 880 (< 900), mép trái ≈ x 82 (> 60). Đạt (đo trên frame tự trích).
- [x] Đủ thời gian đọc: mỗi tiêu đề giữ ≥ 2s; phụ đề đổi mỗi 1.5–3.5s, không đoạn nào < 1.2s (`layout-check.json` + SRT: 34 mục, không chồng, tối đa 2 dòng).
- [x] Hook 3 giây đầu: hình Mít trước quầy đóng + chữ "Trang ghi vẫn còn quầy này — quầy đã đóng" tự kể chuyện khi tắt tiếng. Đạt.
- [x] Nhấp nháy: quét chênh lệch độ sáng giữa các frame liên tiếp cho cả video: 0 frame vượt ngưỡng nhảy sáng; quầy "chớp mở/đóng" ở nhịp 4 là ô nhỏ, không gây flash toàn khung. Đạt.

**Mục bắt buộc mùa 2: soát mép nét vẽ (season-2 §2.3)**
Đã trích frame độ phân giải đầy đủ (crop 1000×720) khi hình hiện đủ ở các mốc: 3.0, 7.6, 10.2, 15.6, 19.8, 27.2, 32.2, 40.5, 47.8, 55.5, 61.5, 66.5, 73.5, 78.0, 81.5 s. Mái quầy (3.0, 10.2, 15.6, 19.8, 81.5), khung danh sách, khung sơ đồ, nhân vật, lò: viền đầy đủ, không nét nào bị hở/cụt/xén. Lưu ý duy nhất (không tính là hở): ở quầy đóng (3.0s, 81.5s) có một nét mảnh song song cạnh cột đỏ trái/phải, là độ rung nét của phong cách, không phải thiếu nét. Kết quả: đạt.

## Chưa kiểm được
1. **Nghe TTS (checklist bắt buộc):** reviewer không nghe được âm thanh. `pronunciation.tsv` của tập vẫn để cả 6 thuật ngữ ở trạng thái `ear?` (chưa ai nghe xác nhận): `service discovery`, `service registry`, `registry`, `self-registration`, `client-side`, `server-side`. `vo.json` có `asr_diffs` ở các nhịp 2, 5, 6, 9, 10, 11, 12, 13, 14, 15, đều là chênh ASR nhỏ (vd. nhịp 13 "khác"→"giao", nhịp 2 "làng"→"trang"); bộ ASR dường như yếu nên chưa kết luận lỗi hay không. Cần người nghe toàn bộ VO, đặc biệt nhịp 2, 8–10, 13, rồi cập nhật cột `status` trong `pronunciation.tsv`. Không có công cụ ASR cục bộ (whisper) để nhận dạng lại độc lập.
2. **Nhạc không lấn lời / cảm giác nhịp ngắt:** chỉ xác nhận qua mã mixer và số đo loudness, chưa nghe.
3. Hiển thị thật trên app TikTok / Shorts / Reels (safe zone chỉ đo theo biên nội bộ docs/04).
4. FPS 24 trên từng nền tảng: chưa xác nhận (theo docs/04); nên thử đăng nháp.

## Kết luận
Không còn lỗi blocker/major trên phần có thể kiểm bằng công cụ. Gate giữ `pending` thay vì `passed` vì checklist bắt buộc "nghe hết VO / đối chiếu phát âm" chưa thực hiện được. Sau khi người nghe xác nhận phát âm và nhạc nền, có thể chuyển `passed` (các lỗi minor ở trên được phép đi kèm ghi chú). Reviewer đề xuất (không tự sửa): ngắt phụ đề theo cụm câu, bổ sung định nghĩa `service registry` trên hình nhịp 8 nếu muốn khớp script, đỏ hoá cartouche nhịp 14 hoặc cập nhật storyboard cho khớp.
