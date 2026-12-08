# QA — IT-24 Firewall bảo vệ hệ thống thế nào? (vòng 3, bản render sau FIX b3_port, vi)

Ngày: 2026-12-08. Reviewer độc lập. **Kết quả vòng 3: PASSED** (0 blocker, **0 major**, 8 minor còn lại, 2 minor của vòng 2 đã xử lý). Không sửa video/script. Không đặt publish-ready.
Bản kiểm: `exports/it24-firewall-bao-ve-he-thong-the-nao.vi.mp4` (ghi 19:02). Số đo lấy từ mp4 (trích đủ 1642 frame PNG 1080x1920) và `video/out/stems/vo.wav`, không dùng số của producer.
**Âm thanh: reviewer KHÔNG nghe được. Chưa nghe. Không phán phát âm, nhịp đọc, nhạc lấn lời.** Danh sách người nghe ở dưới.

## Kết quả kiểm vòng 3
- **M1 đã hết.** Đường bao `vo.wav`: "port" vào lúc 15,66–15,68 s (−18 dB tại 15,68; kết ~15,78). Chip "port" đổi trên mp4 ở khung 15,75–15,79 s (ô "port" từ tối sang sáng, đã xem crop): trễ **+0,08 đến +0,12 s** (trước: +0,30–0,42). Đạt (≤ 0,2 s). `timeline.json` b3_port = 15,7212.
- **Quét mốc nhịp 3 trên mp4 vs vo.wav:** IP nguồn chip 12,04 (lời 11,96, +0,08); IP đích 13,04 (13,06); giao thức 13,75 ("giao" 13,59–13,60; "thức" 13,78); port 15,79 (15,67); chiều 16,33 (16,20–16,24, +0,09 đến +0,13); vào 17,08 (17,02–17,04); ra 17,38 (17,34). Tất cả trong ±0,2 s.
- **Mốc khác (nhịp 1–9) quét lại:** hàng chèn 24,08–24,75 vs "thêm" 24,22; "mặc định" 28,54 vs 28,3–28,66; default deny 29,0 vs 28,97; rule bảng 9,25 vs 9,23; ổ khoá 57,05 vs ~57,0; "một lớp" 62,71–62,79 vs ~62,74; các chip nhịp 4–9 khác không đổi so với vòng 2 (đã đạt). Quét `words.json` theo toàn bộ 87 mốc: **b3_port là mốc duy nhất t0 = t1 (suy biến)** và đã được FIX; mốc duy nhất lệch > 0,15 s so với t0 từ Whisper là b5_g3 (+0,16 s, hình 26,54 vs "Gói" 26,59 trong vo.wav, đạt).
- **Hai nhãn → CHO PHÉP (m1):** đo từng frame vùng nhãn (xanh lục). Nhãn 1: hiện chữ 20,67–20,71, hoàn toàn sáng 20,71–22,08, tắt xong 22,17: **khoảng thấy được 1,46–1,50 s** (kể cả fade vào/ra ~1,5 s; độ sáng đầy đủ 1,33–1,38 s). Nhãn 2: hiện 25,38–25,42, sáng đầy đủ 25,46–26,79, tắt 26,88: thấy được **1,46–1,50 s** (độ sáng đầy đủ 1,33 s). Cách đo của vòng 2 (1,42 s) nay tăng ~+0,04–0,08 s. Số này **đúng sát ngưỡng 1,5 s, không như 1,52 s producer tính** theo từng frame ở 24 fps (35 frame thấy rõ, 36 nếu tính frame fade). Phần thiếu ≤ 0,04 s: coi là **đạt biên, minor đã hạ** (nhãn 3 từ, VO + phụ đề cùng nhắc, nhãn CHẶN 1,79 s). Nếu muốn dư an toàn: kéo thêm 0,1 s mỗi nhãn.
- **✓ nhịp 8 (m2) đã sửa:** nay là huy hiệu tròn (xanh lục) nằm trên góc phải gói, nằm trong khung (khung hình chữ nhật phải ~808 vs đầu huy hiệu ~735 theo crop; cách viền khung > 60 px). Bbox mực vùng hình ở 56,50–57,60 s: x 275–804, **tâm 539,5 ổn định** (trước: 543–543,5). Không chạm viền, không chồng chữ.
- **Căn giữa x=540:** quét 1642 frame, vùng hình (y 200–1270) và phụ đề (y 1285–1445): mọi frame lệch > 1 px chỉ là 4 đường quét chuyển cảnh đã khai báo (37,17–37,50; 46,58–46,96; 52,42–52,75; 57,92–58,25), 5 lần đổi cue (crossfade 1 frame) và đổi hàng bảng mờ (10,88–11,12; 18,17–18,33; 31,42; 31,71) như vòng 2. Không có lỗi mới. Frame ổn định phụ đề: tâm 539,5.
- **Safe zone / phụ đề:** layout.mjs SẠCH (691 khung, không chữ ra vùng, không chồng/chạm < 12 px, không chữ < 30 px). Đáy phụ đề (frame ổn định) y ≤ 1427 (≤ 1440). SRT: 27 cue, tất cả ≤ 2 dòng, ≤ 30 ký tự/dòng, mỗi cue ≥ 1,50 s; `captions/subtitles_vi.srt` = `exports/subtitles_vi.srt` (cmp giống hệt). `prepare.log`: 27 cụm, ngắn nhất 1,50 s.
- **Cờ giả định** ("Ví dụ giả định, mô hình đơn giản"): có ở **1642/1642 frame**. Nhãn TTS "Giọng đọc tạo bằng TTS (AI)" có ở cảnh outro (đã xem frame 66 s, tâm 539,5, ≥ 30 px). Outro cháy: cue 27 "Follow kênh và ấn thích để không bỏ lỡ video mới!" + khung "một lớp bảo vệ" (đã xem to). Chữ trên hình không đổi so với `onscreen.json` (không phát hiện khác biệt trong các frame đã xem).
- **Kỹ thuật:** H.264 High yuv420p 1080x1920 **24 fps** (chuẩn Lemo; docs/04 ghi 30 fps mặc định, chưa xác nhận với nền tảng), AAC-LC 48 kHz stereo; video 68,417 s, 1642 frame, audio 68,417 s. ebur128 integrated **−14,1 LUFS**, LRA 1,9 LU, true peak **−2,3 dBTP** (≤ −1,5): đạt, không clip. **Loudnorm một lần**: `finalize.py` đo `out/mix.wav` rồi áp tuyến tính một lần + AAC một lần (comment trong file ghi "hai lượt" nghĩa là đo + áp của cùng một lần chuẩn hoá, không phải hai lần chuẩn hoá). Không nhấp nháy mạnh (4 đường quét 0,4 s, dip 1 frame khi đổi cue).
- Nội dung, PII, nhãn opinion/experience (không áp dụng), dòng "làng hư cấu" (không áp dụng): như vòng 2, không đổi (chữ trên hình không đổi).

