# QA — 2026-006-ds06-thu-lac-hay-cham

- **File kiểm:** exports/2026-006-ds06-thu-lac-hay-cham.vi.all.mp4 (mtime 01:01) · captions/ds06.vi.srt (32 cue) · so với script.vi.md (v3), storyboard.md, fact-check.md (passed, re-check v3), assets/audio/vo.vi/vo.json (video/vo.json là symlink tới file này), assets/LICENSES.md, series/dinh-sinh/{bible,publish-notes,pronunciation.tsv}
- **Ngày:** 2026-10-27 · **Vòng 1**
- **Kết quả: passed** — 0 blocker, 0 major, 5 minor, 3 info. Phần chỉ người kiểm được: cuối file.

## Spec (ffprobe / ebur128 / volumedetect)
- 1080x1920, yuv420p, **24 fps** (ngoại lệ Lemo theo docs/04, chưa xác nhận với nền tảng), H.264 High + AAC LC 48 kHz stereo.
- 1908 frame = **79.500s**, audio 79.500s (đúng storyboard). Trong 30–90s.
- Loudness **-14.0 LUFS**, LRA 2.0 LU, true peak **-1.6 dBTP** (đạt <= -1), max sample -1.6 dB. Không clip.
- Chớp sáng (độ sáng trung bình 16x28 từng frame, 1908 frame): chỉ 2 bước nhảy > 12 đơn vị: 67.29 (213 -> 200) và 67.33 (200 -> 182), chính là lật mặt sau -> mặt trước nhịp 11, chuyển cảnh theo thiết kế. Không có nhấp nháy lặp. Tốt hơn ds05 (không còn wash ngày/đêm).

## Khớp chữ / phụ đề / VO
- SRT (trừ 2 cue disclaimer) ghép lại == văn bản 13 nhịp trong vo.json **từng ký tự (True, kiểm bằng script)**. Cue 30 (outro) nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!"; cue 31–32 là disclaimer.
- "Trong hệ thống" (không "phần mềm"): đúng ở VO (vo.json nhịp 6), SRT cue 14, hình (khung 33s). Chuỗi "phần mềm" chỉ còn trong dòng lịch sử sửa của script, không ở VO/SRT/hình.
- Chữ trên hình khớp script: THƯ TỚI / hay thư lạc?; LÀNG ĐÌNH SINH / 1.000 người; "Quá giờ -> ?"; BA CHUYỆN / có thể đã xảy ra; NHÌN TỪ CHỢ / chỉ thấy im lặng; BIÊN NHẬN / đóng dấu; "Không thấy biên nhận -> gửi lại"; ACK / biên nhận + acknowledgement + "đã nhận"; RETRY / thử lại -> "thử lại · có giới hạn"; "timeout ≠ thất bại" (có ⚠); at-least-once + "ít nhất một lần" + "có thể trùng"; KHÁC VỚI LÀNG / máy không tự nhận ra bản trùng; cartouche đỏ nguyên văn câu kết; TẬP SAU / Hai con dao cho một đơn hàng. Chính tả/dấu đúng, không cắt.
- Nhãn opinion: câu kết nhịp 11 giữ nguyên văn; không có khẳng định kỹ thuật mới so với script đã fact-check.

