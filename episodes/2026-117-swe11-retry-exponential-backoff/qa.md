# QA — SWE-11 Retry đúng cách: exponential backoff (2026-12-10)

Bản duyệt: `exports/swe11-retry-exponential-backoff.vi.mp4` (+ `subtitles_vi.srt`, `poster.jpg`). QA độc lập, không sửa video. Đo trên mp4: ffprobe, ebur128, 138 khung 2 fps (đủ độ phân giải 1080x1920, cộng cắt phóng to), khung 10–12 fps ở 7,5–8,7 s / 39–44 s, đo bounding box mực theo dải y.

## Kết luận: FAILED (1 major). Sửa xong cần QA delta.

## Bảng lỗi

| # | Mức | Thời điểm | Lỗi | Đề xuất |
|---|---|---|---|---|
| 1 | **major** | 39,3–39,7 s (nhịp 5, cuối) | Chữ `AWS: "clusters of calls"` (có trong script nhịp 5 và bảng chữ storyboard) không bao giờ đọc được: gõ từ ~39,38 s, mới tới `AWS: "clu` thì nhịp 6 bắt đầu (39,66) và mờ đi. Hiện < 0,4 s, người xem chỉ thấy "AWS". Mất trích dẫn nguồn S2 trên hình. | Bắt đầu gõ dòng này sớm hơn (~37,5–38 s, sau "Vẫn đồng loạt") hoặc kéo dài nhịp 5 / hold qua đầu nhịp 6 để đủ ≥ 1,5 s đọc. Hoặc bỏ dòng và cập nhật script/storyboard/fact-check (không làm trong QA). |
| 2 | minor | 59–69 s (nhịp 9 + outro) | Cụm đường trần: mực x 283–822 (tâm ≈ 552,5; outro 286–821, tâm ≈ 553,5), lệch +13 px so với x=540. Khung scope (180–900) đúng tâm; lệch do khoảng đệm trong khung. | Dịch cụm −13 px hoặc ghi lệch có chủ ý trong storyboard. |
| 3 | minor | 43–45 s (nhịp 6) | Dòng giá trị `0.3 · 0.6 · 3.2 · 3.8`, `0.5 · … · 5.6` sát mép phải khung scope (chữ kết thúc ~x 897, khung x 900, cách ~3 px). | Chừa ≥ 12 px (căn phải 900−16). |
| 4 | minor | 50,1–53,4 s (nhịp 7) | Dòng "Theo mình: nên cân nhắc dùng" cách hộp phụ đề ~15 px (không chạm). Hơi chật. | Nâng dòng lên ~10 px. |
| 5 | minor | 8–10 s, 25,5–27,9 s | Tiêu đề nhịp 2 trống 2 s; đồ thị nhịp 4 trống ~2,3 s (cột đầu mới mọc ở 27,9). Hình tĩnh, không sai nhưng lệch lời "Exponential backoff…". | Cân nhắc hiện tiêu đề/cột đầu sớm hơn. |
| 6 | minor | phụ đề | Ngắt dòng giữa cụm ("yêu / cầu", "đặt giới / hạn", "khoảng / ngẫu nhiên"); cue 1 dòng nằm lệch hộp 2 dòng (12–14 s, 9/22). | Tuỳ chọn. Mọi dòng ≤ 30 ký tự, ≤ 2 dòng: đạt. |
| 7 | minor / ghi nhận | cả phim | 24 fps (checklist nói 30 fps). Ngoại lệ đã ghi trong storyboard và playbook Lemo. | Chủ kênh xác nhận. |

## Kết quả từng mục

**Kỹ thuật**
- 1080x1920, H.264 High, yuv420p, 24 fps, AAC LC 48 kHz stereo: đạt. Độ dài 69,125 s (VO ≤ 82 s): đạt.
- Loudness −14,1 LUFS (LRA 2,3), true peak −2,2 dBTP: đạt, không clip. Nhạc không lấn lời (stem nhạc ≈ 0,04 so với lời ≈ 0,5–0,8 peak).
- Khoảng lặng: stem nhạc + foley = 0 chính xác từ 58,3 đến 58,9 s (0,6 s); stem lời còn đuôi nhỏ tới ~58,47, mix < −60 dB ở 58,47–58,86 s. Đạt (lệch nhẹ so với mô tả 58,2–58,9: nhạc còn tới 58,3). Nhạc cắt cứng ở 58,3: cần nghe xem có tiếng "tách".
- Không nhấp nháy: chênh độ sáng trung bình giữa khung liên tiếp ≤ 0,92: đạt.

