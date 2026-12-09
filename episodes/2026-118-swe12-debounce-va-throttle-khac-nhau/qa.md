# QA — SWE-12 debounce và throttle (2026-12-10, QA độc lập)

Kết quả: **PASSED** (0 blocker, 0 major, 7 minor). Phần cần người nghe/xem điện thoại ở cuối. Chưa có `publish.md` nên dòng mô tả TTS chưa kiểm được (xem mục "Chưa kiểm").

## Số đo kỹ thuật (đo trên mp4)
| Mục | Kết quả |
|---|---|
| Video | H.264 High, yuv420p, 1080x1920, 30/1 fps; AAC LC 48 kHz stereo |
| Độ dài | video 71,57 s, audio 71,64 s (lệch 0,08 s, bỏ qua); lời đọc 70,34 s, outro 67,54–70,34 |
| Âm lượng | -14,1 LUFS, LRA 2,2, true peak -1,6 dBFS: không clip |
| srt | `captions/` và `exports/` giống hệt nhau |
| Phụ đề | 27 cue, mọi dòng <= 30 ký tự (kiểm bằng ký tự, không phải byte), <= 2 dòng, số bằng chữ số |
| Frame 0 | hook đủ: badge "Ví dụ giả định", tiêu đề "Debounce: 2 lần · Throttle: 4 lần", hai ô đủ, 15 vạch, 1700/3600 và 0/500/1000/3000, đầy đủ cả hai mép |
| Chip mã tập | không có |
| Badge giả định | thấy ở mọi khung kiểm từ 0 đến 67,5 s, tắt khi vào outro như storyboard (outro có dòng "Mô phỏng giả định, không phải thư viện thật") |
| Cỡ chữ | cao chữ hoa nhỏ nhất đo được 21–22 px (nhãn mono, "MDN", dòng nhỏ outro) tương ứng ~30 px; không có chữ dưới ngưỡng, nhưng sát ngưỡng |
| Vùng an toàn | mọi chữ trong x 180–900, y 250–1440. "3600" ở đáy ô Debounce chạm x=892 (cách mép ô 8 px) |

## Đo tâm x=540 (tâm nét mực)
| Phần tử | Tâm |
|---|---|
| Badge | 539,5 |
| Tiêu đề (hook) | 539,5 |
| Phụ đề dòng 2 | 539,5 |
| Outro: 2 dòng chữ, nhãn TTS, dòng "Mô phỏng…" | 539,5 mỗi dòng |
| **Chữ số đồng hồ "500"** | **538,5 (cả hai ô)** |
Agent dựng báo "538,5" là đúng; storyboard ghi 539 là làm tròn. Lệch 1,5 px so với x=540, vượt ngưỡng 1 px (minor, xem M1). Hộp ô, thẻ, tờ giấy đối xứng quanh 540 (cạnh 180/900).

## Soi chuyển cảnh, ở khung lớn và dải 10 khung/s
- Re-layout 14,1 / 29,2 / 41,1 s: thân ô trống ~0,3–0,4 s, tiêu đề trống 1 khung ở 14,1 s (M2). Không chồng hình.
- Wipe giấy 49,5–49,8 s: tờ giấy quét vào, nội dung ô bị che dần, có khung giữa chừng chữ "Mô…/debou" cắt ngang bởi mép giấy (đúng ý đồ wipe), không rác.
- Crossfade giấy → hai ô 59,6–59,8 s: ~2 khung thấy chữ tờ giấy và chữ số "000/300" chồng nhau (M3).
- Gộp ô 64,8–65,6 s: crossfade qua nền sáng mờ, ổn.
- Nhấp nháy: lật cam 0,6 s, viền flash 0,2 s, nền giấy sáng ~10 s; không có chớp >3 lần/s trên cả khung.
- Chữ nằm trong ô khi mở rộng: không tràn. Thẻ "Ô tìm kiếm"/"Scroll" không chạm vạch (khoảng cách >= 20 px).

## Khớp hình – lời
- Debounce: vạch chạy sáng ở 26,57 s, VO "ở 1700" 26,02–27,0 (ổn); 3600 ở 28,66, VO 28,06.
- Throttle: 0 chạy ở 36,7 s (VO "chạy ngay ở event đầu tiên" 36,4–37,5, trước lời "không" 37,96 khoảng 1,2 s, hợp lý vì nói "ngay ở event đầu tiên"), 500 ở 38,33 (VO 38,3), 1000 ở 38,81 (VO 38,66), 3000 ở 40,98 (VO 40,38). Khớp 500/1000 ~38–40 s đạt.
- Số trên hình khớp script/onscreen: 13, 100, 500, 1200, 1700, 3600, 0/500/1000/3000, "2 lần", "4 lần". Chữ trên màn hình khớp bảng "Chữ trên màn hình" của storyboard và script (nhãn Mô hình đơn giản / leading, trailing / lodash mặc định cả đầu và cuối, MDN, Ví dụ giả định có đủ). Nhãn opinion/experience: script không có; câu "Chọn cái nào là tuỳ…" hiện nguyên văn ở phụ đề, đúng.
- Phụ đề khớp VO từng câu (so với script). Phụ đề luôn viết "debounce", không phải "dee bounce".