## Lỗi / ghi nhận vòng 3
**Major:** không có.
**Minor còn lại:**
- m1' (20,67–22,17; 25,38–26,88 s) hai nhãn → CHO PHÉP thấy được ~1,46–1,50 s, sát ngưỡng 1,5 s (biên, chấp nhận; nên kéo thêm 0,1 s nếu có dịp).
- m3 nhãn gói 3 lệch ~+8 px so với hộp (khay gói, 0–37 s), cụm tổng vẫn đối xứng.
- m4 (22,3–37,5 s) ✓/✗ đè nhẹ viền trái hàng rule.
- m6 chữ nhịp 8 thiếu "thường" so với VO (khớp script đã pass).
- m8 ngắt cue 10/11 giữa "thêm rule lên | đầu bảng".
- m9 (0–25 s) ô trống thứ 4 trong bảng rule.
- m10 (0,00–0,08 s) 2 frame đầu thiếu câu hỏi và phụ đề (fade vào).
- m11 `publish.md` còn cũ (ghi qa PASSED vòng 1, "ba nghìn ba trăm linh sáu", mốc 64,76–67,56 và 65,04–69,04 s, video 69,042 s, hai lặng 29,25–29,70 / 56,70–57,15, "U D P"); publisher-prep cần cập nhật (không phải lỗi video). Chưa kiểm lại trong vòng này.
**Đã xử lý:** M1 (chip "port"), m2 (✓ nhịp 8 thành huy hiệu tròn trong khung, tâm 539,5), m5, m7. m1 hạ xuống biên.
**Chấp nhận:** 4 đường quét 0,4 s; dolly nhịp 7/8; thẻ phóng; "Lặng 2" 56,2–57,1 s thực chất là nhạc ngắt dưới lời (cần người nghe).

