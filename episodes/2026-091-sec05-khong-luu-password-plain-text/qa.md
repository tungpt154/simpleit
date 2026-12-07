# QA — 2026-091-sec05-khong-luu-password-plain-text

- **Bản kiểm:** `exports/sec05-khong-luu-password-plain-text.vi.mp4` (mp4 xuất ra, 3.474.971 byte), `exports/subtitles_vi.srt`, `exports/poster.jpg`
- **Đối chiếu:** `script.vi.md` v1.1, `fact-check.md` (đã áp dụng + delta T01–T38), `storyboard.md` (kể cả "Δ khi dựng"), `assets/audio/vo.vi/vo.json`, `pronunciation.tsv`, `research/code/output.txt`, `video/onscreen.json`
- **Người kiểm:** qa-reviewer (độc lập), 2026-12-07. Đo trên mp4 bằng ffmpeg/ffprobe: trích 170 frame (mỗi 0,5 s) cộng các frame chuyển cảnh, đo bounding box mực bằng PIL, quét 2044 frame cho nhãn "Ví dụ giả định" và chớp chuyển cảnh. Không dùng số đo của producer.
- **Kết quả vòng 1: FAILED** (0 blocker, 2 major, 9 minor). **Kết quả sau QA delta (cuối file, 2026-12-07): PASSED** (0 blocker, 0 major; còn mục NGƯỜI NGHE và mục chủ kênh). `status.yaml: gates.qa = passed`. Việc sửa thuộc motion-producer; QA không sửa video.

## Tóm tắt lỗi

| ID | Mức | Thời điểm | Lỗi |
|---|---|---|---|
| MAJ-1 | major | 17,2–22,83 s (nhịp 3a–3b) | Mũi tên nét đứt đè lên nhãn `site B` |
| MAJ-2 | major | 9,04–12,33; 12,33–≈14,8; 76,36–≈77,3; 78,7–≈80,0 s | Nhãn căn giữa bị lệch +32 đến +38 px khi chưa vẽ ✗/✓ (tâm mực 572,5–578 thay vì 540) |
| MIN-1 | minor | 22,83–≈28,5 s (nhịp 4a–4b) | Cụm chính lệch trái (tâm 322) ~5,7 s; đã khai báo trong storyboard |
| MIN-2 | minor | 31,29–40,55 s (nhịp 5) | Bố cục dồn lên trên, 55 % khung trống trong 9 s |
| MIN-3 | minor | 54,5–63,5 s (nhịp 7a–7b) | Danh sách xếp hạng dồn trái (tâm mực ≈ 485) |
| MIN-4 | minor | 19,3–22,83 s (nhịp 3b) | Chồng tiêu đề sát nhau: hai dòng cách 8 px, đè sát khung `site B` (44 px) và thẻ NIST |
| MIN-5 | minor | cả phim | Cỡ chữ dưới docs/04 (mục mở đã biết) |
| MIN-6 | minor | 12,33–15,49 s | Thẻ NIST 11 từ tiếng Anh chỉ 3,16 s (~0,29 s/từ) |
| MIN-7 | minor | 40,0 s | Highlight `chậm` chạm dấu `+` ở lề phải (2 px) |
| MIN-8 | minor | cả phim | Nền video (22,24,24) lệch nền poster/spec #0B0C0E (11,12,14) |
| MIN-9 | minor | cả phim | `pronunciation.tsv` thiếu `Follow`, `video` (outro); mọi dòng còn `ear?` |
| INFO | — | — | 11 chớp chuyển cảnh; moov ở cuối file; script v1.1 cột On-screen nhịp 8 còn dòng đã bỏ |

## Chi tiết lỗi và cách sửa

### MAJ-1. Mũi tên đè nhãn `site B` (nhịp 3a–3b, ≈17,2–22,83 s, ≈5,6 s)
Mũi tên đỏ nét đứt từ chip `password lộ` xuống ô đăng nhập chạy dọc x=540, xuyên qua chữ `site B` (y≈820–848), cắt giữa `t` và `e` (frame 19,4 / 20,5 / 21,5 s, crop 1:1). `check_layout` không bắt vì chỉ so hộp chữ với hộp chữ, không tính nét vẽ. Vòng khoanh quanh ô đăng nhập và ✗ chồng lên viền khung `site A` (y≈600) là chủ ý (khoanh/gạch), chỉ ghi nhận.
**Sửa nguyên văn:** "Không cho nét mũi tên đi qua hộp chữ `site B`. Chọn một trong hai: (a) đổi tuyến mũi tên sang x=640 (lệch phải nhãn, cách mép chữ ≥ 24 px) rồi cho mũi tên cong về ô đăng nhập; (b) dừng mũi tên ở mép trên khung `site B` (y≈790) và vẽ mũi tên thứ hai ngắn nằm dưới nhãn, từ y≈870 đến ô đăng nhập; hoặc ngắt nét đứt một đoạn ≥ 12 px quanh nhãn. Thêm vào `check_layout.mjs` kiểm giao nét mũi tên với hộp chữ."

