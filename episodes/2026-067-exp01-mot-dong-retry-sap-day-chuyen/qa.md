# QA — 2026-067-exp01-mot-dong-retry-sap-day-chuyen

- **File kiểm:** `exports/exp01-mot-dong-retry-sap-day-chuyen.vi.mp4`, `exports/subtitles_vi.srt`, `exports/poster.jpg`; đối chiếu `script.vi.md` v1.2, `fact-check.md` (kể cả "Delta chữ trên hình"), `storyboard.md`, `video/TREATMENT.md`, `video/*`, `assets/LICENSES.md`, `vo.json`.
- **Ngày:** 2026-11-30 · **Người kiểm:** qa-reviewer (độc lập, không sửa file nào ngoài `qa.md` và `status.yaml`).
- **Kết quả:** **passed** (0 blocker, 0 major, 9 minor; nên sửa nhóm minor 1–5 trong một lượt trước khi giao publish-prep, và con người phải nghe tai các từ ở mục "Việc con người phải làm").

## Spec (ffprobe + đo)
| Mục | Kết quả |
|---|---|
| Kích thước / fps / codec | 1080×1920, 24 fps (theo STYLE.md của Lemo, không phải 30 fps trong docs/04: lệch có chủ đích của quy trình Lemo, ghi nhận), H.264 High, yuv420p, tv, bt709 (primaries/transfer bt709); AAC-LC 48 kHz stereo |
| Độ dài | 86,54 s (VO kết thúc 81,5 s, outro 82,3–84,9 s). Trong khoảng 30–90 s của docs/04; script nhắm VO ≤ 82 s: đạt |
| Loudness (`ebur128` trên file xuất) | −14,1 LUFS integrated, LRA 2,4 LU, true peak −1,6 dBTP (≤ −1,5: đạt; không clip) |
| Dung lượng | 54,9 MB (nhiễu hạt 4 lần/giây). Chỉ ghi chú: dưới giới hạn upload thường gặp của cả ba nền tảng; không có vấn đề |
| Poster | 1080×1920 JPG, 0,41 MB |

## Lỗi

