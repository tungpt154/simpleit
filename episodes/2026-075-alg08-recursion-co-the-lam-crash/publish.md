# Publish — 2026-075-alg08-recursion-co-the-lam-crash

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng. **Trạng thái: CHƯA ĐƯỢC PHÉP `publish-ready`. `gates.qa` hiện là `failed` (lý do còn lại duy nhất: cỡ chữ dưới docs/04, major #2, chờ chủ kênh quyết ngoại lệ). Tập chỉ sang `publish-ready` khi chủ kênh quyết và gate `qa` được đặt lại hợp lệ.** File này soạn trước theo yêu cầu của người điều phối; không có nghĩa là gate đã qua.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml` (`gates.fact_check: passed`). Script v1 (2026-12-06): 0 blocker, 0 major, 4 minor (m1–m4), 3 nit (n1–n3). Lead đã áp m2 ("Với giới hạn mặc định, máy không sập"), m3 ("CPython không tối ưu tail call" + S8) và n2 vào script; m1 (nhãn nhịp 2 `FACT [S1 gián tiếp, E1 B, C]`) và m4 (tách hai tầng "lý do 2009" / "hiện tại docs 3.14" ở nhịp 8) đã áp trên hình. Delta chữ trên màn hình: passed (0 blocker, 0 major; nit d1 "cỡ 100000", d2 "docs 3.14, chưa quét 3.15", d3 "làm tràn C stack"). d1 đã xử lý (hình ghi "cỡ 100000 lời gọi lồng nhau", theo QA delta).
- QA: **`failed`** theo `status.yaml` (`gates.qa: failed`) và verdict hiện hành ở đầu `qa.md` (QA delta 2026-12-06): **chỉ còn 1 mục chặn là major #2 (cỡ chữ dưới docs/04, ngoại lệ chủ ý của storyboard #6, chưa có duyệt bằng văn bản của chủ kênh)**. Đã đóng: #3 (bộ đếm nhịp 6), #4 (khung trích dẫn nhịp 8); #1 (phát âm) chuyển sang danh sách nghe của chủ kênh. Phần "Bản QA ban đầu (lỗi thời)" trong qa.md (verdict "2 major, 3 minor", 77,53 s) không còn hiệu lực. Theo qa.md: khi chủ kênh duyệt ngoại lệ cỡ chữ (hoặc tăng cỡ), đặt `gates.qa: passed` **với điều kiện nghe**.
- **`stage` trong `status.yaml` đang là `production`** (chưa lên `qa`; `pillar`, `format`, `owner` trống; `updated: 2026-12-06`). Publisher-prep không sửa `status.yaml`.
- **Không chuyển sang `publish-ready`** cho tới khi: (1) chủ kênh quyết ngoại lệ cỡ chữ (hoặc yêu cầu sửa và QA kiểm lại); (2) gate `qa` được đặt lại hợp lệ; (3) chủ kênh đã nghe checklist dưới đây; nếu nghe sai thì sửa `pronunciation.tsv`, render lại nhịp liên quan, QA lại.
- Mốc thời gian lấy theo `video/words.json` (Whisper trên VO hiện hành) đối chiếu `assets/audio/vo.vi/vo.json` (10 nhịp + outro, `gap` 0,3 s, **tổng lời đọc 75,94 s**, outro 73,14–75,94 s, phim 77,08 s theo qa.md = 75,94 + giữ khung cuối ≈ 1,14 s). `t0` của **từ đầu mỗi nhịp** trong words.json sớm hơn `start` của nhịp khoảng 0,5 s (vd. nhịp 2: `start` 6,70 s, từ "Mỗi" ghi 6,20 s); dùng `start` của nhịp cho từ đầu nhịp. Cột "planned" của script, mốc "ước lượng" của script (≈ 78–84 s) và `video/TREATMENT.md` (viết cho bản lời đọc cũ 76,34 s: outro 73,54) **không dùng**.
- Caption/mô tả dưới đây chỉ dùng chữ và số của script (đã áp delta fact-check), của hình đã qua fact-check và `research/code/output.txt` (E1). Chúng **chưa được fact-checker đọc lại với tư cách văn bản đăng bài**.
- Tập thuộc chuỗi 210 tập công nghệ: chân mô tả, hashtag, quy ước lấy từ `series/tech-shorts/publish-notes.md`. **Không** dùng dòng "làng hư cấu", hashtag Đình Sinh, hay dòng "tình huống giả định" của tập EXP.

## Điều kiện còn mở và checklist nghe tai

QA không nghe được âm thanh; các điểm dưới đây lấy từ ASR (Whisper) trong `asr_diffs` của `vo.json` và `heard` trong `words.json`. `pronunciation.tsv`: các dòng thuật ngữ ghi "đã nghe qua Whisper 2026-12-06" (**chưa ai nghe trực tiếp**), số 100000/1000/100 ghi `ok`. Nghe liền toàn bộ lời đọc 0,00–72,54 s, rồi outro 73,14–75,94 s, rồi xem lại một lượt tắt tiếng. "tts" = chữ trong `pronunciation.tsv`/`tts_text`.

**Ưu tiên cao (qa.md: CPython, except; thêm các chỗ Whisper nghe sai làm đổi nghĩa):**

- [ ] **"CPython" (tts "xi Python"; qa.md: đọc "xi Python").** Nhịp 4: 18,50–18,98 s ("Nhưng CPython chặn…", Whisper nghe đúng "CPython") và 23,92–24,72 s ("mặc định của CPython", Whisper đúng). Nhịp 8: 50,18–50,66 s ("vì CPython không tối ưu tail call", Whisper đúng). **Nhịp 10: 66,60–67,10 s ("xi Python cho khoảng 1000 chỗ"), Whisper nghe "xin Python".** Nhịp 10 là **đoạn ghép từ lần tạo trước** (xem mục kế). Nghe có ra "xi Python/C-Python" hiểu được, nhất là câu then chốt "mặc định của CPython".
- [ ] **"except" (tts "ếch xép"), nhịp 5, 30,98–31,44 s** ("bắt được bằng try và ếch xép"). Whisper nghe **"Accept"** (và "Try" 30,52–30,82 s). Nghe có ra "except" không, hay thành "accept" (đổi nghĩa). Trên hình là `except RecursionError:`.
- [ ] **Nhịp 10 là đoạn ghép (`vo.json` ghi chú):** `beat_10.wav` lấy từ lần tạo trước (cùng seed 0, cùng độ dài 8,24 s) rồi ghép vào `vo.vi.wav`. **Nghe chỗ nối ở biên đầu 64,30 s và biên cuối 72,54 s**: có click, đổi âm sắc/nhịp so với các nhịp khác không. QA đã đo biên độ biên ≤ 10/32768 (không click về số đo), bắt đầu 64,3 s khớp phụ đề; chưa ai nghe.
- [ ] **"RecursionError" nhịp 10, ≈ 68,82–70,24 s** ("Vượt thì RecursionError"). Whisper nghe **"thí vi Cursion Error"** (`asr_diffs`: "thì recursionerror" → "thí vi cursion error"). Nghe có ra "RecursionError" rõ không (từ khoá của câu kết). Ở nhịp 4 (26,62–27,50 s) và nhịp 5 (28,26–28,86 s) Whisper nghe "Recursion Error" (đọc đúng ý, qa.md chấp nhận).
- [ ] **"Python báo lỗi", hook, 5,64–6,26 s.** Whisper nghe "quay thần bảo lỗi" (từ "Python" bị nghe thành "quay thần"). Đây là câu chốt của hook (cả 3 nền tảng, tắt tiếng thì có phụ đề). Nghe có ra "Python báo lỗi" không. Cũng nghe "100 nghìn" ("một trăm nghìn") 4,94–5,64 s, và "n" ("en") 1,28–1,60 s; 2,90–3,06 s; 4,54–4,80 s.

**Các từ Whisper nghe sai khác (nghe để chắc, có phụ đề):**

- [ ] **"Guido" (tts "Guido van Rossum"; pronunciation.tsv ghi dự phòng "Ghi-đô van Rót-sưm")**, nhịp 8, 52,28–52,60 s: Whisper nghe **"Widow Van Rossum"**. Tên người tạo Python; nghe nếu bị đọc thành "Widow" thì sửa.
- [ ] **"tràn" 19,94–20,46 s** (nhịp 4, "stack tràn", Whisper "chàn"); **"mặc định" 23,32–23,76 s** (Whisper "mặc bệnh"); **"Vượt" 24,94–25,04 s** (Whisper "Vờ giới hạn"). "mặc định của CPython" là câu then chốt (m2 của brief): nghe có rõ "mặc định" không.
- [ ] **"dừng" 36,98–37,20 s** (nhịp 6, "điều kiện dừng đúng", Whisper "rừng"); **"giới hạn" 40,04–40,56 s** (Whisper "dưới hạn"). Nghe có đổi nghĩa không ("rừng" / "dưới").
- [ ] **"sập" 32,98–33,50 s** ("Với giới hạn mặc định, máy không sập"): Whisper nghe đúng; nghe để chắc vì đây là câu "không sập" đã qua fact-check (m2).
- [ ] "tail call" nhịp 8: 48,50–48,88 s và 51,18–51,86 s (Whisper nghe đúng); "stack trace" 55,86–56,40 s (đúng); "debug" 57,00–57,18 s (đúng); "call stack" nhịp 2: 9,60–10,12 s (đúng); "try" 30,52–30,82 s (Whisper "Try").
- [ ] **Hai khoảng lặng thiết kế 17,92–18,22 s (trước "Nhưng CPython…") và 57,40–57,68 s (trước nhịp 9, OPINION)** theo qa.md/BUILD-NOTES (silencedetect −60 dB; nhạc + foley + hum = 0): nghe có tự nhiên không, có giống mất tiếng không. (qa.md bản cũ ghi 57,56–57,84 s, đã lỗi thời; dùng 57,40–57,68 s.)
- [ ] **Outro 73,14–75,94 s** (giữ khung cuối tới 77,08 s): đúng câu "Follow kênh và ấn thích để không bỏ lỡ video mới!", không tiếng thừa. Cảnh cuối có nhãn "Giọng đọc tạo bằng TTS (AI)".
- [ ] **Nhạc và mix:** chưa ai nghe (BUILD-NOTES "Chưa nghe mix": kiểm **drop ở 19,125 s**, hai khoảng lặng, cân bằng nhạc/lời). Theo TREATMENT nhạc dưới giọng ≈ 14 dB (kế hoạch, chưa có số đo mix trong qa.md). Nghe thêm "rung ở ≈ 19,1 s" và "glitch 3 khung ≈ 26,4 s" (qa.md: đã khai báo, nhẹ).

**Nếu nghe sai** (đặc biệt "CPython", "except", "Guido", "RecursionError" nhịp 10): sửa cột `tts` trong `pronunciation.tsv`, tạo lại nhịp liên quan (**nhịp 10 hiện là đoạn ghép từ beat cũ cùng seed**, nếu tạo lại phải kiểm lại độ dài và chỗ nối), chạy lại timing, render, QA lại; sau đó ghi lại trạng thái trong tsv. **Không sửa phụ đề cho khớp một lời đọc sai** (phụ đề ghi "CPython", giọng đọc "xi Python" là chủ ý). Agent publisher-prep không sửa `pronunciation.tsv`, video, script hay qa.md.

### Các mục mở chờ chủ kênh quyết

- [ ] **Cỡ chữ dưới docs/04 (mục chặn duy nhất của gate QA, major #2).** Theo qa.md và `video/TREATMENT.md`: **tiêu đề ≈ 44–52 px** (spec ≥ 64), **phụ đề 40 px**, nhãn/chú thích/nội dung **30–40 px** (spec ≥ 44), **code 30–34 px** (spec ≥ 36; code on-screen 34 px theo TREATMENT). Nhãn nguồn `FACT [...]` và dòng chú thích 30 px nhỏ trên điện thoại; khung đối xứng 720 px hạn chế tăng cỡ. Ngoại lệ có ghi trong storyboard (#6) nhưng **chưa có duyệt bằng văn bản**. Chủ kênh duyệt ngoại lệ hoặc yêu cầu tăng cỡ (nếu tăng cỡ: render lại, QA kiểm lại bố cục, tâm x=540, chồng chữ). Kiểm trên điện thoại thật, nhất là `0` và `O` trong code (`IBM Plex Mono`) và nhãn nguồn.
- [ ] **Style `hologram-hud` (Lemo-Opuscar) với engine tự viết:** thư viện Lemo trên máy là sparse clone, **không có `demo/engine/holo.js`**; `engine.js`/`film.js` **dựng riêng** theo STYLE.md §10 (TREATMENT §0). Font demo (Rajdhani) thiếu tiếng Việt nên dùng **Chakra Petch** (chữ) + **IBM Plex Mono** (code/số), cả hai SIL OFL 1.1 (`assets/LICENSES.md`). TREATMENT ghi khác demo 6/6 mục. Chủ kênh quyết chấp nhận độ lệch khỏi demo (font, engine, khổ dọc, 24 fps). `video/fonts/` không commit, tải bằng `video/tools/fonts.sh`; chưa kiểm file OFL đi kèm.
- [ ] **24 fps chưa thử trên nền tảng thật** (docs/04: 24 fps là chuẩn Lemo, chưa xác nhận với từng nền tảng, thử đăng nháp trước). Bitrate video rất thấp (≈ 770 KiB cho ≈ 77 s theo qa.md bản đầu; chưa đo lại bản mới): xem **banding** trên điện thoại ở cả ba app; UI nền tảng so với phụ đề (đáy phụ đề y ≈ 1435, vùng UI đáy bắt đầu y 1470 theo qa.md).
- [ ] **QA nit/minor còn lại (không phải blocker; theo qa.md, kèm mốc):**
  - **Chưa xem hết mọi khung chuyển (sweep) ở độ phân giải đầy đủ** (qa.md "Chồng hình/chữ"; BUILD-NOTES: chưa xem nguyên khổ nhịp 6, 8, 9, 10 trên mp4 cuối, đã xem dạng tấm ghép).
  - **Thanh quét chuyển cảnh ≈ 28 s (nhịp 4–5)**, x 90–990, y ≈ 1480: đã khai báo, không chồng chữ (qa #5).
  - **0–3 s:** nửa dưới khung (y > 1500) trống, bố cục dồn lên phần trên (qa nit #6, hợp lý vì vùng UI nền tảng). Hook đủ thông tin từ khung 0.
  - **Glitch 3 khung ≈ 26,4 s và rung ≈ 19,1 s** (đã khai báo, nhẹ; không có nhấp nháy mạnh).
  - **Cụm 34 của srt (outro) có trong srt nhưng không burned-in** (nit #7): khi upload srt rời, xem preview tránh chồng hai lớp.
  - Mặt phẳng giới hạn/bệ chiếu trang trí (x ≈ 100–971) rộng hơn vùng chữ x 180–900 (có khai báo); bệ elip chỉ nằm sau hộp phụ đề, chấp nhận (qa delta #4).
  - Nhịp 6, 38–40,6 s: bộ đếm tăng đơn điệu (555 … 88014 rồi 100000 giữ nguyên); ảnh chụp giữa chừng có thể chứa số trung gian (qa delta: đóng, không phải lỗi).
- [ ] **Sai khác giữa các tài liệu (ghi nhận, không tự chọn):**
  - (a) `TREATMENT.md` ghi lời đọc 76,34 s (outro 73,54–76,34), phim ≈ 77,4 s, và §8 ghi "CPython nghe như SavePython... không sửa trong tập này"; thực tế `vo.json` hiện hành 75,94 s (outro 73,14), phim 77,08 s theo qa.md, CPython đã đổi thành "xi Python" và except thành "ếch xép". Dùng `vo.json` + qa.md delta.
  - (b) `qa.md`: bản đầu ghi 77,53 s, −14,0 LUFS, LRA 1,7, true peak −2,3 dBTP; **delta ghi 77,08 s, −14,1 LUFS, LRA 1,8, −2,6 dBTP**. BUILD-NOTES ghi hai bộ số (đầu: 77,5 s, −14,0, −2,3; phần "Sửa sau QA": −2,6 dBTP). Dùng số của QA delta.
  - (c) `qa.md` delta ghi khoảng lặng thứ hai 57,40–57,68 s; QA bản đầu/TREATMENT ghi 57,56–57,84 s. Dùng 57,40–57,68 s (khớp BUILD-NOTES, `vo.json`).
  - (d) `sources.md` mục S8 **không có URL** (chỉ ghi "What's New in Python 3.14, docs.python.org"); URL `https://docs.python.org/3/whatsnew/3.14.html` chỉ có trong `fact-check.md`. Các caption dưới đây **không dán URL S8** (quy tắc URL ⊂ `sources.md`); nếu muốn dán, researcher cần bổ sung URL vào `sources.md`.
  - (e) `qa.md` delta ghi "Whisper nghe CPython đúng ở nhịp 4, 8" và liệt kê nhịp 10 "xin Python" cùng nhịp 5 "accept", **không liệt kê** "Python báo lỗi" ở hook (5,64–6,26 s, Whisper "quay thần bảo lỗi"), "Widow Van Rossum" (nhịp 8) và "thí vi Cursion Error" (nhịp 10). Ba chỗ này được thêm vào checklist trên theo `words.json`.
  - (f) `fact-check.md` đầu file ghi "4 minor, 2 nit", phần tổng kết ghi "4 minor, 3 nit" (n1–n3); lấy 3 nit.
  - (g) Backlog ghi ý chính tập "Mỗi lời gọi đệ quy tiêu tốn stack frame"; video nói "chiếm một chỗ trên call stack" (đơn giản hoá có chủ ý, không nói "stack frame"; fact-check chấp nhận). Caption bám lời của video.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-08 (chuỗi 210 tập; ID thư mục 075); tập 8/30 của series ALG, chặng 1 "những điều tưởng đơn giản". Pillar ALG (Thuật toán & Lập trình), format explainer (có code Python), level beginner. Khái niệm: mỗi lời gọi hàm chiếm một chỗ trên call stack; **CPython** mặc định chặn ở khoảng 1000 lời gọi lồng nhau (S3, E1) và dừng bằng `RecursionError` (bắt được bằng `try/except`; kế thừa `RuntimeError`); với giới hạn mặc định máy không sập, chương trình chỉ dừng nếu không ai bắt lỗi; điều kiện dừng đúng chưa đủ nếu dữ liệu quá sâu (`total(100000)` vẫn lỗi dù thuật toán không sai); khi độ sâu có thể lớn, dùng vòng lặp (hoặc list làm stack riêng). Tail call không cứu được vì CPython chưa có tail call optimization (E1 G, S8 docs 3.14); lý do của Guido 2009: stack trace dễ đọc (S5). Một OPINION (nhịp 9): đệ quy không xấu. **Từ "crash" ở tiêu đề = chương trình dừng với lỗi (exception), không phải sập máy** (video nói ở nhịp 4–5). Hook: `total(100) = 5050`, `total(100000) → RecursionError`.
- **File:** `exports/alg08-recursion-co-the-lam-crash.vi.mp4`. Theo qa.md (QA delta, ffprobe/ffmpeg): H.264/AAC, 1080×1920, yuv420p, 24 fps (ngoại lệ Lemo), **77,08 s** (mục tiêu 30–90 s), **−14,1 LUFS**, LRA 1,8 LU, true peak **−2,6 dBTP** (ngưỡng ≤ −1,5; không clip); AAC 48 kHz stereo (qa.md bản đầu). Chưa tính md5, chưa đo lại độc lập sau QA (publisher-prep không có shell).
- Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04; không ảnh hưởng việc đăng.
- **SRT:** `exports/subtitles_vi.srt`: 34 cụm (gồm cụm outro, không burned-in); theo qa delta kiểm bằng script: không cụm < 1,5 s, ≤ 2 dòng, ≤ 30 ký tự/dòng, không chồng thời gian, số bằng chữ số; cue nhịp 4 bắt đầu 18,18 s, nhịp 9 bắt đầu 57,68 s khớp `vo.json`. Phụ đề ghi "CPython" (chính tả đúng), giọng đọc "xi Python".
- **Giọng:** VieNeu-TTS v3 Turbo, giọng Hải Đăng, chạy local; giấy phép theo xác nhận 2026-11-27 (`assets/LICENSES.md` → `series/tech-shorts/voice.md`).
- **Ghi chú TTS / nhãn AI** (theo `series/tech-shorts/publish-notes.md`, docs/04): video có nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối và dòng chân mô tả bên dưới trên cả ba nền tảng.
  - **Facebook Reels: bật** công cụ khai báo AI (giọng TTS thuộc diện "realistic-sounding audio that was digitally created").
  - **TikTok: bật** nhãn AI-generated cho tới khi xác minh được quy định.
  - **YouTube Shorts:** không bắt buộc với hoạt hình đồ hoạ hoàn toàn, nhưng giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi về nội dung tổng hợp.
  - Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **License asset** (từ `assets/LICENSES.md`; chưa mở lại file font/nhạc thật ở lượt này): font **Chakra Petch** và **IBM Plex Mono** SIL OFL 1.1 (tải bằng `video/tools/fonts.sh`, không commit); nhạc nền, foley, hum **tổng hợp bằng code** (`video/mix.py`, numpy/scipy, `core/audio/sfx.py` của Lemo-Opuscar), không sample bên thứ ba; hình khung dây/bảng HUD vẽ bằng code, không logo/ảnh chụp màn hình thật; giọng Hải Đăng chạy local, đã chốt 2026-11-27. Không có asset bên thứ ba nào bắt buộc ghi công trong caption.
- **Ảnh bìa: đề xuất giữ `exports/poster.jpg`** (BUILD-NOTES: khung t = 5,6 s, không phụ đề, 1080×1920). **Đã mở ảnh xác nhận:** có tiêu đề "Recursion có thể làm chương trình crash?" (2 dòng), code `total` 4 dòng, `total(100) = 5050`, `total(100000) → RecursionError` (chữ cam, khoá hộp), nhãn "Python 3.9.6 (CPython) / kết quả do code chạy ra" và nhãn `FACT [E1 B, D]` ở trên; tức đủ thông tin hook. Tháp tấm trên bệ chiếu ở nửa dưới (y ≈ 1040–1400), trống từ y ≳ 1420. Lưu ý: nhãn `FACT` y ≈ 262–305 sát safe zone trên (≥ 250 theo docs/04); khi chọn bìa 3:4 hoặc lưới hồ sơ, xem crop (thông tin chính nằm y 320–990). Phương án khác: khung 0 s (cũng đủ thông tin theo qa.md). Agent không đổi file.
- **Lịch đăng:** con người chọn, giờ Việt Nam; theo lịch xoay vòng (§9 backlog), ALG vào **thứ 2**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng (không biến thể). Đây không phải tập EXP nên không thêm dòng "tình huống giả định" của EXP.

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh): cắt đoạn diễn giải và nguồn phụ trước (bỏ đoạn tail call/Guido, rồi S5, S8). Luôn giữ **ít nhất một link hạng A (S1)**, cụm "giới hạn mặc định của CPython", câu "với giới hạn mặc định máy không sập" và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5–7 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa. Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt. Không dùng thẻ mã tập, không dùng `#chuyenlangdinhsinh`. Bộ thẻ: `#python #laptrinh #recursion #dequy #thuattoan`, YouTube thêm `#Shorts`.
- **Số và tên (quy tắc bắt buộc):**
  - Viết số bằng chữ số, khớp phụ đề/hình: n = 100, 100000, 5050, 5000050000, khoảng 1000, Python 3.9.6.
  - **Mọi số liệu trên hình là kết quả code Python 3.9.6 chạy ra (E1)**, không benchmark, không số giây, không số byte một frame, không độ sâu "chạy được thực tế" (996), không kích thước stack OS, không độ sâu mặc định Java/C.
  - Không khuyên tăng `sys.setrecursionlimit` (S1: "a too-high limit can lead to a crash"; video và nghiên cứu không demo).
  - Không nêu ngôn ngữ nào "có tail call optimization"; không nêu thay đổi 3.12 (S4).
  - Tên người duy nhất: Guido van Rossum (quan điểm có nguồn S5, 2009).
- **Không dùng mã tập ALG-08 trong tiêu đề hay caption.**

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này (tất cả "truy cập 2026-12-06"). Fact-checker tự mở lại S1, S5, S3 (qua sources, đã khớp E1) và S8 cùng ngày; S2, S4, S6, S7 không mở lại (S2 chỉ dùng cho "kế thừa RuntimeError", E1 C xác nhận). Publisher-prep không có công cụ web nên **chưa kiểm link lại**; người đăng mở lại link trước khi dán.

**Phiên bản:** docs Python đọc ở bản 3.15.2 (đường dẫn `/3/` luôn trỏ phiên bản hiện hành, có thể đổi); **code của tập chạy Python 3.9.6** (CPython, macOS arm64, `python3 -I`). Giá trị 1000 là mặc định của **CPython** (S3: `Py_DEFAULT_RECURSION_LIMIT 1000`, có `#ifndef`, nghĩa là có thể đổi khi biên dịch); docs `sys` (S1) **không ghi** con số 1000. Không viết "mọi phiên bản Python" hay "mọi bản triển khai Python".

| ID | Hạng | Nguồn / URL | Dùng trong video | Dùng trong caption |
|---|---|---|---|---|
| S1 | A | Python docs, `sys` (`getrecursionlimit`, `setrecursionlimit`) — https://docs.python.org/3/library/sys.html | Giới hạn độ sâu stack của trình thông dịch; "ngăn đệ quy vô hạn làm tràn C stack"; nhãn gián tiếp cho nhịp 2 (m1) | **Có (hạng A chính)** |
| S2 | A | Python docs, Built-in Exceptions, `RecursionError` — https://docs.python.org/3/library/exceptions.html | `RecursionError` kế thừa `RuntimeError`; bị ném khi vượt độ sâu tối đa | **Có** |
| S3 | A | CPython source (`pycore_ceval.h` main; `Python/ceval.c` nhánh 3.9) — https://raw.githubusercontent.com/python/cpython/main/Include/internal/pycore_ceval.h ; https://raw.githubusercontent.com/python/cpython/3.9/Python/ceval.c | `Py_DEFAULT_RECURSION_LIMIT 1000` (mặc định của CPython) | Không đưa URL (chỉ nói "mặc định của CPython") |
| S4 | A | What's New in Python 3.12 — https://docs.python.org/3/whatsnew/3.12.html | Không dùng trên hình/VO (giải thích vì sao nói "giới hạn của trình thông dịch") | Không đưa vào |
| S5 | A (quan điểm thiết kế) | Guido van Rossum, "Tail Recursion Elimination", Neopythonic, 2009-04-22 — http://neopythonic.blogspot.com/2009/04/tail-recursion-elimination.html | Trích "TRE is incompatible with nice stack traces."; lý do stack trace/debug | Mô tả YouTube; Facebook "đọc thêm" (tuỳ chọn) |
| S6 | A (quan điểm thiết kế) | Guido van Rossum, "Final Words on Tail Calls", Neopythonic, 2009-04-27 — http://neopythonic.blogspot.com/2009/04/final-words-on-tail-calls.html | Không dùng trong VO (nhãn `[… S6, S8]` trên hình nhịp 8) | Không đưa vào |
| S7 | A | Oracle, Java SE 21 API, `java.lang.StackOverflowError` — https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/StackOverflowError.html | Không dùng trong video | Không đưa vào |
| S8 | A | What's New in Python 3.14 (docs.python.org): "tail call optimization of Python functions, which is currently not implemented in CPython" — **sources.md không ghi URL** (URL chỉ có trong fact-check.md, xem sai khác (d)) | Nhịp 8, tầng 2: "hiện tại CPython chưa có tail call optimization (docs 3.14, S8)" | Chỉ nhắc "docs 3.14", không dán URL cho tới khi sources.md có URL |
| E1 | A (tự chạy) | `research/code/onscreen_alg08.py` + `output.txt` (Python 3.9.6, macOS arm64); không có URL | Mọi số trên hình: 1000; 55/5050; `RecursionError: maximum recursion depth exceeded`; `total(100000)` vẫn lỗi; 5000050000 (vòng lặp và list làm stack); tail 100000 vẫn lỗi | Chỉ nhắc "do code Python 3.9.6 chạy ra" |

### Bám fact-check (điều KHÔNG được viết)

- **Không "đệ quy làm sập máy/crash chương trình" như sự thật chung.** Chỉ: với giới hạn mặc định của CPython, vượt giới hạn thì Python báo `RecursionError`, một lỗi bắt được; máy không sập; chương trình chỉ dừng nếu không ai bắt lỗi. "Crash" ở tiêu đề = dừng với lỗi (fact-check "Hook & tiêu đề"). Nếu dùng chữ "crash" trong caption thì luôn kèm cách hiểu này. Không bỏ "với giới hạn mặc định" (m2).
- **Không "sập máy" cho mọi trường hợp.** S1: `setrecursionlimit` quá cao "can lead to a crash"; video không nói về trường hợp này; caption không hứa "đệ quy sâu nào cũng an toàn" và không khuyên tăng giới hạn.
- **"Khoảng 1000, mặc định của CPython"**, không viết "Python giới hạn đúng 1000 lời gọi" hay "chạy được 1000 lời gọi" (thực tế chạy được 996, E1 E). Không nói "Python" chung chung cho giá trị 1000. Không gán 1000 cho docs `sys` (S1 không ghi).
- **"Thuật toán không sai":** `total` có điều kiện dừng đúng (`total(100) = 5050`); `total(100000)` lỗi vì độ sâu cỡ 100000 lồng nhau ≫ giới hạn ≈ 1000, không phải vì thiếu điều kiện dừng. Hai nguyên nhân khác nhau: thiếu điều kiện dừng · dữ liệu quá sâu.
- **Nhịp 3 "Thiếu điều kiện dừng thì hàm gọi mãi"** đúng theo logic hàm; trên Python thực tế bị chặn bởi `RecursionError`. Không viết "đệ quy vô hạn chạy mãi trên Python".
- **Vòng lặp:** "với 100000 ra 5000050000"; không nói nhanh hơn/tốt hơn/ít bộ nhớ hơn (không đo). Danh sách làm stack riêng "cùng kết quả" (E1 I).
- **Tail call:** "CPython không tối ưu tail call" kèm (a) bản chạy thử 3.9.6 (E1 G) và (b) docs 3.14 (S8); lý do 2009 của Guido (stack trace dễ đọc khi debug, S5) là **quan điểm 2009**, không phải điều khoản ngôn ngữ và không phải tình trạng hiện tại. Docs 3.15 chưa quét (fact-check d2). Không nêu ngôn ngữ có TCO. Không nhầm với "tail-calling interpreter" nội bộ của 3.14. S5: Guido nêu lý do stack trace khi dẫn lời một người bình luận ("as one commenter remarked"); gán "lý do của Guido" là chấp nhận được, đừng viết thành "Guido phát minh lý do".
- **Nhịp 2 (m1):** "mỗi lời gọi chiếm một chỗ trên call stack" là kiến thức nền, S1 chứng thực gián tiếp qua giới hạn độ sâu; không có câu docs nguyên văn. Không viết "theo docs Python mỗi lời gọi tạo một stack frame". Không nêu số byte một frame.
- **Ví dụ n = 3 và `0 → 1 → 3 → 6`** chỉ là minh hoạ (đã ghi trên hình); không dùng làm số liệu.
- **OPINION (nhịp 9):** "đệ quy không xấu; với cây hay đồ thị thường đọc dễ hơn; chỉ cần đổi khi độ sâu có thể lớn" không có nguồn, chỉ là quan điểm của tác giả video. Trong caption luôn mở bằng "Theo mình". Không viết "đệ quy luôn tốt hơn/xấu hơn vòng lặp".
- Script **không có EXPERIENCE**. Không có PII, tên công ty/khách hàng. Không phải nội dung an ninh mạng (không exploit, không demo crash bằng `setrecursionlimit` cao).

## TikTok

Caption vi:

```text
Hàm cộng dồn đúng: total(100) = 5050. Nhưng total(100000) báo RecursionError. Vì sao? Mỗi lời gọi hàm chiếm một chỗ trên call stack, và CPython đặt giới hạn mặc định khoảng 1000 lời gọi lồng nhau. Vượt giới hạn, Python dừng bằng RecursionError, một lỗi bắt được bằng try/except. Với giới hạn mặc định, máy không sập; chương trình chỉ dừng nếu không ai bắt lỗi.

Thuật toán không sai: điều kiện dừng đúng vẫn chưa đủ nếu dữ liệu quá sâu. Viết lại bằng vòng lặp thì total(100000) ra 5000050000. Viết kiểu tail call cũng không cứu được, vì CPython chưa có tail call optimization (docs 3.14). Kết quả trong video do code Python 3.9.6 chạy ra.

Theo mình, đệ quy không xấu; chỉ cần đổi khi độ sâu có thể lớn (quan điểm cá nhân).

Nguồn hạng A: Python docs, sys https://docs.python.org/3/library/sys.html ; RecursionError https://docs.python.org/3/library/exceptions.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #laptrinh #recursion #dequy #thuattoan
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Recursion có thể làm chương trình crash?** (40 ký tự, trùng tiêu đề trên video)

Biến thể (< 100 ký tự; có "Python/CPython" để không bị hiểu thành "sập máy"):
- **Recursion có thể làm chương trình crash? CPython báo RecursionError** (≈ 70 ký tự)
- **Hàm đệ quy đúng vẫn báo RecursionError với n = 100000: vì sao?** (≈ 65 ký tự)

Mô tả vi:

```text
Hàm cộng dồn các số đến n dưới đây đúng: total(100) = 5050. Nhưng total(100000) báo RecursionError (kết quả do code chạy trên Python 3.9.6). Vì sao? Từ "crash" ở tiêu đề ở đây nghĩa là chương trình dừng với lỗi, không phải sập máy.

Mỗi lần hàm gọi chính nó, lời gọi mới chiếm thêm một chỗ trên call stack; lời gọi cũ vẫn chờ kết quả. Khi gặp điều kiện dừng, kết quả mới được trả ngược về từng lời gọi.

CPython đặt giới hạn mặc định khoảng 1000 lời gọi lồng nhau để tránh đệ quy vô hạn làm tràn C stack. Vượt giới hạn, Python dừng bằng RecursionError (kế thừa RuntimeError). Đây là lỗi bình thường, bắt được bằng try/except. Với giới hạn mặc định, máy không sập; chương trình chỉ dừng nếu không ai bắt lỗi.

Hàm total ở đây có điều kiện dừng đúng, thuật toán không sai. Nhưng độ sâu cỡ 100000 lời gọi lồng nhau vượt xa giới hạn ≈ 1000, nên vẫn lỗi. Hai nguyên nhân khác nhau: thiếu điều kiện dừng, và dữ liệu quá sâu.

Khi độ sâu có thể lớn, viết lại bằng vòng lặp: total(100000) ra 5000050000 (dùng list làm stack riêng cũng ra cùng kết quả). Viết kiểu tail call cũng không cứu được: CPython chưa có tail call optimization (docs 3.14; bản chạy thử 3.9.6 vẫn báo RecursionError). Lý do năm 2009 của Guido van Rossum là giữ stack trace dễ đọc khi debug (blog Neopythonic). Đây là quan điểm thiết kế năm 2009, không phải mô tả hiện tại.

Theo mình, đệ quy không xấu: với cây hay đồ thị nó thường đọc dễ hơn; chỉ cần đổi sang cách khác khi độ sâu có thể lớn (quan điểm cá nhân, không phải sự kiện).

Nguồn (hạng A, truy cập 2026-12-06):
S1 — Python docs, sys (getrecursionlimit): https://docs.python.org/3/library/sys.html
S2 — Python docs, Built-in Exceptions (RecursionError): https://docs.python.org/3/library/exceptions.html
S5 — Guido van Rossum, "Tail Recursion Elimination" (2009): http://neopythonic.blogspot.com/2009/04/tail-recursion-elimination.html
Số trên hình do code Python 3.9.6 chạy ra (E1). Giá trị mặc định 1000 là của CPython (mã nguồn CPython).

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #laptrinh #recursion #dequy #thuattoan #Shorts
```

Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau (srt có cụm outro không burn-in). Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Hàm cộng dồn đúng: total(100) = 5050, nhưng total(100000) báo RecursionError. Mỗi lời gọi hàm chiếm một chỗ trên call stack; CPython đặt giới hạn mặc định khoảng 1000 lời gọi lồng nhau, vượt thì dừng bằng RecursionError, một lỗi bắt được bằng try/except. Với giới hạn mặc định, máy không sập.

Thuật toán không sai: điều kiện dừng đúng vẫn chưa đủ nếu dữ liệu quá sâu. Khi độ sâu có thể lớn, viết lại bằng vòng lặp (total(100000) ra 5000050000). Tail call cũng không cứu được vì CPython chưa có tail call optimization (docs 3.14). Kết quả do code Python 3.9.6 chạy ra.

Theo mình, đệ quy không xấu; chỉ cần đổi khi độ sâu có thể lớn (quan điểm cá nhân).

Nguồn hạng A: https://docs.python.org/3/library/sys.html
Đọc thêm: https://docs.python.org/3/library/exceptions.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#python #laptrinh #recursion #dequy #thuattoan
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Khi dữ liệu có thể rất sâu (ví dụ một cây rất lệch hoặc đồ thị rất dài), bạn giữ đệ quy, đổi sang vòng lặp hay tự quản stack, và vì sao? (Dùng ví dụ giả định, đừng nêu tên công ty hay dữ liệu thật.)**

Nội dung ghim:

> Tóm tắt (kết quả do code Python 3.9.6 chạy ra): hàm `total(n)` cộng dồn các số đến n có điều kiện dừng đúng, `total(100) = 5050`, nhưng `total(100000)` báo `RecursionError`. Mỗi lời gọi hàm chiếm một chỗ trên call stack; CPython có giới hạn mặc định khoảng 1000 lời gọi lồng nhau (ngăn đệ quy vô hạn làm tràn C stack). Vượt thì Python dừng bằng `RecursionError` (kế thừa `RuntimeError`), bắt được bằng `try/except`; với giới hạn mặc định, máy không sập, chương trình chỉ dừng nếu không ai bắt lỗi. Điều kiện dừng đúng chưa đủ nếu dữ liệu quá sâu. Khi độ sâu có thể lớn: dùng vòng lặp (`total(100000)` = 5000050000) hoặc list làm stack riêng. Tail call không cứu được vì CPython chưa có tail call optimization (docs 3.14); lý do 2009 của Guido van Rossum là stack trace dễ đọc. "Đệ quy không xấu" là quan điểm cá nhân của tác giả video, không phải sự kiện. Nguồn A: S1 https://docs.python.org/3/library/sys.html ; S2 https://docs.python.org/3/library/exceptions.html ; S5 http://neopythonic.blogspot.com/2009/04/tail-recursion-elimination.html

Khi trả lời comment:
- Luôn giữ điều kiện đi kèm: "giới hạn mặc định của CPython", "do code Python 3.9.6 chạy ra". Không viết "đệ quy làm sập máy" hay "đệ quy là xấu".
- Nếu hỏi "vậy tăng `sys.setrecursionlimit` được không?": video không nói; S1 chỉ nêu "highest possible limit is platform-dependent" và "a too-high limit can lead to a crash". Không khuyên tăng, không đưa số; đưa link S1. (E1 có một ca thử `setrecursionlimit(3000)` cho `total(2500)` chạy được, nhưng không dùng trên video, không trích.)
- Nếu hỏi "vì sao giới hạn là 1000?": mặc định `Py_DEFAULT_RECURSION_LIMIT 1000` trong mã nguồn CPython (S3), có thể đổi khi biên dịch; docs `sys` không ghi 1000. Không giải thích thêm về byte/frame/kích thước stack OS (không có nguồn trong sources.md).
- Nếu hỏi về Python 3.12 trở đi, PyPy, các bản triển khai khác, giá trị mặc định ở bản mới: video chỉ nói CPython và code chạy 3.9.6; S4 (3.12) chưa dùng trong video. Không khẳng định cho mọi phiên bản; mời người hỏi tự chạy `sys.getrecursionlimit()` và `try/except RecursionError` trên bản của họ.
- Nếu hỏi "ngôn ngữ nào có tail call optimization?": ngoài phạm vi, không có nguồn đã mở; không kể tên. Nếu hỏi "sao Python không làm TCO": nhắc đây là lý do của Guido năm 2009 (stack trace/debug, S5), và docs 3.14 vẫn ghi CPython chưa có TCO cho hàm Python (S8; chưa quét 3.15).
- Nếu hỏi Java/C/Go: có S7 cho `StackOverflowError` của Java (chỉ "ném khi đệ quy quá sâu"), nhưng không có độ sâu mặc định hay kích thước stack nguồn nào; không nêu số.
- Nếu hỏi "vòng lặp nhanh hơn/tốt hơn đệ quy?": video không đo và không nói. Không so sánh hiệu năng. Nếu hỏi "đệ quy hay vòng lặp": nhắc nhịp 9 là OPINION ("Theo mình").
- Nếu có người kể sự cố thật: ghi nhận, không trích tên tổ chức, nhóm hay dữ liệu cá nhân.

## Gợi ý tập tiếp theo

- **Tập kế tiếp cùng chuỗi:** **"Sorting O(n log n) có luôn tốt hơn O(n²)?"** (nội bộ: ALG-09; tên và ý chính lấy từ `backlog/ke_hoach_210_video_cong_nghe.md` mục 2: "Kích thước dữ liệu và constant factor cũng quan trọng"). Thư mục tập đã có (`episodes/2026-076-alg09-sorting-n-log-n-co-luon-tot-hon-n2/`); tên video thực tế có thể khác backlog, con người kiểm tên theo `publish.md` của tập đó khi nhắc. Dự kiến thứ 2 tuần sau theo lịch xoay vòng (§9). Không hứa ngày phát hành trong caption; không nói trước nội dung chưa qua gate.
- Thứ tự đăng giữa các chuỗi (SYS thứ 3, SEC thứ 4…) và có đăng ALG-08 trước ALG-09 hay không do con người chọn; agent không tự chọn. Tập này đã chờ gate QA (xem đầu file), nên thứ tự đăng có thể thay đổi.

## Việc con người làm trước khi đăng

1. **Chủ kênh quyết mục chặn gate QA: cỡ chữ dưới docs/04** (tiêu đề ≈ 44–52 px, phụ đề 40 px, nhãn/chú thích 30–40 px, code 30–34 px; ngoại lệ chủ ý của storyboard #6): duyệt bằng văn bản **hoặc** yêu cầu tăng cỡ (render lại, QA lại). Sau đó người điều phối/QA đặt lại `gates.qa: passed` (kèm điều kiện nghe) và cập nhật `stage` (hiện `production`; `pillar`/`format`/`owner` trống). Agent này không sửa `status.yaml`.
2. **Nghe checklist ở trên, ưu tiên:** "CPython"/"xi Python" (18,50; 23,92; 50,18; **66,60 s** nhịp 10), "except"/"ếch xép" (30,98 s), **chỗ nối beat 10 ghép (64,30 s và 72,54 s)**, "RecursionError" nhịp 10 (≈ 68,82–70,24 s), "Python báo lỗi" ở hook (5,64–6,26 s), "Guido" (52,28 s), "mặc định" (23,32 s), "dừng"/"giới hạn" ở nhịp 6 (36,98; 40,04 s); hai khoảng lặng (17,92–18,22 s; 57,40–57,68 s), outro (73,14 s), mix nhạc (drop 19,125 s). Nếu sai: sửa `pronunciation.tsv`, tạo lại nhịp, render lại, QA lại.
3. **Chủ kênh quyết các mục mở khác:** style `hologram-hud` với engine tự viết, Chakra Petch + IBM Plex Mono thay font demo; 24 fps trên nền tảng thật và **banding** (bitrate rất thấp), xem preview ba app; các nit trong qa.md (chưa xem hết mọi khung sweep; thanh quét ≈ 28 s; rung ≈ 19,1 s; glitch ≈ 26,4 s).
4. **Chọn bìa:** đề xuất giữ `exports/poster.jpg` (t = 5,6 s, đã xác nhận có tiêu đề và thông tin hook); xem crop từng nền tảng. Agent không đổi file.
5. **Cho fact-checker đọc nhanh caption/mô tả/ghim** trên cả ba nền tảng, đối chiếu mục "Bám fact-check": không "đệ quy làm sập máy", luôn "giới hạn mặc định của CPython", không "đúng 1000 lời gọi", không khuyên `setrecursionlimit`, tail call kèm "docs 3.14" và "quan điểm 2009", câu OPINION mở bằng "Theo mình", mọi số do code 3.9.6 chạy ra.
6. **Bật nhãn AI:** Facebook Reels bật; TikTok bật AI-generated; YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả (đủ 4 lần trong file này) và ít nhất link S1 trên mỗi caption.
7. **Mở lại S1, S2, S5 trước khi dán** (publisher-prep chưa kiểm link). Nếu muốn dán URL S8, nhờ researcher bổ sung URL vào `sources.md` trước.
8. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện dựa trên xác nhận 2026-11-27).
9. Chọn lịch đăng (ALG vào thứ 2). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. **Chỉ chuyển `stage: publish-ready` sau khi các bước 1–4 xong và gate `qa` đã `passed` hợp lệ.** Agent không publish.