### MAJ-2. Nhãn lệch tâm khi chưa có biểu tượng (luật 10 / docs/04: sai số ≤ 1 px)
Nhóm [biểu tượng + chữ] được căn giữa khi biểu tượng đã vẽ (đo 541–542,5), nhưng khe cho ✗/✓ được giữ sẵn nên chữ đứng lệch phải trước đó. Đo tâm nét mực (x) trên frame render:

| Phần tử | Khoảng lệch | Tâm đo được | Ghi chú |
|---|---|---|---|
| `OWASP: không lưu plain text` (2a) | 9,04–12,33 s (3,3 s) | 572,5–573,5 | ✗ không hề hiện ở 2a (chỉ có gạch chân), nên cả nhịp 2a chữ lệch phải 32,5 px; trong thẻ giấy trái 122 px, phải 57 px |
| `NIST: salted + hashed` (2b) | 12,33–≈14,8 s | 572,5 | ✓ vào ≈14,9 s |
| `Không plain text` (9a) | 76,36–≈77,3 s | 577,5 | ✗ vào ≈77,3 s |
| `Hash chậm + salt riêng` (9b) | 78,7–≈80,0 s | 577,5 | ✓ vào ≈80,0 s |

Mọi thứ khác đo đạt: tiêu đề nhịp 1 (539,5), thẻ `Ví dụ giả định` (539,5), `DB plain text` (539,5), khối bảng (539–539,5), phụ đề (539,5 ở mọi frame, cả hai dòng), outro thanh đỏ và nhãn TTS, khung/thẻ 180–900 (tâm 540), `cùng password`, chip `đăng nhập…`, thẻ nguồn, `Theo mình`/`đừng tự chế`.
**Sửa nguyên văn:** "Căn tâm nét mực của CHỮ tại x=540 ở mọi frame; ✗/✓ đặt ngoài lề trái của chữ và không tính vào tâm (hoặc vẽ ✗/✓ ngay từ frame đầu của beat trong 0,3 s để khối [biểu tượng + chữ] luôn là khối căn giữa). Chạy `check_ink.py` ở 10,0; 13,5; 76,8; 79,0 s, đích 540 ± 1."

### MIN-1. Nhịp 4a–4b lệch trái (≈22,83–28,5 s)
Chỉ có cột trái x185–459 (tâm 322) trong ~5,7 s; hai phần ba khung trống, trong khi đây là lúc VO giải thích "hash một chiều". Storyboard có ghi "hộp bao vẫn 180–900", nên không vi phạm luật 10, nhưng người xem thấy lệch. **Đề xuất:** vẽ sẵn viền xám nét đứt mờ của 4 khối từ 22,83 s để cụm nhìn đối xứng, hoặc dựng sơ đồ theo chiều dọc ở giữa (x 400–680) cho 4a–4b.

### MIN-2. Nhịp 5 dồn trên (31,29–40,55 s)
Thẻ 1 (y 400–660) chiếm đỉnh; y 660–1300 trống ~5 s đầu nhịp, thẻ 1 có nửa dưới trống trước khi ✗ hiện. Ảnh hưởng thẩm mỹ, không ảnh hưởng nội dung. **Đề xuất:** đặt thẻ 1 xuống tâm dọc y≈640, hoặc cho thẻ 2 hiện sớm.

### MIN-3. Nhịp 7a–7b dồn trái
Danh sách xếp hạng nằm trong khung 180–900 đúng, nhưng chữ lệch trái (tâm mực khối 485 ở 7a; ở 7c–7d còn nằm sát trái hơn). Hợp lệ theo storyboard (ngữ pháp danh sách); ghi để chủ kênh cân nhắc căn thẻ nhỏ hơn quanh 540.

### MIN-4. Chồng tiêu đề nhịp 3b sát nhau (19,3–22,83 s)
Đo trên frame render: hai dòng `Dùng password khác nhau` (y 1084–1128) và `cho mỗi dịch vụ` (y 1136–1184) cách **8 px** giữa nét mực (dấu `ỗ` ở dòng 2 không chạm descender `p`, `g` của dòng 1: khác cột x). Khoảng tới viền khung `site B` (y 1040) là 44 px, tới thẻ `NIST SP 800-63B-4` (y 1224) là 40 px. Xem ở 1:1 thì vẫn đọc rõ, không chạm. Đánh giá minor (`check_layout` báo "sát" đúng). **Sửa:** giãn dòng 2 thêm 10 px (line-height 1,22 → 1,35) và dời thẻ NIST xuống 14 px (đủ chỗ: phụ đề từ y 1332).