| Timestamp | Mô tả | Hạng mục | Mức độ |
|---|---|---|---|
| 25,5 · 28–33 · 47,5 · 58–65 · 80–82 s | Dòng cuối của khối ô đọc (3 dòng) cách mép trên khung phụ đề **9–10 px** (mực dòng cuối kết thúc y=1328–1329, khung phụ đề bắt đầu y=1338; đường vạch sáng ở y=1344). Producer nói ≈ 8 px, đo thực tế 9–10 px. Dưới ngưỡng 12–14 px; không chạm/đè nhưng nhìn thấy dính khi xem to (crop 60 s, 80,5 s) | khả năng xem (bố cục) | minor |
| toàn phim | Khung phụ đề (nền tối) kéo xuống y≈1443 (hàng 1444 mới trở lại màu nền), vượt quy ước "đáy khung phụ đề kể cả bóng ≤ 1440" khoảng 3–4 px. Chữ phụ đề nằm trong 1345–1440; chỉ nền | khả năng xem | minor |
| 71,4–74 s (S9), 33–48 s | Thẻ nhãn nhỏ ("Khuyến nghị của mình", "suy ra từ định nghĩa", "pseudo-code") cách viền khung cờ giả định 7 px (S9) / 10–12 px (S5–S6, S3). Dưới ngưỡng 12 px | khả năng xem | minor |
| 59,9–64,0 s | Nhãn "5 giây" (băng vàng lỗi) bị nét đứng của đường A/B/E cắt ngang chữ "giây" trong lúc lặn vào mỏm E (khung 60,2 s). Chồng nhẹ, tự nhiên của đồ thị, nhãn vẫn đọc được | khả năng xem | minor |
| 47,9–48,15 s (I2) | Hàng `giây 44: B = 335 · C = 328 · D = 323` **xác nhận bị cắt**: gõ bắt đầu ≈47,8 s, tới "B = 335 · C =" ở 48,11 s rồi biến mất ở ≈48,15 s khi sang S7; người xem thấy mảnh dở dang ~0,25 s. Cũng là chữ thứ ba sát khung phụ đề (gap 10 px). Đồng ý với fact-check: **minor** (hàng không mang thông tin cần thiết cho VO; xoá hoặc gõ sớm ≥ 0,6 s) | khả năng xem / nội dung | minor |
| 42,9–48,4 s (S6) và 71,7–86,5 s (S9–S10) (I1) | **Phán quyết: minor, không phải major.** S6 ghi "Thêm backoff + jitter: vẫn kẹt ≈330" trong khi vẽ ba đường B, C, D; C là backoff **không** jitter (fact-check đã xác nhận theo `POLICIES`), không có chú giải C/D trên hình, và lời đọc cũng gộp "backoff và jitter". Lý do không major: (a) mọi số đúng và gắn "(mô phỏng)": D = 323 và C = 328 đều ≈330, nên kết luận "vẫn kẹt" đúng cho cả hai; (b) không có số nào dùng để khen/chê jitter; (c) người xem không bị dẫn tới kết luận kỹ thuật sai, chỉ thiếu thông tin. S9: hai con trỏ đo B với E (Δ = 235) trong khi khuyến nghị nói "giới hạn lần + giãn cách"; B chỉ có giới hạn lần. Số đúng, nhãn B/E đúng, nhưng so sánh không khớp câu khuyến nghị (đo D–E sẽ là 223). Đề xuất như fact-check: nhãn "C: backoff · D: backoff + jitter" ở S6 và đổi con trỏ sang D hoặc ghi "B (chỉ giới hạn lần)" ở S9 | nội dung | minor |
| 0–5,86 s | Hook là một khung **tĩnh 5,9 s** (chỉ con trỏ chớp, phụ đề đổi). Đạt luật 1 (đủ cờ, đồ thị, 2340 và 23,4×), tắt tiếng vẫn hiểu; nhưng rủi ro giữ chân vì không có chuyển động trước khi tua. Chỉ ghi chú. "Bình thường = 100" không được đánh dấu trên đồ thị ở khung 0 (trục đánh 0/400/800…): người xem không thấy mốc "bình thường" khi nghe "gấp 23,4 lần bình thường". Phụ đề cụm 2 ngắt "mô phỏng / này" (tách cụm "mô phỏng này") | khả năng xem | minor |
| (tài liệu) | `video/TREATMENT.md` kết thúc ở mục 7: **không có** phần "So với demo" mà phần đầu hứa viết cuối (producer gọi §10). DIRECTOR §11 yêu cầu so sánh; tôi tự so (mục dưới): đạt 4/6 sát ngưỡng. Nên bổ sung phần này vào TREATMENT | nội dung (hồ sơ) | minor |
| 21,3–21,5 s và vài cửa sổ 0,25 s khác | Foley (blip/tick) chạm −18 dBFS RMS, chỉ thấp hơn lời ≈4 dB tại một số cửa sổ (21,4; 26,5; 15,7); không vượt lời. Nhạc ổn định ở −32,4 dBFS, thấp hơn lời trung bình 13,7 dB (p10 = 9,8 dB ở ranh giới từ khi giọng dịu đi). Nền hum+nhạc+foley ≈ 8 dB dưới lời. Cần nghe để chắc không che từ | kỹ thuật (âm) | minor |

Không có blocker, không có major.

## Checklist