## Lỗi
| # | Mức | Mốc | Mô tả | Đề xuất |
|---|---|---|---|---|
| M1 | minor | mọi khung có đồng hồ (hook, 14–60 s) | Chữ số đồng hồ tâm 538,5, lệch 1,5 px so với 540 (ngưỡng 1 px); cả hai ô | dịch +1 đến +1,5 px hoặc ghi dung sai vào storyboard |
| M2 | minor | 14,1 s, 29,2 s, 41,1 s | Lúc re-layout, thân hai ô trống ~0,3–0,4 s (chỉ còn tiêu đề ô), tiêu đề 14,0–14,1 s có 1 khung rỗng; xem lên như chớp | giữ nội dung ô trong lúc co/giãn hoặc cắt ngắn khoảng trống |
| M3 | minor | 59,6–59,8 s | Crossfade tờ giấy sang hai ô: chữ giấy và chữ số đồng hồ chồng ~2 khung | rút/đổi thành cut hoặc wipe ngược |
| M4 | minor | 42–48,9 s | Đồng hồ Throttle đứng yên ở "ĐẾM 300" suốt thẻ 7–8 (gần 7 s); trông như treo | cho đồng hồ về "CHỜ 500" hoặc làm mờ khi thẻ hiện |
| M5 | minor | 10,0–10,8 s | Tiêu đề "nghỉ": dấu hỏi nhỏ, ở khung thường đọc như "nghi" (nét hook gần chấm i) | đổi font/size hoặc kiểm trên điện thoại |
| M6 | minor | 70,5 s (outro) | Hai dòng nhỏ outro (TTS (AI), Mô phỏng giả định…) cao chữ hoa ~21 px (~30 px), màu xám tương phản thấp trên nền tối, sát ngưỡng đọc | tăng cỡ/độ sáng |
| M7 | minor | cả phim | Đồng hồ "0" hiển thị "000 ms" (ba chữ số); đúng thiết kế ô cố định nhưng có thể đọc thành "000" | có thể chấp nhận; ghi trong treatment |

Ghi chú không thành lỗi: nhãn "ms" trên hình và "mili giây" trong lời đọc; độ dài 71,6 s nằm trong mục tiêu (<= 88 s).

## Khoảng lặng (kiểm bằng số)
- ~49,1–49,5 s: thực sự lặng (mức -43 đến -46 dB so với -9 đến -13 dB bình thường). Đạt.
- ~26,0–26,4 s: mức -12 đến -16 dB, vì **lời đọc vẫn nói** ("debounce mới chạy, ở 1700" kéo qua đoạn này); không đo tách được nhạc/foley trong bản mix cuối. Theo thiết kế (mix.py: lặng nhạc và foley, giọng còn). Cần người nghe xác nhận nhạc dừng ở đó.

## Danh sách cần người nghe/xem điện thoại
1. Nghe hết VO: ASR bắt các chỗ nghi vấn ở beat 3 ("gộp"->"gục", "sát"->"sắt"), beat 6 ("mô phỏng"->"mua phòng"), beat 7 ("dừng"->"dẫn"), beat 10 ("debounce chờ"->"nibals chơi"; câu này có thể bị đọc mờ), "yên lặng" ở 23,2 s (ASR nghe "hiên lạng").
2. Phát âm "dee bounce", "throttle", "scroll", "Lodash", "MDN", "leading/trailing" (pronunciation.tsv đều `ear?`), "mi li giây" đọc tiếng Việt.
3. Khoảng lặng nhạc 26,0–26,4 s thật sự có nhạc/foley dừng; 49,1–49,5 s đã đo, nghe để chắc nhịp.
4. Xem trên điện thoại: chữ nhỏ (nhãn mono, "MDN", outro), dấu "nghỉ", cảm giác chớp khi re-layout, độ lớn nhạc so với lời.
5. Mức nhạc không lấn lời: chỉ có tổng mix -14,1 LUFS; chưa tách stem.

## Chưa kiểm
- Dòng ghi chú TTS trong mô tả: chưa có `publish.md`, phải kiểm ở bước publisher-prep.
- LICENSES.md đã có: font Inter/JetBrains Mono (OFL), mẫu CC0, foley tổng hợp, giọng Hải Đăng, engine Lemo; không thiếu mục. Không thấy PII, terminal, tab trình duyệt hay tên công ty trên bất kỳ khung nào đã xem.
- Không xem từng khung ở 2 fps toàn bộ (143 khung); đã xem lớn ~15 khung và dải 10 khung/s ở các chuyển cảnh.

Kết luận: PASS (gates.qa = passed). Sau khi sửa M1–M6 nếu muốn, các sửa đổi hình cần delta QA. Stage không đổi.