### MIN-5. Cỡ chữ
docs/04: nội dung ≥ 44 px, code ≥ 36 px, tiêu đề ≥ 64 px. Thực tế: tiêu đề nhịp 1 64 px (đạt); code 36–40 px (đạt); phụ đề 40 px; khối sơ đồ nhịp 4 và nhãn thẻ ~36 px; thẻ nguồn, "Rút gọn…", "(đơn giản hoá…)", chân khung code, `demo dùng`: 30 px (nhỏ nhất). Đây là mục mở đã biết (khung đối xứng 720 px); xin chủ kênh duyệt trong `publish.md`. Chữ trong thẻ giấy và danh sách 44–84 px, đạt.

### MIN-6. Thời gian đọc thẻ NIST
2b hiện cả hai thẻ từ 12,33 s tới 15,49 s (3,16 s): trích dẫn NIST 11 từ + nhãn. docs/04 ~0,3 s/từ → 3,3 s. Sát ngưỡng; thẻ OWASP đã được xem 3,3 s ở 2a nên người xem không cần đọc lại. Chấp nhận, ghi nhận.

### MIN-7. Highlight `chậm` (nhịp 5c)
Khung tô đỏ của `chậm` kết thúc cách `+` ≈ 2 px (frame 40,3 s) và sát dấu `:` bên trái. Không chồng chữ; nên thêm đệm 6 px mỗi bên.

### MIN-8. Màu nền
Pixel nền video (22,24,24); poster và spec `#0B0C0E` = (11,12,14). Tham số đã gắn `bt709`, `tv`. Cần producer kiểm cờ range khi ghép (đen bị nâng ≈ +11), poster sẽ tối hơn video. Không ảnh hưởng đọc.

### MIN-9. `pronunciation.tsv`
Thiếu `Follow` và `video` (câu outro cố định nói ra); `legacy` có trong bảng nhưng không được nói (chỉ trên hình). Mọi dòng còn `ear?` (chưa có người nghe). Thêm dòng + đưa vào danh sách nghe của `publish.md`.

### INFO
- Chớp chuyển cảnh: 11 lần (9,04; 12,33; 15,50; 22,83; 31,29; 40,58; 54,54; 63,50; 73,04; 76,38; 81,54 s), mỗi lần 4 frame (0,17 s), độ sáng trung bình từ ~30 lên ~150–170. Khoảng cách nhỏ nhất 2,4 s, nên không đạt ngưỡng 3 lần/giây; không có nháy mạnh liên tiếp. Chấp nhận; nếu chủ kênh nhạy cảm, hạ biên độ chớp.
- Cờ `faststart`: moov nằm cuối file (sau mdat). Nền tảng vẫn nhận; nên `-movflags +faststart` nếu muốn xem thử mượt.
- `script.vi.md` v1.1 cột On-screen nhịp 8 còn "Hash tốt không cứu được password yếu": việc đồng bộ script còn mở, **không phải lỗi video** (video và VO đã bỏ dòng này đúng như `fact-check.md`).
- Cue phụ đề ngắn 1,34 s: `trong thời gian ngắn.` (36,9 s) và `Theo mình, đừng tự chế:` (73,17 s). Storyboard đã chấp nhận; đọc được.

## Checklist chi tiết