### Nội dung
- [x] Chữ/số trên màn hình khớp script/fact-check: đã xem toàn bộ 173 khung (0,5 s) + khung dày ở các chỗ chuyển; 2340, 23,4×, 100, 150/40, 600, 400/335, 330, 112→100, Δ = 235 đều khớp bảng delta fact-check. Tôi không kiểm lại nguồn.
- [x] Phụ đề: `.srt` = 34 cue burn + 1 cue outro; nối đủ, chữ đúng, số bằng chữ số; thuật ngữ đúng (backoff, jitter, circuit breaker, AWS). Cue burn-in cuối (cue 30) tắt ≈71,0 s và cue 31 hiện 71,66 s: khoảng trống không phụ đề 71,0–71,66 s nằm đúng khoảng lặng (VO kết thúc 70,46 s; producer ghi 70,6–71,7, thực tế 71,0–71,66, chênh nhẹ). Outro không burn vì câu đã hiện lớn trên hình; `.srt` vẫn có cue outro để nền tảng dùng: chấp nhận (DIRECTOR: burn-in thì `subtitles_<lang>.srt`).
- [~] Giọng TTS: ASR (faster-whisper medium) trên bản mix nghe đúng toàn bộ nội dung, nhưng lệch ở đúng các từ đã nêu trong `pronunciation.tsv` (xem mục con người phải nghe). ASR toàn file bỏ sót câu "Trong mô phỏng, chỉ khi thêm ngân sách retry… 112 req/s… từ chối sớm" (do Whisper chia cửa sổ 10 s); đã chạy lại riêng đoạn 55–72 s và đoạn này **có đủ trong âm thanh** ("…định 112 rách trên giây, rồi về 100, đổi lại một số dí quét bị từ chối sớm"). Whisper còn lặp ảo ở 76–82 s, không phải lỗi âm thanh (VO có một lần).
- [ ] Mô tả có dòng TTS/"làng hư cấu": chưa có `publish.md` (thuộc bước publish-prep). Trên hình đã có "Giọng đọc tạo bằng TTS (AI)" ở outro. Dòng "làng hư cấu" không áp dụng (series tech-shorts). Chân mô tả EXP phải chèn theo `series/tech-shorts/publish-notes.md`; cờ "tình huống giả định / mô phỏng" phải nổi bật ở mô tả.
- [x] Nhãn opinion: "Khuyến nghị của mình" trên hình S9 + lời đọc "khuyến nghị của mình"; suy luận "suy ra từ định nghĩa" ở S5; "pseudo-code" ở S3.
- [x] PII/nhạy cảm: không có; không tên công ty/sự cố thật; nguồn trích chỉ AWS Builders' Library và Google SRE (câu đã duyệt).

### Trung thực tình huống giả định (7)
- [x] Cờ "Tình huống giả định — mô phỏng, không phải sự cố có thật" có ở frame 0 và **mọi khung** đã xem (cả STOP, S7, outro). Đo pixel: tâm 539,5; khung x 179–900.
- [x] Số trên hình gắn "(mô phỏng)": hook, 100 client, Giây 10/15, B, "≈330 (mô phỏng)", E, "Giây 44 (mô phỏng)", dòng "số liệu từ mô phỏng". Hàng 3 số S6 không có "(mô phỏng)" nhưng nằm cạnh dòng có nhãn (fact-check cũng coi minor; hàng này lại bị cắt, xem I2).
- [x] Giả định mô hình (150 req/s, quá tải >150 còn 40 req/s) hiện ở S4–S5; VO "Nhưng mô hình giả định…" và câu cuối "kết quả phụ thuộc giả định này" + dòng hình "Phụ thuộc cách dịch vụ xử lý khi quá tải (giả định của mô hình)".

### Kỹ thuật
- [x] Định dạng, loudness, true peak: xem bảng Spec.
- [x] Khoảng lặng STOP: 54,2–55,3 s là **digital zero** (RMS −240 dBFS, peak 0) trên file xuất; 54,1–54,2 s còn đuôi −37 dBFS (chấp nhận). Lặng thứ hai 70,6–71,7: RMS −39 dBFS (chỉ hum rất nhỏ, đúng thiết kế).
- [~] Nhạc ≥ 12 dB dưới lời: trung bình đạt (13,7 dB), có đoạn giọng dịu thấp hơn nhưng nhạc ngay trong các kẽ từ. Xem minor foley.