**Nội dung**
- Chữ trên hình khớp script/storyboard (tiêu đề, 503, Tạm thời/Vĩnh viễn, mức chờ 1→30, 3 client giây 1,3,7,15, jitter + ba dòng số `0.3 0.6 3.2 3.8 / 0.5 1.3 1.5 5.6 / <0.1 0.9 1.2 1.9` đúng `data.json` + `onscreen_output.txt`, Retry-After: 120, số giây hoặc ngày giờ, 5 lần gọi, Theo mình…): đạt, trừ lỗi #1.
- Phụ đề (25 cue) khớp lời script v2 từng cụm; số bằng chữ số; thuật ngữ đúng chính tả: đạt. `exports/` và `captions/` giống nhau.
- Nhãn OPINION còn: nhịp 7 "Theo mình: nên cân nhắc dùng" (amber) và lời "Nên cân nhắc dùng nó"; nhịp 9 "Theo mình, không có con số chuẩn" cả lời và chữ: đạt. Huy hiệu "Ví dụ giả định" hiện ở khung 0 và bền 25,5–58,3 s (nhịp 4–8) trên mọi khung đã xem; ẩn ở nhịp 2, 3, 9, outro như storyboard: đạt. Câu "Đây là ví dụ giả định" có trong lời nhịp 1.
- Không PII/credentials/logo AWS-Google. Chữ "AWS" chỉ là chữ (và đang lỗi #1). LICENSES.md + CREDITS: font OFL, VCSL CC0, giọng Hải Đăng, nhãn TTS: đạt.
- Mô tả (ghi chú TTS): chưa có `publish.md` (chưa tới bước), không kiểm được.
- Không chip mã tập: đạt.

**Bố cục / khả năng xem**
- Tâm x=540 (đo mực mỗi dải y, khung 2 fps): huy hiệu 539,5; tiêu đề 539,5–540,5 (khi đã gõ xong); dải đọc 539,5; phụ đề 539–539,5; câu outro 540,5; nhãn TTS 539,5. Khung scope 180–900. Ngoại lệ: lỗi #2. Khi đang gõ chữ, mép trái cố định (kiểu máy chữ), chấp nhận.
- Vùng an toàn x 180–900 / y 250–1470, phụ đề ≤ y 1440: đạt (trừ #3 sát mép khung). Cỡ chữ nhỏ nhất theo code 30 px; phụ đề 40 px: đạt.
- Chồng hình: không thấy chồng chữ–xung/vạch ở khung đủ độ phân giải; chuyển cảnh nhịp 1→2 (7,8–8,1 s) là crossfade, nhãn cũ mờ dần khi nhãn mới hiện, không đè rõ; chuyển 6→7 (44,9–45,4) nhãn "Tản ra" mờ chồng nhẹ lên nền cũ, ý đồ; dấu × nhịp 8 cách xung cuối ~28 px; nhãn kênh cách xung ≥ 30 px. Không có lỗi chồng major.
- Hook: khung 0 đủ huy hiệu, 503, 3 kênh trùng xung, cột tải, câu "Thử lại ngay → có thể quá tải thêm": đạt kể cả tắt tiếng.
- Khớp hình–lời: xung giây 1, 3, 7, 15 hiện ở 38,0–38,9 s đúng lúc lời "ở giây 1, 3, 7, 15"; vị trí xung theo thang 40,6 px/s, đúng. Vặn núm 2 s→1 s trong ~40,3–41,3 s (cửa sổ 6,5 s; vị trí xung 103 px/s khớp `data.json`), sau "Thêm jitter" (39,7) khoảng 0,6–1,6 s: chấp nhận. Con trỏ nhịp 7 chạy 0→120 s ở ~48–50 s, xung 120 ở x≈829 đúng. Nhịp 8: 5 xung ở 0,1,3,7,15 rồi dấu ×. Nhịp 9: ba đường không số. Dòng "Theo mình…" nhịp 7 gõ ở 50,1 s, trễ ~1 s so với lời "Nên cân nhắc dùng nó" (49–50,4): chấp nhận.

**Khác EXP-01 (cùng style):** treatment và khung render khác rõ về cấu trúc: máy hiện sóng 3 kênh + kênh tải, xung trùng→tản, núm TIME/DIV, đồ thị cột, kéo 130 s, họ đường trần; không có đồ thị tải liên tục, STOP/RUN, tua. Chung palette xanh phosphor và HUD (cùng style, chấp nhận). Tôi chưa mở lại video EXP-01 để so cạnh, chỉ dựa trên TREATMENT.

## Cần người nghe / xem điện thoại (không làm được ở QA tự động)
1. Nghe hết VO: `retry`, `client`, `jitter`, `header`, `server` (giữ chữ Latin, ASR nghi sai), `exponential back off`, `idem potent`, `retry, after`, `five x x`, `R F C`: đúng âm tiếng Anh, tự nhiên? (`pronunciation.tsv` status `ear?`). Số đọc đúng ("giây 1, 3, 7, 15" → "một, ba, bảy, mười lăm"); ngắt nhịp ở 58,3–58,9.
2. Nghe tiếng "tách" khi nhạc cắt cứng tại 58,3 s; cân bằng nhạc/lời; hợp âm (nhịp 1, 5) và mưa nốt (nhịp 6) không chói.
3. Xem trên điện thoại: nhãn STIX 30 px (Tạm thời, Vĩnh viễn, Idempotent) có đủ đọc; các dòng mono 30 px; có che bởi UI nền tảng (đáy y > 1470 trống).
4. Sau khi sửa #1: xem lại 36–40 s để chắc dòng AWS đọc trọn.

---

# QA delta lần 2 (2026-12-10)

Duyệt lại mp4 mới `exports/swe11-retry-exponential-backoff.vi.mp4` (đo độc lập: ffprobe, ebur128, PCM, khung 12 fps ở 36–42 s và 42,3–45,7 s, khung full 1080x1920 + cắt phóng to ở 7,7–8,2 / 25–33 / 39–45 / 51 / 58–69 s, đo bounding box mực).

## Kết luận: PASSED (gates.qa = passed). Lỗi major #1 đã hết; còn vài minor ghi nhận, không chặn.

| # cũ | Kết quả | Số đo |
|---|---|---|
| 1 major AWS | Đã sửa | Gõ từ 38,0 s, gõ xong 38,58 s, hiện trọn tới ~40,75 s (≈ 2,2 s đọc trọn; ≥ 1,5 s đạt). Tâm mực 539,5 khi xong. Dòng nằm y 1240–1275, ở dưới dòng "Vẫn đồng loạt" (y ~1217), cách hộp phụ đề (y 1338) > 60 px; xung/nhãn/vạch ở trên (đáy khung 1150, nhãn trục ~1185). Khung 38,0–40,9 s xem lớn: không đè; vặn núm bắt đầu ~40,3 s, dòng AWS đang mờ, không chạm xung. |
| 2 tâm cụm | Đạt | Cụm đường trần (62–68,5 s): mực x 271/272–807/808, tâm 539,5. Outro: câu 281–800 tâm 540,5; nhãn TTS tâm ~539,5. (Khung 60 s là lúc đang vẽ, chưa đủ cụm.) Đồ thị nhịp 4: cụm cột 1→30 (x 290–790) tâm 540,0; đường trần nét đứt 209–868 tâm 538,5 (−1,5 px, bỏ qua được); tiêu đề/phụ đề 539,5. |
| 3 dòng số nhịp 6 | Đạt | Mép phải dòng số 881 (khung 900, cách ~19 px; mốc ≤ 900 đạt, trong vùng an toàn x 180–900). Ba dòng còn nguyên `0.3 · 0.6 · 3.2 · 3.8 / 0.5 · 1.3 · 1.5 · 5.6 / <0.1 · 0.9 · 1.2 · 1.9`. |
| 4 nâng nhãn | Đạt, sát yêu cầu | "Tản ra": mực y 1280–1306, hộp phụ đề bắt đầu y 1338 → cách 32 px. "Theo mình: nên cân nhắc dùng": mực y 1278–1311 (có dấu móc dưới "g"), cách hộp 27 px tính cả đuôi chữ, 32 px tính chân dòng. Không chạm/đè. Minor: 27 px < 30 theo mép mực thấp nhất, chấp nhận. |
| 5 phụ đề | Đạt phần lớn | 25 cue, ≤ 2 dòng, mọi dòng ≤ 30 ký tự, nội dung khớp `words.json`/script. Hết ngắt "yêu / cầu", "giới / hạn", "khoảng / ngẫu nhiên". Cue 1 dòng (cue 5, 12,8 s) nằm giữa hộp (lệch ~4 px, ổn). `exports/` = `captions/`. Minor còn lại: vẫn ngắt giữa cụm ở "mọi / lỗi" (cue 4), "gửi nhiều / lần" (cue 8→9), "cùng tác / dụng" (cue 9: tách "tác dụng"), "con / số chuẩn" (cue 23), "chờ lâu / hơn" (11→12). Tuỳ chọn sửa. |
| 6 khoảng trống hình | Đã hết | 8,2–10 s: tiêu đề "Tạm thời: 408, 429, 5xx (thường đáng thử)" gõ từ ~8,9 s (còn ~0,7 s chỉ có nhãn "Tạm thời / Vĩnh viễn" + lưới, ổn). 26,5–30 s: tiêu đề "Mức chờ tối đa" gõ từ ~26,5 s, cột 1, 2 hiện ở ~28 s, đến 31 s đủ 6 cột. Không còn hình tĩnh ≥ 2 s. |
| 7 nhãn "1 ô = x s" | Đạt, ghi nhận | Mọi khung có scope: `1 ô = 0.5 s` (nhịp 1–3), `2 s` (nhịp 5, 8), `1 s` (nhịp 6), `20 s` (nhịp 7). Mép phải 895 (≤ 900), trong vùng an toàn, chữ 30 px, màu xanh phosphor (không dùng màu amber của tham số). Nghĩa: bước lưới thời gian, không thể đọc thành tham số retry. Minor khoảng cách: mực y 512–535, khung scope bắt đầu 556 → cách 21 px (< 30). Khoảng cách tới tiêu đề (đáy ~y 440) > 60 px. Không đè. |

## Gửi fact-checker (ghi nhận, không phải lỗi chữ rõ ràng)
- Nhãn `1 ô = 2 s` (nhịp 5, ví dụ khung 39,5 s): code vẽ nhiều mức lưới cùng lúc (mức 2 s và mức 1 s, mức 1 s cũng thấy rõ, đo cột sáng cách ~40,6 px = 1 s). Nhãn nêu bước 2 s (đúng với lưới 2 s có trong hình, khớp storyboard dòng 32), nhưng người xem có thể thấy ô nhỏ 1 s. Chữ không sai về số; đề nghị fact-checker xác nhận cách diễn đạt "1 ô = x s" chấp nhận được hay nên đổi (ví dụ chỉ vẽ một mức lưới ở nhịp 5, 6). Không đổi ý nghĩa script.
- Các số trên màn hình khác (0.3/0.6/3.2/3.8 …, 1,3,7,15, Retry-After: 120, 5 lần gọi, 1→30 s) giữ nguyên, khớp lần 1.

## Không hồi quy
- Kỹ thuật: 1080x1920, H.264, 24 fps (ngoại lệ đã ghi), AAC 48 kHz, 69,125 s. Loudness −14,1 LUFS (LRA 2,3), true peak −2,2 dBTP (PCM peak 0,7499 = −2,21 dB): không clip.
- Khoảng lặng thật: RMS 58,45–58,85 s = −79,8 dB (peak 0,0012); 58,3–58,45 còn đuôi lời nhỏ (như lần 1); lời vào lại ~58,9 s. Đạt. Vẫn cần nghe tiếng "tách" ở 58,3 s.
- Huy hiệu "Ví dụ giả định": có ở 25,4–58,5 s (nhịp 4–8, kể cả khung 31, 33, 39,5, 51,5, 58,2, 58,5), ẩn ở 58,8 s và nhịp 9/outro (khung 60–68,5): đúng.
- Tâm khác: huy hiệu 539,5; tiêu đề 539,5; phụ đề 539,5; hàng chữ nhịp 7 (284–795) 539,5; "Theo mình…" nhịp 9 đúng tâm.
- Chuyển cảnh 7,9 s: crossfade, khung 7,7 / 7,85 / 7,95 / 8,05: nhãn "client 1,2,3" mờ dần khi "Tạm thời / Vĩnh viễn" hiện; không có hai bộ chữ đè sáng cùng lúc. Nhịp 6→7 (44,5–45,6 s): "Tản ra" y 1280–1306 mờ đi, không đè. Không nhấp nháy.
- Chưa làm được (người): nghe hết VO / thuật ngữ, tiếng "tách" 58,3 s, xem điện thoại (như mục "Cần người nghe" ở trên); publish.md chưa có nên chưa kiểm dòng ghi chú TTS ở mô tả.