### Nội dung
- [x] **Mở đầu đủ thông tin từ frame 0:** tiêu đề 2 dòng + thẻ `Ví dụ giả định` + khung `DB plain text` thấy cả hai mép (x180–900) + hai dòng bảng; không cận cảnh, không chip mã tập, không số bằng chữ. Hook đọc được khi tắt tiếng.
- [x] **Chữ trên hình khớp bảng T01–T38:** quét 170 frame, không có chữ lạ; không "log"; không tốc độ crack/benchmark/số %. Lưới chấm 5b/5c **đã bỏ** (nhịp 5 chỉ có hai thẻ chữ, tô `quá nhanh`/`chậm`, ✗/✓). T34 không hiện. T25 `đăng nhập: salt đã lưu → hash lại` chỉ nguồn S9 (không gán NIST). Nhãn `(đơn giản hoá, chi tiết salt ở bước sau)` có ở 4c (28,5–31,29 s). Không footage/ảnh (mọi hình vẽ bằng code).
- [x] **`Summer2026!`:** chỉ xuất hiện ở nhịp 1 (frame 0 đến 9,00 s). Quét 217 frame đầu: thẻ `Ví dụ giả định` có mặt ở **mọi** frame (đo pixel giấy trong vùng thẻ, 10.654 điểm ở cả 217 frame); từ frame 217 (9,04 s, chớp chuyển) trở đi không còn chuỗi này, và frame chớp 9,04–9,2 s đã xem 1:1: chỉ có thẻ OWASP mờ dần, không còn `Summer2026!`. Nhịp 6 giữ nhãn `Ví dụ giả định` (y 307–361) ở mọi frame, dù không còn bảng plain.
- [x] **Hex:** alice `salt=98fa271c...` / `hash=0a41e789cb3fc389...`; bob `salt=33fedfdf...` / `hash=7907787ca0561653...`: khớp từng ký tự `output.txt` dòng 6–7 (mục 3.9.6) và `onscreen.json`. Frame 44–54 s xem 1:1.
- [x] **Hai trích nguyên văn:** OWASP `Passwords should never be stored in plain text.` và NIST `Passwords SHALL be salted and hashed using a suitable password hashing scheme.` khớp `sources.md` S1/S2 và delta fact-check T06/T09 (đã xem 1:1 ở 11,0; 14,5; 15,0 s).
- [x] **Danh sách thuật toán:** `1 Argon2id`, `2 scrypt`, `3 bcrypt (legacy)`, `4 PBKDF2 (cần FIPS)` + `Theo OWASP, đọc 2026-12-07` (54,5–73 s); code 3 dòng `dk = hashlib.pbkdf2_hmac(` / `"sha256", pw_bytes,` / `salt, 600_000)` + `demo.py · trích đoạn`; `600,000 lần lặp · OWASP, đọc 2026-12-07`. Khớp `onscreen.json`.
- [x] **VO khớp script v1.1 và các cụm đã cắt:** `vo.json` nhịp 6 không còn "và chặn bảng tra dựng sẵn"; nhịp 8 chỉ còn "Theo mình, đừng tự chế: dùng thư viện hay framework có sẵn." Nhịp 3 "...nên dùng password khác nhau cho từng dịch vụ rất quan trọng."; nhịp 7 đúng nguyên văn M3. Phụ đề burned-in: so SRT với trường `text` của `vo.json` cho khớp từng ký tự (NFC); đối chiếu pixel ở 78,3–78,7 s: cue đổi đúng mốc SRT (78,61 s).
- [x] **Nhãn opinion:** "Theo mình" ở VO nhịp 8 và chip `Theo mình` trên hình (thẻ giấy sạch, không nguồn). Các nhịp khác không có ý kiến.
- [x] **PII/credentials:** không có; `alice`, `bob`, `Summer2026!` là dữ liệu giả có nhãn; không terminal, tab trình duyệt, đường dẫn máy.
- [ ] **Mô tả có dòng ghi chú TTS:** chưa có `publish.md` ở bước này. Bản nháp trong `storyboard.md` đã có dòng "Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS)." Dòng "làng hư cấu" không áp dụng (không phải series Đình Sinh). Nhãn TTS trong phim có ở outro. Việc còn lại thuộc `publisher-prep`.
- [ ] **Giọng TTS nghe đầy đủ:** **QA agent không nghe được âm thanh.** Xem mục "Phát âm tiếng Anh" bên dưới: cần người nghe.

### Kỹ thuật (ffprobe/ffmpeg)
- [x] 1080×1920, yuv420p, H.264 High, `bt709/tv`, **24 fps** cố định (2044 frame), AAC-LC 48 kHz stereo; ngoại lệ 24 fps của Lemo đã ghi ở docs/04. Thời lượng 85,20 s (≤ 100 s; tổng cả outro ≤ 88 s). Video 85,167 s / audio 85,20 s.
- [x] **Loudness (decode từ AAC):** integrated **−14,1 LUFS**, LRA 2,1 LU, true peak **−2,2 dBFS** (≤ −1,5 dBTP); max sample −2,2 dB, không clip.
- [x] **Hai khoảng lặng thật:** 54,108–54,650 s và 72,782–73,200 s (silencedetect −45 dB); trong khoảng 54,15–54,60 s mức −87 dB. Khoảng lặng cuối 84,97–85,2 s.
- [x] **Nhạc không át lời (đo, chưa nghe):** hồi quy mix = g·VO + phần dư; trong dải 200–1000 Hz (băng của giọng) bed ≈ −27 dB so với −16 dB của lời (cách ~11 dB, ở khoảng nghỉ 0,3 s giữa nhịp); trong < 200 Hz bed chỉ cách lời ~4 dB (bed là contrabass/cello trầm; loa điện thoại cắt phần này). Không thấy nhạc lấn dải giọng; vẫn cần người nghe xác nhận.
- [x] **SRT khớp vo.json:** 37 cue, tối đa 2 dòng × 30 ký tự (max đo được 30), nội dung khớp trường `text`; mốc cue khớp mốc `vo.json`.
- [ ] Moov ở cuối (xem INFO).
- [x] **License:** font Noto Sans, IBM Plex Mono, Source Serif 4 Italic đều SIL OFL 1.1, có file OFL trong `video/fonts/` và dòng trong `assets/LICENSES.md`; nhạc: `video/out/instruments.txt` ghi "Samples (CC0): VS Chamber Orchestra: Community Edition, Versilian Community Sample Library" khớp dòng CC0 trong LICENSES và CREDITS; foley tổng hợp bằng code; giọng Hải Đăng ghi tham chiếu `series/tech-shorts/voice.md`; không dùng ảnh/footage. Không phát hiện asset bên thứ ba thiếu license. (Đã không kiểm lại text license gốc trên mạng.)