### Khả năng xem
- [x] Luật 1: khung 0–5 s mỗi 0,2 s (25 khung) đồng nhất: cờ, tiêu đề "Dịch vụ lỗi 5 giây", đồ thị đủ x 180–900, con trỏ ở giây 44 (2340), ô đọc "Giây 44: 2340 req/s ≈ 23,4× (mô phỏng)", phụ đề. Không có cắt/phóng. Đẩy máy đầu tiên là S3 (12,2 s) sau khi đã chiếu đủ đồ thị; sau đó theo đầu vẽ rồi kéo ra toàn cảnh.
- [x] Không có chip mã tập (không "EXP-01" trong `texts.json` hay khung). Chữ số trong phụ đề và trên hình.
- [x] Căn giữa x=540 (đo mực, ngưỡng sáng, mọi khung 0,5 s): cờ 539,5 (173/173 khung); phụ đề 539,0–540,0 (148/148 khung có phụ đề); khối tiêu đề/công thức: chỉ lệch khi đang gõ/chuyển cảnh (6,0; 13,5–15,0; 27,5; 34,5; 74,0–74,5; 82,5 s), mọi khung nghỉ đều trong ±2 px quanh 540 (đạt ngưỡng ±2; không đo được sát ≤ 1 px do glow, fact: producer báo ±0,5); ô đọc nghỉ = 540,0; đồ thị x 180–900 đối xứng. Outro: tiêu đề/ô đọc cùng trục.
- [x] Vùng an toàn: chữ x 179–900 (cờ 179 là viền khung, bán kính nét), readout 189–890, phụ đề chữ 256–823, y ≥ 250 và ≤ 1440 (chữ). Khoảng trống hình dưới y≈1450 là vùng giao diện nền tảng.
- [~] Cỡ chữ và đọc được: phụ đề 40 px, tiêu đề lớn: tốt. Ô đọc/nhãn trục 26–28 px: nằm trong khoảng 19–30 px của STYLE.md, nhưng thấp hơn quy ước 30 px của series; ở cỡ điện thoại (≈ 0,36×) nhãn trục 26 px còn khoảng 9 pt, đọc được vì độ tương phản cao nhưng nhỏ. Dòng hạt nhân của ô đọc (28 px) đủ. Thời gian đọc: cue ≥ 1,59 s (cue 10) và 7 cue < 1,8 s (6, 10, 11, 12, 16, 17, 22; cue 12 đúng 1,80); không cue nào < 1,5 s; ≤ 2 dòng, ≤ 30 ký tự/dòng (dài nhất 30: "Giây thứ 15, dịch vụ khoẻ lại."). Cue không hiện sớm hơn giọng (lệch −0,10…0,00 s, tức hiện ≤ 0,1 s trước khi giọng bắt đầu).
- [x] Chồng hình: đã xem từng khung 0,5 s và các chuyển cảnh (33–36 s, 47,4–48,4 s, 59–64 s, 70–72 s); không chữ/khung đè nhau. Chỉ có các khoảng sát đã nêu ở bảng lỗi. Cờ tới nhãn: 7–12 px; khối "Giả định mô hình" tới HUD: 14 px; ô đọc tới phụ đề: 9–10 px (không đạt ngưỡng nội bộ nhưng không chồng).
- [x] Hook ≤ 3 s, tắt tiếng đọc được ("Dịch vụ lỗi 5 giây" + 2340 req/s ≈ 23,4× (mô phỏng) + phụ đề).
- [x] Không nhấp nháy: chênh độ sáng trung bình giữa hai khung liên tiếp tối đa 2,2/255; không có khung đen (blackdetect rỗng); độ sáng trung bình 14,6–21,3.