## Danh sách cần người NGHE (chưa nghe; bắt buộc trước khi publish)
1. **"port 3306" ~0,9–2,05 s**: "ba ba không sáu" từng chữ số, rõ "ba/ba/không/sáu"; còi hai âm ~1,44 s có lấn lời không.
2. **"TCP hay UDP" ~14,2–15,3 s**: "ti si pi" (14,22–14,72), "iu di pi" (14,82–15,28) rõ từng chữ cái; `pronunciation.tsv` đang `ear?`.
3. **"port" ~15,66** (và các lần lặp): nghe xem phát âm đúng, và **chip "port" sáng khớp tiếng** (sau sửa M1, 15,79 vs 15,67). en_check FAIL mọi biến thể, ASR nghe POP/POST/POTS.
4. "stateful"/"stateless", "host-based firewall", "NIST", "IP", "default deny", "firewall", "rule".
5. Nhịp ngắt câu, đặc biệt khoảng nghỉ 28,64–28,96 s và đoạn 56,2–57,1 s (nhạc im dưới lời, ổ khoá 57,05).
6. Nhạc có lấn lời không; còi hai âm ở "3306" (~1,44 s) và "default" (~29,0 s), timpani ~29,0 s.
7. Nghe thẳng nhịp 3 (12–17,5 s) để xác nhận hình–lời; nghe hết VO một lượt.