### Khả năng xem
- [x] **Vùng an toàn:** nội dung nằm x 180–900 (đo mực 185–894), y 297–1256; phụ đề y 1332–1429 (≤ 1440), tối đa 2 dòng × 30 ký tự; outro nhãn TTS y 940–975; không gì ở y ≥ 1470.
- [x] **Phụ đề căn giữa:** mọi frame 539,5 (cả hai dòng); thanh đỏ outro 480–600 (tâm 540).
- [ ] **Chồng hình/chữ:** MAJ-1 (mũi tên đè `site B`). Các điểm khác đã xem ở 1:1 và chấp nhận là chủ ý: vòng khoanh chạm khung highlight `Summer2026!` ở 1b; vòng khoanh/✗ chạm viền khung ở 3b và ô đăng nhập; mũi tên nét đứt cắt viền khung nét đứt ở 1b. Không chồng chữ khác. Các frame chuyển cảnh/animation giữa chừng đã xem: 5,5; 6,0; 6,5; 9,04–9,2; 12,45–13,2; 19,4–20,3; 29,6–30,4; 63,55–64,6 s.
- [ ] **Căn giữa:** MAJ-2 (tâm chữ lệch tạm thời), MIN-1 (khai báo), MIN-3.
- [x] **Hook 3 giây đầu khi tắt tiếng:** có (câu hỏi + bảng + nhãn giả định).
- [x] **Nhấp nháy:** không (xem INFO).
- [x] **Nhịp 8 rất ngắn (3,0 s VO / 3,34 s hình):** thẻ giấy chứa chip `Theo mình` + `đừng tự chế` (cỡ 84 px, 4 từ), cộng phụ đề hai cue (1,34 s + 1,9 s). Đọc kịp; chữ trên hình ngắn hơn lời đọc nhưng không thiếu ý.

## Phát âm tiếng Anh: danh sách cần người nghe (ASR chỉ là kiểm sơ bộ, KHÔNG kết luận "đọc đúng")

Phương pháp: Whisper `language=en` (không prompt, `temperature=0`, beam 5) trên cửa sổ cắt từ `vo.vi.wav` quanh vị trí `words.json` (mốc căn Whisper-vi, lệch vài trăm ms; cửa sổ ±0 và ±0,3 s) và đọc lại `asr_diffs` của `vo.json`. Cửa sổ ngắn làm Whisper hay bịa ("Thank you for watching"), nên chỉ dùng như dấu hiệu. **Mọi mục đều cần người nghe.**