### DIRECTOR §11
- [~] Khác demo (tôi tự so `DEMO.md` với TREATMENT, vì TREATMENT thiếu phần so sánh): cấu trúc (kết quả đóng băng → tua → dựng; demo dựng tuần tự rồi mới đặt tên): **khác**; mở đầu (khung đã dừng đủ số; demo: chấm sáng, chùm tia vẽ sóng vuông): **khác**; kết (khoá khung hai con trỏ + khuyến nghị + outro; demo: ∞, kéo ra, đặt tên, tắt nguồn): **khác**; nhạc (108 BPM A Dorian, một nốt kẹt lặp, im lặng số hoàn toàn rồi hợp âm mở; demo: 96 BPM A minor → A major, hợp âm vô cực): **khác** về điệu/cấu trúc, nhưng cùng cử chỉ "nhạc cắt cứng ở STOP"; bước ngoặt/cảnh đặc trưng (STOP + vặn núm lặn vào một đỉnh + con trỏ đo hổ phách): **giống**; đường đi máy (khoá, đẩy, theo, kéo ra, lặn, kéo ra): **gần giống**. Tổng ≈ 4/6 khác: **đạt sát ngưỡng**, không còn dư. Ghi chú vào TREATMENT (minor ở trên).
- [x] Không có chữ ký LemoLab/"Opus 5.5": `grep -rniE "lemo ?lab|opus 5\.5" video/` (loại `out/`, `fonts/`, dòng `LIB=`) rỗng; không có trong `texts.json`; đã xem các khung cuối (outro chỉ có câu cố định + nhãn TTS).
- [x] CREDITS đầy đủ: STIX Two Text, JetBrains Mono (OFL), VCSL glockenspiel/vibraphone/vibraphone_bowed/marimba (CC0), foley tự tổng hợp, giọng VieNeu-TTS Hải Đăng, dữ liệu mô phỏng nội bộ; khớp `assets/LICENSES.md`. (Lưu ý nhỏ: `mix.py` có dùng glockenspiel; không thấy sample ngoài danh sách.)
- [x] Không có khung đen, không nhấp nháy; dung lượng 55 MB: chỉ ghi chú.

## Việc con người phải làm trước khi giao (nghe tai/xem)
1. Nghe toàn bộ VO một lần, tập trung các từ ASR nghe lệch: **"client"** (ASR nghe "C-Lion/C-Line"; kiểm giọng đọc "clai-ân" có tự nhiên không, 7,7–20 s); **"request"** (ASR "gí quét/dí quét/Bridgey chọn", kiểm "rí-quét" ở 8,8; 10–11; 18,8; 22,8; 63,0 s); **"req/s"** ("rếch trên giây", ASR nghe "rách/40z trên dây"; kiểm ở ≈ 27–29 s, 60 s, 55–58 s); **"backoff"** (ASR "bá corp", 43–45 s); **"jitter"** (ASR "cheater", 45–47 s); **"retry"** (ASR "Retree/Bridgey" ở 22,9 s và 50 s; kiểm có nghe là "ri-trai/ri-trai" nhất quán); **"AWS"** (48,5 s; kiểm "ây-đáp-liu-ét"); **"circuit breaker"** (79,7 s); số "23,4", "335", "330", "112".
2. Nghe 54–56 s (STOP im lặng → RUN relay: tiếng đầu tiên sau lặng không chói), 70,5–71,8 s (lặng thứ hai) và 21–22 s, 26–27 s (blip foley sát giọng).
3. Xem lại bằng mắt hàng chữ I2 (47,8–48,2 s), khung S9 (con trỏ B–E) trên màn hình điện thoại thật để quyết định có sửa I1/I2 trước khi đăng (đề xuất sửa trong một lượt cùng 9–10 px khoảng cách).
4. Bổ sung phần "So với demo" vào `video/TREATMENT.md`.
5. Publish-prep: chân mô tả EXP, dòng TTS, nhấn mạnh "tình huống giả định" ở mô tả; Facebook/TikTok/YouTube nhãn AI theo `publish-notes.md`.