## Nhịp 8 (sắc thái "timeout ≠ thất bại")
Xem khung 46.3, 47.2, 48.2, 49.2, 50.2, 51.0, 51.6 (độ phân giải 1080 crop). **Không có ✗, không có chữ đỏ, không có chữ "thất bại" nào tô đỏ/rung.** Plaque `⚠ timeout ≠ thất bại` mực đen trên kem; điểm đỏ chỉ là quạt đồng hồ (46.6–49.2) và hai nét ngắn tại chỗ câu trả lời đứt (50.2–51.6, không phải ✗). Request tới lò, lò chuyển teal + ✓; bong bóng suy nghĩ = "có thể". Đúng sắc thái yêu cầu.
- Ghi chú nhỏ: hai nét đỏ ở chỗ mũi tên trả lời đứt có thể bị người xem lướt thấy như dấu "hỏng" (xem minor #5), nhưng nằm cạnh ✓ xanh của lò nên nghĩa rõ là "câu trả lời mất".

## Nhịp 10
Khớp script: bác Thiết thu nhỏ nhìn hai thư có "=" ; "Máy thì không"; máy chủ nhận hai bản, ra hai ô kết quả ("nó sẽ làm cả hai lần"). **Không có cách chữa** (không idempotency, không bộ lọc/dedup): máy chủ trống như storyboard. Phụ đề ngắt đúng.

## Đuôi / outro (74.94s)
- Quét từng frame quanh 74.94: 74.94/75.0 chỉ giấy trắng (không còn gì của cảnh trước); phụ đề outro hiện ở **~75.08**; plaque (`disclaimer_fiction` "Làng Đình Sinh là làng hư cấu." + `disclaimer_tts` "Giọng đọc được tạo bằng TTS.") hiện **75.08 -> đủ ở 75.17** (đang reveal, một phần ở 75.08). Trễ so với 74.94 khoảng 0.14–0.23s (ds05 vòng 2 đạt <= 0.1s). Plaque giữ tới hết 79.5 (~4.3s, đủ thời gian đọc). Ấn đỏ có mặt từ khung 75.1.
- Câu outro trên hình và trong SRT nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!". ASR trên audio mp4 nghe: "Follow kênh và ấn thích để không bỏ lỡ video mới" (đúng, kể cả "Follow").
- Mô tả bài đăng chưa có (publisher-prep), không thuộc QA bản render; phải kiểm lại theo publish-notes.md ở bước publish-ready.

## Mõ
Đúng **một** sự kiện `mo` trong exports/_build/events.json (story.js:178, 31.14s, lúc lật sang mặt sau), mix.py ghi "used ONCE"; LICENSES ghi 31.14s. Không có mõ ở chỗ khác theo nguồn dựng. (Không nghe được: ghi ở phần cần người.)

## Hình / safe zone / bố cục (khung tĩnh ở 42 mốc, mỗi nhịp 2–5 mốc, + crop nhịp 8 và outro)
- Phụ đề cartouche y≈1250–1462 (<1470), x≈100–900, chữ 44px; plaque tiêu đề y≈260–420; không chữ nào ở x>900. Phụ đề **không chồng plaque/sơ đồ** ở mọi mốc xem (cao nhất là gloss "ít nhất một lần" ~y1090–1150 với phụ đề 3 dòng bắt đầu ~y1250: không chạm).
- Tương phản: mực đen trên cartouche kem; cartouche đỏ son nhịp 11 (chữ trắng 44px) đọc rõ, che phần quầy nhưng không che biên nhận/mặt bà Hai.
- Tỷ lệ vàng: dải đất hẹp + mặt trời + lửa + tạp dề + giáp dao; nhỏ ở mọi khung. Mặt sau (nhịp 6–10) không có vàng.
- Tách màu: bà Hai khăn đỏ/bác Thiết khăn đỏ nổi trên teal/trắng, không có vật đỏ chen quanh đầu ở 28–31s, 72–74s. Mặt sau: một điểm đỏ tại mỗi thời điểm (ấn nhãn luôn có thêm, theo thiết kế).
- Hook: khung 1.2s đã có plaque "THƯ TỚI hay thư lạc?" + bà Hai cầm đơn, mặt trời, phụ đề "Quá giờ Ngọ. Thư đã tới… hay đã lạc?" -> hiểu được khi tắt tiếng. Khung 0.1s mới là nét đen (khối màu vào dần, đúng thiết kế).
- Đủ thời gian đọc: hầu hết cue >= 1.3s. Không có chữ nào hiện dưới 1.2s ở các mốc xem.

## ASR (Whisper trong môi trường TTS, lib.get_asr, trên audio của mp4 đã mix có nhạc)
Mốc thời gian ASR lệch sớm ~0.2–0.3s so với vo.json (bình thường). Từ rủi ro:
| Từ | ASR nghe | Đánh giá |
|---|---|---|
| ack | "Arc" (x3: 34.3, 38.2, 52.9) | giống ds05 ("act"/"ác"), người dùng đã chọn cách đọc ack (pronunciation.tsv ear-ok); cần người nghe lại |
| acknowledgement | "Acknowledgement" | đúng |
| retry | "retry" | đúng |
| Request | "Request" | đúng |
| message | "Message" | đúng |
| at-least-once delivery | "At least once delivery" | đúng |
| Follow | "Follow kênh và ấn thích để không bỏ lỡ video mới" | đúng |
| **Ngọ** (hook, 0.4s) | "ngọt" | **ASR nghe "ngọt"**, vo.json cũng ghi asr_diffs `giờ ngọ -> dở ngọt` cho nhịp 1. Chưa chứng minh sai, nhưng là từ chủ chốt của hook; **cần người nghe** (xem dưới) |
| rèn | "dèn" (x2, 12.9 và 15.5) | nghi phát âm "r" nặng/giọng; cần người nghe |
| Làng (3.08) | "Lạng" | nghi; cần người nghe |
| âm thầm | "ngâm thầm" | đã có ở vo.json (asr_diffs), cần nghe |
| Khác với làng | "Các bế lang ở chỗ" | ASR sai nặng ở đầu nhịp 10 (vo.json không ghi lệch); **cần người nghe** |
| Các từ còn lại (biên nhận, hệ thống, thất bại, im lặng, Thiết...) | đúng | ok |
Không từ nào ASR bỏ mất/đổi nghĩa ở nhịp 8 ("Hết giờ không có nghĩa là thất bại" nghe đúng nguyên văn) hoặc nhịp 10.

## Lỗi
| # | Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|---|
| 1 | 75.08–75.2 | Plaque disclaimer hiện trễ ~0.14–0.23s so với lúc outro bắt đầu đọc (74.94); phụ đề outro hiện trước plaque. Đủ 4.3s để đọc. Không đạt "cùng lúc" chặt như ds05 vòng 2 | Nội dung | minor |
| 2 | SRT cue 30–32 | Ba cue cùng bắt đầu 74.94 và chồng nhau; có thể bị trình phát/nền tảng xử lý lạ khi tải SRT | Kỹ thuật | minor |
| 3 | 52.0–56.0 (nhịp 9) | Phụ đề cartouche 3 dòng ("Cứ gửi lại tới khi có / ack thì message tới / nơi ít nhất một lần —"), vượt quy ước tối đa 2 dòng của storyboard; vẫn trong safe zone (đáy ~y1460) và không chạm gloss | Khả năng xem | minor |
| 4 | 1.2–3.0 (hook) | Plaque hook tách "THƯ TỚI / hay thư lạc?" (script: "Thư tới — hay thư lạc?"), dấu "—" thành xuống dòng; không đổi nghĩa | Nội dung | minor |
| 5 | 50.2–51.6 | Hai nét đỏ ở chỗ câu trả lời đứt (không phải ✗) có thể bị đọc như dấu "hỏng"; nên cân nhắc đổi sang chàm nếu muốn tuyệt đối tránh gợi thất bại | Nội dung | minor |
Info: (a) 24 fps chưa xác nhận trên từng nền tảng (chung với ds01–05). (b) "Follow" không có trong pronunciation.tsv (chỉ `follower`); `timeout` ghi "ear?" nhưng ds06 không dùng từ này trong VO (chỉ trên hình). (c) Khung 74.8–75.0 là giấy trắng trống ~0.3s trước outro (nối đuôi, hợp lý).

## Checklist
**Nội dung**
- [x] Chữ/số trên màn hình khớp script đã pass (số 1.000 người là minh hoạ, đã đánh dấu ASSUMPTION; không có số liệu hay code khác).
- [x] Phụ đề == VO từng ký tự; thuật ngữ đúng chính tả.
- [ ] Giọng TTS: **không nghe được**; chỉ có kiểm ASR (trên). Cần người nghe.
- [ ] Mô tả bài đăng (dòng TTS + dòng "làng hư cấu"): chưa có, thuộc publisher-prep; kiểm lại ở publish-ready.
- [x] Nhãn opinion/experience còn (câu kết nhịp 11); các câu nêu hư cấu giữ "bà Hai/bác Thiết", ẩn danh.
- [x] PII: hình vẽ bằng mã, không terminal/tab/ảnh thật.
- [x] assets/LICENSES.md đủ: đàn tranh/woodblock/gong (VCSL CC0), sáo + mõ (VSCO 2 CE CC0, mõ ghi rõ là xấp xỉ, 1 lần ở 31.14s), SFX tổng hợp bằng mã, nhạc nền, hình vẽ bằng mã, font Alfa Slab One/Noto Serif/Noto Sans Mono (OFL), TTS VieNeu v3 Turbo (Apache-2.0 + xác nhận người dùng 2026-10-26).

**Kỹ thuật**
- [x] 1080x1920, H.264/AAC, 79.5s; 24 fps (ngoại lệ Lemo, xem info a).
- [x] -14.0 LUFS, TP -1.6 dBTP, không clip. Nhạc không lấn lời: **không nghe được** (số đo chung không đủ).

**Khả năng xem**
- [x] Safe zone, cỡ chữ >= 44px, tương phản, không chồng plaque.
- [x] Hook rõ trong 3s đầu kể cả tắt tiếng.
- [x] Không nhấp nháy mạnh.

## Cần người (không kiểm được bằng khung tĩnh/số đo/ASR)
1. **Nghe toàn bộ VO**, đặc biệt: **"Ngọ" ở hook 0.4s (ASR nghe "ngọt")**; "rèn" (12.9, 15.5; ASR "dèn"); "Làng" (3.1); "Khác với làng" (59.9–61.2; ASR sai nặng); ack (3 lần); "âm thầm"; nhịp ngắt ở dấu "—" nhịp 5, 6, 7, 9; giọng/tốc độ đều giữa các nhịp (mỗi nhịp seed khác nhau). Nếu "Ngọ" thực sự nghe như "ngọt", đó sẽ là lỗi nâng lên major (hỏng chữ chủ chốt của hook).
2. **Nghe mix**: mõ đúng một lần (~31.14s), nhạc không lấn lời.
3. **Xem chạy liền trên điện thoại**: nhịp chuyển động (8/24 fps), lật 31–31.6 và 67.2–67.8, reveal plaque outro, UI app che safe zone, SRT chồng cue khi upload.
4. Khai báo AI và mô tả khi đăng (publisher-prep, con người); 24 fps trên từng nền tảng.