| Thuật ngữ (cột tts) | Xuất hiện | Kết quả ASR | Ưu tiên nghe |
|---|---|---|---|
| NIST (`NIST`) | 13,0 s; 16,0 s; phụ đề | Whisper-en: "No, he has to eat", "No IST", "S.E.S.T."; Whisper-vi (`vo.json`) 2 lần: "nơi IST", "nối ist" | **Cao.** Có dấu hiệu thêm âm trước "ist" (hoặc đọc thành "ni-ist" thay vì "nist"). Thử `nist` / `N I S T` |
| salt (`sawlt`) | 41,4; 46,7; 48,8; 52,7; 79,6 s | Whisper-en nghe "salty" ở **4/4** cửa sổ; Whisper-vi cũng "salty" 4 lần | **Cao.** Có thể thừa âm cuối "-ty" hoặc tròn môi sai. `tsv` đã dặn: nếu sai thử `sorlt` |
| salted (`salted`) | 14,6 s | en: "salted for hash" (1 lần đúng), vi: "sorted"/"Saotid" | Cao |
| FIPS (`fipps`) | 62,6 s | en: "Epyx", "HiKiKan Fx"; vi: "Fx" | **Cao.** Không nghe ra "fips" |
| PBKDF2 (`P, B, K, D, F, 2`) | 60,6; 64,0; 70,7 s | en: "FBK-DF2", "VBK-DF", "pbk df-2" (chữ đầu P nghe như F/V) | Cao: kiểm chữ P, và số 2 đọc "two" hay "hai" |
| scrypt (`ess crypt`) | 58,6; 59,4 s | en: "script" (2 lần), "be creeped" | Cao: có phân biệt với "script"? |
| bcrypt (`be crypt`) | 59,9 s | en: "bcrypt for the old system" (đúng ở cửa sổ ±0,3 s); cửa sổ ±0: "decrypt" | Trung bình |
| OWASP (`oh wasp`) | 9,3; 55,2 s | en: "OWASP.com" (1/4); "Oh what's this all?", "or what's bizarre", "Hey, OWASP" | Cao |
| Argon2id (`Argon two ID`) | 57,0; 68,8 s | en: "Argon2id", "Argon 2 ID" (đúng), "Agam to ID", "add them to ID" | Trung bình |
| plain text (`plain text`) | 4,9; 12,2; 78,0 s | en: "plaintext" (nhịp 2), "looping text", "playing Dex", "loop line text"; vi nhịp 1: "upland" | **Cao** (xuất hiện 3 lần + phụ đề + tiêu đề): âm "lưu plain" liền nhau |
| hash / hashed | 24,0; 79,0 s ... | en: "Do you hash?", "hashtag", "Liu has had", "Salted and hashed" | Trung bình (nghe "hash" không bị thành "hat/hast") |
| SHA-256 (`S H A hai trăm năm mươi sáu`) | 32,6–34,1 s | en: "SHA256", "as fast as the SHA-256" | Thấp: đúng theo ASR; vẫn nghe nhịp |
| password, database, user, site, demo, framework, Follow, video | nhiều | en: "password", "new database", "Hi user", "a framework", "Demo using PBKDF2", "Follow", "new videos" | Thấp |
| Python (`Python`), alice, bob | 67,7; 1,4; 1,9 s | en: Python không bắt được (rỗng); "Alistair"/"Alice", "Ba-bop"/"Bob" | Trung bình |
| legacy | — | Không nói trong VO (chỉ trên hình) | — |

**Kết luận phần phát âm:** chưa đủ bằng chứng để nói "đọc đúng" ở bất kỳ thuật ngữ khó nào. Cần một người nghe toàn bộ VO, tập trung vào năm điểm: **NIST, salt/salted, FIPS, PBKDF2 (chữ P), scrypt**; cộng nhịp ngắt câu tự nhiên (nhịp 7 dày thuật ngữ, 18,2 s).

## Việc cần làm trước khi chuyển bước

1. **Sửa MAJ-1 và MAJ-2** (video, motion-producer), render lại, QA đo lại (đo tâm mực ở 10,0; 13,5; 76,8; 79,0 s; xem 1:1 các frame 17–23 s). Theo quy ước `production-lemo.md`, sửa hình sau QA = chưa qua QA độc lập, cần QA chạy delta.
2. Người nghe VO theo bảng phát âm; nếu NIST/salt/FIPS/PBKDF2 sai, tạo lại `vo.json` (đổi biến thể ở `pronunciation.tsv`) và dựng lại mọi mốc.
3. (minor) MIN-1 đến MIN-9.
4. Đồng bộ `script.vi.md`: gỡ dòng "Hash tốt không cứu được password yếu" khỏi cột On-screen nhịp 8 (việc script, không phải video).
5. `publisher-prep` làm `publish.md`: dòng TTS, danh sách nghe (gồm cả `Follow`, `video`), khai báo AI cho giọng TTS theo nền tảng.

## Sửa sau QA (motion-producer, 2026-12-07) — chưa qua QA độc lập, cần QA chạy delta

- MAJ-1: nhãn `site A`/`site B` đổi sang căn trái trong khung (x=212); mũi tên nét đứt giữ x=540 và không còn cắt chữ. Đã xem frame 17,6 / 19,0 / 20,5 / 22,5 ở khổ gốc. (`check_layout` vẫn chỉ so hộp chữ/dấu; chưa mở rộng sang nét vẽ — việc còn lại, kiểm bằng mắt.)
- MAJ-2: chữ `OWASP: không lưu plain text`, `NIST: salted + hashed`, `Không plain text`, `Hash chậm + salt riêng` căn tâm 540 ở mọi frame; ✗/✓ nằm ở lề trái chữ, không chiếm khe. Đo tâm mực trên mp4 xuất ra: 10,0 s = 539,5; 13,5 s = 539,5; 76,8 s = 539,5; 79,0 s = 539,5. Cỡ chữ nhịp 9 tự co theo `fit` (rộng ≤ 540) để dấu nằm trong x ≥ 180.
- MIN-8 (nền): bộ mã hoá trung gian gắn range sai khiến mux nén range hai lần; nay trung gian là yuvj444p full range/bt709, nền đo trên mp4 = (10,10,12) ≈ #0B0C0E.
- moov: thêm `-movflags +faststart` (build.sh và sau loudnorm).
- Nhịp 5 dời xuống (thẻ tại y 470 và 880); danh sách 7a–7b dịch phải 30 px cho cân; tiêu đề nhịp 3b pitch 62 (hết dòng sát 8 px). Nhịp 4a–4b giữ như storyboard.
- NIST 2b cắt sớm hơn (12,10 s thay 12,30 s): giữ trọn 3,4 s (từng là 3,2 s).
- `pronunciation.tsv`: thêm `Follow`, `video`.
- Không đổi chữ nội dung, không đổi giọng đọc. Script v1.1 nhịp 8 còn dòng đã bỏ: việc của scriptwriter.
- Số cuối: −14,1 LUFS, true peak −2,2 dBFS, 85,2 s. `gates.qa` giữ nguyên.