## Sửa sau QA (2026-11-30, motion-producer) — CHƯA được kiểm độc lập lại

Bản `exports/exp01-mot-dong-retry-sap-day-chuyen.vi.mp4` đã dựng lại sau các minor trên. **Không phải kiểm tra độc lập**; `qa-reviewer` phải xem lại trước khi coi là xong. Lời đọc và mốc thời gian không đổi.

**Chữ mới/đổi trên hình (chỉ có hai chỗ là chữ mới thật sự):**
- I1a (S6): `C: backoff ·` / `D: backoff + jitter —` / `vẫn kẹt ≈330 (mô phỏng)` thay cho "Thêm backoff + jitter: vẫn kẹt / ≈330 (mô phỏng)" (nguyên văn đã được duyệt).
- I1b (S9–S10): `D = 323 · E = 100 · Δ = 223 req/s` và nhãn `Δ = 223` thay cho B/E, Δ = 235 (Δ tính từ `data.json`: D[44] − E[44]); nhãn đường ở S9 là D, E.
- Bỏ hàng `giây 44: B = 335 · C = 328 · D = 323` (I2).
- Thêm nét đứt + nhãn `100 req/s` ở S1–S5 (chữ có trong script).

**Đã xử lý theo từng mục:** (1) khối ô đọc dời lên: mực dòng 3 kết thúc y = 1321, khung phụ đề bắt đầu y = 1338 (cách 17 px; trước 9–10); khoảng nhãn trục tới ô đọc và giữa các dòng ≥ 12 px theo `check_layout.mjs --gap 12` (0 chồng, 0 sát, 0 ngoài vùng; 866 khung); (2) khung phụ đề kết thúc đúng y = 1440 (đo pixel: 1338–1439), chữ phụ đề dời lên 2 px; (3) thẻ nhỏ cách khung cờ ≥ 14 px (kiểm `--gap 14` không còn báo cặp thẻ–cờ); (4) nhãn "5 giây" có vùng trống: đường tải, lưới, con trỏ không cắt chữ (xem khung 60–64 s); (5) mốc "100 req/s"; (6) cue 2 = "Vậy mà trong mô phỏng này, / sau 44 giây", cue 31 giữ "mô phỏng này," cùng dòng; (7) foley hạ 4 dB tại 15,7 · 21,4 · 26,5 s (đo: −20,5 → −24,3 dBFS RMS tại 21,4 s); (8) true peak bản xuất −1,8 dBTP (trần limiter của mux đặt −1,9; trước sửa mix bản xuất −1,47 sau khi đổi foley, nên phải hạ).
**Đo lại trên file xuất:** −14,1 LUFS, LRA 2,4 LU, true peak −1,8 dBTP; 1080×1920, 24 fps, H.264 High yuv420p bt709, AAC-LC 48 kHz stereo; 86,54 s; tâm x: 172 phép đo ở 34 khung nghỉ (0–5 s mỗi 0,5 s, rồi mỗi cảnh) lệch tối đa 1,0 px; 35 cue (≥ 1,59 s, ≤ 2 dòng, ≤ 30 ký tự/dòng, thời điểm không đổi so với trước).
**Tài liệu:** `video/TREATMENT.md` đã có §10 "So với demo": 4/6 khác, hai mục giống là cảnh đặc trưng và đường đi máy (giữ nguyên, ghi rõ). Reviewer nên xem lại có chấp nhận 4/6 sát ngưỡng không.
**ASR (faster-whisper medium) trên bản mix xuất, chạy theo cửa sổ 0–26 / 26–56 / 55–72 / 71–86 s:** nghe đủ mọi nhịp (cả câu "112 … về 100 … từ chối sớm", "circuit breaker", outro); chỉ lệch ở các từ vay đã nêu ở mục "Việc con người phải làm" (client, request, retry, backoff, jitter, req/s). Lời đọc không đổi nên các mục nghe tai ở trên vẫn còn hiệu lực.