## Verdict
**PASSED (vòng 3)**: 0 major, 8 minor (m1' ở biên). M1 đã hết: chip "port" lệch +0,08–0,12 s. `gates.qa: passed`. **Điều kiện còn lại: người nghe hết danh sách trên** (reviewer không nghe được); cập nhật `publish.md` theo bản này. Không đặt stage publish-ready (publish do người thực hiện).

## LƯU TRỮ — vòng 2 (FAILED, không còn hiệu lực; thay bằng vòng 3 ở trên)

Ngày: 2026-12-08. Reviewer độc lập. **Kết quả vòng 2: FAILED** (0 blocker, **1 major**, 8 minor). Không sửa video/script.
Bản kiểm: `exports/it24-firewall-bao-ve-he-thong-the-nao.vi.mp4` (ghi 18:47). Vòng 1 (PASSED, 0 major, 9 minor) đã bị thay thế; chỉ còn mục "Đối chiếu vòng 1" ở cuối để tham chiếu.
Phương pháp: ffprobe/ffmpeg; trích **toàn bộ 1642 frame 24 fps** bằng PNG 1080x1920, đo bằng numpy (bbox mực > 90 cho vùng hình y 200–1270 và phụ đề y 1285–1445; nhãn đo từng frame); xem bằng mắt ở độ phân giải đủ lớn các crop (hook, nhịp 3, nhịp 4, nhịp 5, nhịp 8, phụ đề 55,96 s, outro). Đối chiếu mốc hình với **đường bao năng lượng của `out/stems/vo.wav`** (độc lập với Whisper/`timeline.json`). Chạy `video/tools/layout.mjs` (SẠCH) nhưng không dựa vào nó. Số đo lấy từ mp4, không dùng số của producer.
**Âm thanh: reviewer KHÔNG nghe được. Chưa nghe. Không phán phát âm, nhịp đọc, nhạc lấn lời.**

## Kỹ thuật
- H.264 High yuv420p, 1080x1920, 24 fps (chuẩn Lemo; docs/04 ghi 30 fps làm mặc định, chưa xác nhận với nền tảng), AAC-LC 48 kHz stereo. Video 68,417 s, audio 68,417 s (1642 frame). Brief: VO ≤ 82 s, tổng ≤ 88 s: đạt.
- ebur128: integrated **−14,1 LUFS**, LRA 1,9 LU, true peak **−2,3 dBTP** (ebur128) và −2,31 dB (astats, oversample 192 kHz). Đạt (−14 ±1, ≤ −1,5 dBTP), không clip.
- **Chuẩn hoá một lần**: xác nhận. `finalize.py` đo `out/mix.wav` gốc (−19,5 LUFS, LRA 1,8) rồi áp loudnorm tuyến tính một lần + AAC một lần; âm của `mux_tam.mp4` bị bỏ. LRA 1,8 → 1,9 sau AAC, không có dấu hiệu chuẩn hoá lần hai. m7 của vòng 1: **đã xử lý**. Lưu ý `out/build.log` vẫn còn dòng mux.sh/loudnorm.py cũ từ lần chạy trước (log cũ, không phải đầu ra hiện hành).
- Không nhấp nháy mạnh: chỉ có 4 đường quét chuyển cảnh 0,4 s và dip fade ở mỗi lần đổi phụ đề (1 frame gần tối). Đạt.

## Hook / cờ giả định
- Frame 0 đã có cờ "Ví dụ giả định, mô hình đơn giản", 3 gói + IP/port, bảng rule, máy chủ (70 600 pixel sáng vùng hình). **Câu hỏi "? CHO QUA hay CHẶN" và phụ đề cue 1 chưa có ở 2 frame đầu (0,00–0,08 s)**, hiện đủ từ 0,08–0,12 s (fade rất ngắn): minor (m10), không ảnh hưởng hook 3 s. `poster.jpg` 1080x1920 (khung 2,0 s) đủ cờ + 3 gói + bảng + máy chủ + câu hỏi.
- Cờ giả định có ở **mọi frame 0–68,4 s** (kiểm 1642/1642). Đạt.
- Tắt tiếng vẫn hiểu: gói đến port 3306, "CHO QUA hay CHẶN". Đạt.

## Căn giữa x=540 (tâm tuyệt đối 539,5, đo bbox mực mỗi frame)
- Phụ đề (hộp + thanh trắng hai mép): **tâm 539,5 ở mọi frame ổn định**, kể cả frame 55,96 s. Mọi frame lệch > 1 px đều là: đổi cue (1 frame crossfade: 8,58; 10,88; 31,04; 43,50; 54,12), hoặc 4 đường quét.
- **Khung 55,96 s "lệch 4,5 px": KHÔNG tái hiện được.** Frame 55,96 là dip tối giữa hai cue (chữ gần như tắt), mọi ngưỡng 40/60/90 đều cho tâm 539,5; frame kế (56,00) hộp chưa đủ chữ nhưng thanh trắng vẫn ở 309–770 (tâm 539,5). Số 4,5 px hẳn do bbox chữ mờ dần (ngưỡng), không phải lệch hộp. Không phải do đổi cue đổi vị trí; **không có lỗi vị trí**. Hình dip tối 1 frame mỗi lần đổi cue là hiệu ứng chung.
- Cụm hình: đạt ở mọi frame ổn định (bbox vùng hình 539,5), trừ:
  - 4 đường quét chuyển cảnh, tâm 402–665: 37,17–37,50; 46,58–46,96; 52,42–52,75; 57,92–58,25 s. Đã khai báo (4 × 0,4 s), chấp nhận.
  - **56,92–58,00 s (~1,1 s): tâm 543–543,5 (+4 px)** do dấu ✓ xanh cạnh ổ khoá, đầu ✓ chạm tới ~5 px sát viền khung (m2, **chưa sửa**).
  - 10,88–11,12 và 18,17–18,33 s (tâm 557) và 31,46–31,71 s (542): do hàng bảng mờ (dim) làm bbox mực không đối xứng khi đổi cảnh con; không phải cụm lệch thật (xem frame), bỏ qua.
- Nhãn TTS cuối: 332–747, tâm 539,5. Đạt.

## Vùng an toàn và chữ
- Phụ đề: đáy mực ≤ y 1427 (≤ 1440), cao 40 px; chữ trên hình ≥ 30 px (layout.mjs SẠCH, 691 khung, không chồng/chạm < 12 px). Chữ trong x 180–900 ở khung ổn định. Đạt.
- Không chồng chữ ngoài ý đồ ở các frame đã xem to: 0, 1, 11, 14,1/14,9/15,7/16,0/16,1/16,4, 18,25, 20,5–22,5, 23,5, 28,3–29,4, 31,58, 55,96, 57,3, 64–68,4. Chỉ còn m4 (✓/✗ đè viền trái hàng rule; ✓ trắng mới đè nhẹ viền đỏ) và m2.
- **m5 (✓ đỏ): đã sửa**: ✓ nay trắng trên hàng khớp (frame 23,5, 28,6–29,4). Trả lời: rõ hơn, không còn gợi "cho qua".
- Chữ gốc trên hình: "port 3306" (frame 0–6), "TCP hay UDP" (frame 15,0) giữ nguyên chữ, không viết "ti si pi"/"iu di pi"/"ba ba không sáu". Đạt (đúng lệnh: chữ gốc trên hình, phát âm chỉ trong `pronunciation.tsv`).

## Nhãn đứng yên (đo từng frame 24 fps)
| Nhãn | Hiện | Tắt | Thời lượng | Kết luận |
|---|---|---|---|---|
| → CHO PHÉP (rule 2) | 20,71 | 22,12 | **1,42 s** | **dưới 1,5 s** |
| → CHẶN (rule 1) | 22,29 | 24,08 | 1,79 s | đạt |
| → CHO PHÉP (sau khi thêm rule) | 25,46 | 26,88 | **1,42 s** | **dưới 1,5 s** |
| DEFAULT DENY | ~29,0 | ~37,5 | ~8,5 s | đạt |
| TTS label | 64,38 | hết phim (68,4) | 4,0 s | đạt |
**m1 chưa đạt như producer báo**: hai nhãn CHO PHÉP đứng 1,42 s (tăng từ 1,37–1,38 s nhưng vẫn thiếu 0,08 s so với 1,5 s). Minor (3 từ, VO + phụ đề nhắc cùng lúc); đề xuất kéo thêm ≥ 0,1 s: nhãn 1 đến 22,2 s, nhãn 2 đến 27,0 s (còn chỗ trống trước nhịp kế).

## Phụ đề
- 27 cue, tất cả ≤ 2 dòng, ≤ 30 ký tự/dòng, mỗi cue ≥ 1,50 s (kiểm bằng script trên SRT). `captions/subtitles_vi.srt` giống hệt `exports/subtitles_vi.srt`.
- Phụ đề cháy khớp SRT, kể cả cue 27 "Follow kênh và ấn thích để không bỏ lỡ video mới!" (cháy 64,17–67,50 s; SRT 64,12–67,52). Đạt.
- Bắt đầu cue so với lúc bắt đầu đoạn tiếng thật (đường bao `vo.wav`): lệch ≤ 0,1 s ở mọi cue đã so (6,82/6,79; 8,62/8,55; 10,84/10,94; 13,94/13,94; 18,02/18,09; 20,14/20,19; 37,26/37,34; 46,80/46,76; 58,00/58,10; 64,12/64,22). Đạt.
- Ngắt dòng: cue 10 → 11 cắt giữa "thêm rule lên | đầu bảng" (m8, thẩm mỹ, còn).

## Đồng bộ hình–lời sau retime (đo mốc thật trên mp4, đối chiếu đường bao `vo.wav`)
| Mốc | Hình (mp4) | Lời thật (vo.wav) | Lệch |
|---|---|---|---|
| "3306" → ba ba không sáu (hook) | gắn 1,15 (K) | "ba" bắt đầu ~1,08; "sáu" kết ~2,02 | +0,07, đạt |
| bảng rule hiện / "bộ rule" | 9,25 | ~9,23 | đạt |
| "IP nguồn" chip | 12,04 | 11,96 | +0,08 |
| "IP đích" chip | 13,04 | "đích" ~13,06 | đạt |
| "giao thức" chip | 13,75 | "thức" 13,78 (giao 13,60) | đạt |
| TCP "ti si pi" / UDP "iu di pi" | không có chip riêng; ô "giao thức" sáng suốt 13,75–16,0 | TCP 14,22–14,72; UDP 14,82–15,28 | đạt |
| **"port" chip** | **16,08** | **"port" 15,66–15,78** | **+0,30 đến +0,42 s trễ (major)** |
| "chiều" chip | 16,33 | ~16,42 | −0,09 |
| "vào" / "ra" | 17,08 / 17,38 | 17,04 / 17,34 | đạt |
| hàng chèn trượt | 24,21–24,7 | "thêm" ~24,23 | đạt |
| hàng "mặc định: chặn" + ✓ trắng | 28,54 | "mặc định" ~28,3–28,66 | đạt |
| **DEFAULT DENY** chữ | ~29,0 | "default" 28,97 | đạt |
| thẻ ba nhịp lớp bảo vệ | stamp 62,59 | "một lớp" ~62,74 | −0,15, đạt |
| ổ khoá | 57,05 | "mã hoá" ~57,0–57,1 | đạt |
Ghi chú: danh sách "Whisper đổi cách tách TCP/UDP (TCPI,/UDP,)" và chỉ số b3_* của producer thực ra hợp lý cho TCP/UDP/giao thức/chiều/vào/ra, **nhưng riêng `b3_port` vẫn lấy 16,0096 từ một từ Whisper bị suy biến (`port` t0 = t1 = 16,02 trong `words.json`)**, trong khi tiếng "port" thật nằm ở 15,66. Đây là lỗi duy nhất vượt ±0,2 s tìm được. Sửa: gán `b3_port` ≈ 15,66 (và kiểm lại mọi mốc có t0 = t1 trong `words.json`).

### Khoảng lặng tính từ timeline
- Lặng 1: nhạc/foley im 28,44–29,00 s (−90…−120 dB), VO im 28,64–28,96 s, "default" vào 28,97. **Khớp**: khoảng lặng nay đi theo lời (mốc `S1` 28,53–28,98 tính từ timeline), không còn gắn cứng 29,25–29,70.
- Lặng 2 (`S2` 56,12–56,57): nhạc im 56,28–56,55 s (−120 dB) nhưng **VO vẫn đang đọc** ("dữ liệu" ~56,3–56,7), nên đây là nhạc ngắt dưới lời, **không phải khoảng lặng thật**; ổ khoá khoá ở 57,05–57,08 (foley −22 dB) cách đó ~0,5 s. Hiệu ứng "lặng trước ổ khoá" nay yếu hơn thiết kế (TREATMENT.md vẫn ghi "Lặng 2 56,70–57,15", đã cũ). **Cần người nghe.**

## Nội dung
- Chữ trên hình khớp `onscreen.json` / cột On-screen script đã pass (3 rule, 3 gói, 443 → CHO PHÉP rule 2; 22 → CHẶN rule 1; 3306 → CHẶN mặc định). Luật 9 đạt (không vượt/né, IP RFC 5737). NIST ghi "Rev.1 (2009)" và "nói chung". Đạt.
- m6 (nhịp 8: hình thiếu "thường" so với VO): còn, khớp script đã pass.
- Không PII/credentials/tab trình duyệt/terminal. Không chip mã tập. Không nhãn OPINION/EXPERIENCE (tập không có); dòng "làng hư cấu" không áp dụng.
- Nhãn "Giọng đọc tạo bằng TTS (AI)": 64,38 → hết phim, cỡ ≥ 30 px, tâm 539,5, đứng yên 4,0 s. Đạt. Outro cháy: có (cue 27 + khung "một lớp bảo vệ").
- `publish.md` có dòng ghi chú TTS ở các mô tả. **Nhưng publish.md đã cũ so với bản này**: còn ghi qa PASSED vòng trước, "ba nghìn ba trăm linh sáu", mốc 64,76–67,56 và 65,04–69,04 s, video 69,042 s, hai lặng 29,25–29,70/56,70–57,15, `U D P`. Cần publisher-prep cập nhật sau khi vòng 3 pass (không phải lỗi của bản video).

## Lỗi / ghi nhận
**Major**
- **M1 (15,66 → 16,08 s, nhịp 3)** Chip "port" sáng 16,08 s, tiếng "port" ở 15,66–15,78 s: trễ 0,30–0,42 s, nằm trong khoảng nghỉ sau "port". Nguyên nhân: `b3_port` lấy mốc suy biến của Whisper. Sửa mốc → render lại hình (không cần TTS lại), rồi kiểm lại.

**Minor**
- m1 (20,71–22,12; 25,46–26,88 s) hai nhãn → CHO PHÉP chỉ 1,42 s (< 1,5 s). Chưa đạt như producer báo.
- m2 (56,92–58,00 s) ✓ xanh kéo tâm cụm +4 px, đầu ✓ chạm ~5 px sát viền khung. Chưa sửa.
- m3 (khay gói, 0–37 s) nhãn gói 3 lệch ~+8 px so với hộp, cụm tổng vẫn đối xứng (đã khai báo, thẩm mỹ).
- m4 (22,3–37,5 s) ✓/✗ đè viền trái hàng rule (✓ trắng chạm viền đỏ). Còn.
- m6 chữ nhịp 8 thiếu "thường".
- m8 ngắt cue 10/11.
- m9 (0–25 s) ô trống thứ 4 trong bảng rule.
- m10 (0,00–0,08 s) 2 frame đầu thiếu câu hỏi và phụ đề (fade vào).
Đã xử lý: m5 (✓ trắng), m7 (chuẩn hoá một lần). Chấp nhận: 4 đường quét 0,4 s; dolly nhịp 7/8; thẻ phóng.

## Danh sách cần người NGHE (reviewer không nghe được, chưa nghe)
1. **"port 3306" ~0,9–2,05 s**: "ba ba không sáu" (từng chữ số, 4 âm tiết ~0,9 s): nghe có tự nhiên, rõ "ba/ba/không/sáu", không vướng "port"; còi hai âm ở ~1,44 s có lấn lời không.
2. **"TCP hay UDP" ~14,2–15,3 s**: "ti si pi" (14,22–14,72) và "iu di pi" (14,82–15,28): nghe có rõ từng chữ cái, không dính vào "như" / không bị đọc thành từ lạ. ASR chỉ nghe ra "tcpi udp" (không chứng minh được cả hai); `pronunciation.tsv` đang `ear?`.
3. "port" (15,66 và lặp nhiều lần; en_check FAIL mọi biến thể, ASR nghe POP/POST/POTS).
4. "stateful" (TTS "state ful") và "stateless"; "host-based firewall"; "NIST"; "IP"; "default deny"; "firewall"; "rule".
5. Nhịp ngắt câu, đặc biệt khoảng nghỉ 28,64–28,96 s (có thật, đo được) và đoạn 56,2–57,1 s (nhạc im dưới lời, ổ khoá 57,05).
6. Nhạc có lấn lời không; còi hai âm ở "3306" (~1,44 s) và "default" (~29,0 s), timpani ~29,0 s.
7. Sau khi sửa M1: nghe lại nhịp 3 để xem chip "port" khớp tiếng.

## Verdict
**FAILED (vòng 2)**: 1 major (M1 chip "port" trễ ~0,35 s), 8 minor. Phần producer yêu cầu kiểm: chuẩn hoá một lần (đạt), m5 (đạt), VO 66,92 s/phim 68,42 s (đạt), hai khoảng lặng nay tính từ timeline (Lặng 1 khớp, Lặng 2 chỉ là nhạc ngắt dưới lời), khung phụ đề 55,96 s (không phải lỗi vị trí), m1 (chưa đạt: 1,42 s). Sửa M1 (và nên sửa m1, m2), render lại hình, QA vòng 3. Chưa nghe âm thanh: người nghe danh sách trên trước khi publish. Không đặt stage publish-ready.

## Đối chiếu vòng 1 (tham chiếu, không còn hiệu lực)
Vòng 1 (bản 69,04 s, VO "ba nghìn ba trăm linh sáu", "U D P", chuẩn hoá hai lần, hai khoảng lặng gắn cứng 29,25–29,70 / 56,70–57,15) đã PASSED với 9 minor m1–m9. Các mốc số trong vòng 1 (thời lượng nhãn, tọa độ sweep, mốc sự kiện) đã được đo lại ở trên cho bản mới.