## QA delta (qa-reviewer độc lập, 2026-12-07) — bản render mới 85,2 s / 24 fps

Phương pháp: tự đo lại trên mp4 mới (không dùng số của producer): ffprobe/ffmpeg, trích 170 frame (mỗi 0,5 s) + 66 frame ở 6 fps quanh 9–15 s và 76–81 s + 230 frame đầu ở 24 fps; đo pixel bằng PIL; xem bằng mắt mỗi nhịp con ít nhất 1 frame (1,0; 6,0; 10,5; 13,5; 14,5; 17,5; 20,5; 22,5; 24,5; 27; 30; 33; 36; 39; 42; 46; 51; 53; 56; 60; 64; 67; 70; 74; 75; 77; 79; 82; 84; 84,5 s) và crop 1:1 (760×1000) ở 17,6 / 19,0 / 22,5 s.

### Kết quả theo mục
- [x] **MAJ-1 đã sửa.** Nhãn `site A`/`site B` căn trái trong khung (x≈212); mũi tên nét đứt x=540 chạy từ chip `password lộ` qua nhãn `thử` xuống ô đăng nhập, không còn đi qua chữ nào. Crop 1:1 ở 17,6 / 19,0 / 22,5 s: không chồng. ✗ chạm viền khung `site A` và vòng khoanh chạm ô đăng nhập là chủ ý (đã ghi vòng 1).
- [x] **MAJ-2 đã sửa.** Tâm mực chữ đo ở 6 fps: `OWASP: không lưu plain text` (9,17–12,0 s) = 539,5 ở MỌI frame (x 270–809, kể cả frame chưa có ✗); `NIST: salted + hashed` (12,17–14,83 s) x 341–738 = 539,5 ở mọi frame; `Không plain text` (76,33–80,83 s) x 345–734 = 539,5, trước và sau khi ✗ vào; `Hash chậm + salt riêng` (78,67–80,83 s) x 272–807 = 539,5. ✗/✓ nằm ở lề trái chữ, x ≥ 180 (✗ nhịp 9 ≈ x 276). Nhịp 9 chữ tự co không vượt khung.
- [x] **Nền/màu:** nền mọi frame = (10,10,12) (168/170 frame mẫu; 2 frame còn lại là chớp chuyển cảnh), poster (11,12,14): chênh ≤ 2 mức, chấp nhận. Vùng nền trống đồng nhất một giá trị (không banding); max 255/min 0 chỉ ở chớp và thẻ giấy. Trung gian full range không làm đen bị nâng (so với 22,24,24 ở vòng 1) và không clip trắng; tương phản chữ/nền đạt (chữ #ECEAE4 trên #0B0C0E; mực tối trên thẻ giấy).
- [x] **Faststart:** `moov` ở byte 36, `mdat` ở byte 60382 (moov trước mdat).
- [x] **Kỹ thuật:** 1080×1920, yuv420p, tv/bt709, H.264, 24 fps, AAC; 85,20 s (video 85,167 s). Loudness từ AAC: integrated −14,1 LUFS, LRA 2,1 LU, true peak −2,2 dBFS (≤ −1,5). Ba khoảng lặng: 54,108–54,650; 72,782–73,200; 84,968–85,2 s. Số khớp vòng 1, nên giọng đọc không đổi (không phát hiện khác biệt).
- [x] **Bố cục các nhịp đã đổi (xem frame gốc):** nhịp 5 (thẻ y≈470 và ≈880 ở 33/36/39 s): cân, không chồng, không dồn trên như vòng 1 (MIN-2 hết). 7a–7b (56/60 s): danh sách xếp trong x 180–900, không chạm chip/ngày đọc; đọc cân hơn (MIN-3 giảm). 3b (20,5/22,5 s): hai dòng tiêu đề cách nhau thoáng, cách khung `site B` và thẻ NIST không chạm (MIN-4 hết). Không có chữ/nhãn/khung chồng nhau ngoài chủ ý ở các frame đã xem. Nhịp 4a–4b vẫn lệch trái (MIN-1, đã khai báo trong storyboard, không đổi).
- [x] **Thẻ NIST 2b:** cắt ở 12,10 s, giữ ≈3,4 s (≈0,31 s/từ cho 11 từ): đạt ngưỡng ~0,3 s/từ (MIN-6 hết).
- [x] **Chữ trên hình khớp bảng đã fact-check:** không lưới chấm 5b/5c; không `Hash tốt không cứu được password yếu`; không crack/benchmark/% ; hex alice `salt=98fa271c...`/`hash=0a41e789cb3fc389...`, bob `salt=33fedfdf...`/`hash=7907787ca0561653...` đúng; `Theo mình` + `đừng tự chế` còn (nhãn OPINION); `Theo OWASP, đọc 2026-12-07`, `600,000 lần lặp · OWASP, đọc 2026-12-07`, `demo.py · trích đoạn`, `(đơn giản hoá, chi tiết salt ở bước sau)`, `Rút gọn từ một lần chạy thật` có mặt.
- [x] **`Summer2026!`:** quét 24 fps frame 0–216 (0–9,0 s): thẻ `Ví dụ giả định` có mặt ở 217/217 frame (không frame nào thiếu, kể cả frame 0). Từ frame 217 (9,04 s, chớp) không còn highlight đỏ/chuỗi này; frame chớp 217–219 xem được: chỉ có thẻ OWASP mờ dần. Không xuất hiện lại sau đó.
- [x] **Phụ đề:** 37 cue, tối đa 2 dòng × 30 ký tự (đo NFC, max 30), khớp các frame đã xem; căn giữa; y trong vùng an toàn; outro (nhãn TTS + thanh đỏ + câu Follow) căn tâm 540.
- [x] **Chớp/flicker:** vẫn 11 chớp chuyển cảnh xám (đỉnh ≈ mean 170), cách nhau ≥ 2,4 s; không đổi so với vòng 1; chấp nhận.
- [x] **PII/credentials:** không có; không terminal/tab.
- [x] **Hook 3 s tắt tiếng:** có (tiêu đề + thẻ giả định + bảng alice/bob).

### Còn mở nhưng KHÔNG chặn gate
- **MIN-1** nhịp 4a–4b lệch trái (khai báo storyboard); **MIN-5** cỡ chữ dưới docs/04 (chờ chủ kênh duyệt trong `publish.md`); **MIN-7** highlight `chậm` sát `+` (chưa xem lại ở 40,3 s trong delta; frame 36 và 39 s không có highlight; giữ minor); **MIN-9** `pronunciation.tsv` đã thêm `Follow`, `video`, vẫn `ear?`.
- `script.vi.md` v1.1 cột On-screen nhịp 8 còn dòng đã bỏ: việc đồng bộ của scriptwriter (không phải lỗi video).
- Dòng ghi chú TTS ở mô tả: thuộc `publisher-prep` (`publish.md` chưa có).

### Bắt buộc người nghe trước publish-ready (không chặn gate; QA agent không nghe được, ASR không đáng tin)
Ưu tiên nghe (cao đến thấp): (1) **NIST** ≈13,0 và 16,0 s (nghi thêm âm "ni-ist"); (2) **salt/salted** ≈41,4 / 46,7 / 48,8 / 52,7 s (và 14,6 s, 79,6 s; nghi "salty"); (3) **FIPS** ≈62,6 s; (4) **PBKDF2** ≈60,6 / 64,0 / 70,7 s (chữ P, "two"/"hai"); (5) **scrypt** ≈58,6 / 59,4 s (phân biệt với "script"); (6) **plain text** nhịp 1 (≈4,9 s), nhịp 2 (≈12,2 s), nhịp 9 (≈78,0 s); (7) **OWASP** ≈9,3 / 55,2 s; (8) **Argon2id** ≈57,0 / 68,8 s; (9) **bcrypt** ≈59,9 s; (10) **Python** ≈67,7 s; (11) **nhịp ngắt nhịp 7** quanh 18,2 s của nhịp (≈54,7–72,9 s) có tự nhiên không; (12) **nhạc có lấn lời** không (đo: bed cách lời ≈11 dB ở 200–1000 Hz; < 200 Hz chỉ cách ≈4 dB, loa điện thoại cắt phần này). Nếu NIST/salt/FIPS/PBKDF2 sai: đổi biến thể trong `pronunciation.tsv`, tạo lại `vo.json`, dựng lại mốc, rồi QA delta lần nữa.

### Kết luận QA delta
Không còn blocker/major ngoài mục người-nghe và chủ-kênh. **gates.qa = passed** (có điều kiện: người nghe VO theo bảng trên trước publish-ready; cỡ chữ chờ chủ kênh).
