# Publish — 2026-088-sec02-xss-vi-sao-text-co-the-nguy-hiem

> Agent chỉ chuẩn bị. Con người nghe, kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng gốc kiểm script v1 (0 blocker, 0 major, 4 minor #1, #13, #16, #20); bốn minor đã áp dụng, script lên v1.1. Sau đó có **Delta chữ trên hình** (bảng 45 dòng của storyboard, 2026-12-07): passed, thêm 3 minor D1 (`Dữ liệu thành một phần của HTML`), D2 (`< được đổi thành &lt;` / `> được đổi thành &gt;`), D3 (`Lớp đầu:` / `escape đúng ngữ cảnh`); cả ba đã áp hoặc giữ theo `storyboard.md` mục "Delta khi dựng".
- QA: `status.yaml` ghi **passed**, dựa trên **QA delta** (2026-12-07) ở cuối `qa.md`, sau khi motion-producer sửa 2 major (M1 snap zoom, M2 hộp `html.escape(c)` đè con dấu) và m1, m3, m4, m5, m6, m8. Lưu ý: phần đầu `qa.md` vẫn ghi kết luận lần đầu là **failed** (85,97 s, true peak −2,5); số đo và kết luận hiện hành chỉ lấy từ mục "QA delta". Hai major và các lỗi trình bày của lần đầu **không dùng** trong tài liệu này.
- **Phát âm tiếng Anh vẫn mở, ngoài gate, và BẮT BUỘC có người nghe trước khi đăng.** `pronunciation.tsv` của tập có 32 dòng thuật ngữ, **tất cả còn `ear?`**. ASR (Whisper tiếng Anh) nghe không ổn định ở đoạn ngắn, chữ cái và từ viết tắt, và lần chạy trong qa.md có `initial_prompt` chứa danh sách thuật ngữ nên **thiên về PASS**. ASR **không thay cho nghe bằng tai**.
- `stage` giữ nguyên **`production`**. **Không chuyển `publish-ready`** cho đến khi người nghe xong danh sách bên dưới và ghi kết quả vào cột `status` của `pronunciation.tsv`. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Mốc thời gian nhịp lấy theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap 0,3 s, tổng VO 85,38 s gồm outro; phim 85,967 s theo qa.md). `vo.json` chỉ có mốc theo **nhịp**; mốc từng thuật ngữ trong bảng dưới lấy từ mục "Phát âm tiếng Anh" và "BẮT BUỘC người nghe" của `qa.md`, người nghe canh dư ±0,5 s. Cột "planned" của script (0–8, 8–15 ...) là ước lượng cũ, không dùng.

| Nhịp | Bắt đầu (s) | Dài (s) | Nội dung chính |
|---|---|---|---|
| 1 | 0,00 | 8,64 | bình luận ghép thẳng vào HTML, demo in ra terminal, tên lỗi XSS |
| 2 | 8,94 | 6,00 | định nghĩa XSS (browser coi dữ liệu là code) |
| 3 | 15,24 | 7,84 | `render` bằng f-string, `<b>hi</b>` giữ nguyên |
| 4 | 23,38 | 5,28 | thẻ script, "chỉ in ra, không chạy" |
| 5 | 28,96 | 8,72 | cách sửa `html.escape` |
| 6 | 37,98 | 10,08 | đúng ngữ cảnh, "Theo MITRE" |
| 7 | 48,36 | 8,48 | Jinja2 autoescape (cần bật), textContent/innerHTML |
| 8 | 57,14 | 6,08 | lọc input chưa đủ, OWASP |
| 9 | 63,52 | 10,64 | CSP lớp dự phòng, HttpOnly |
| 10 | 74,46 | 7,52 | chốt, "Theo mình" |
| 11 (outro) | 82,58 | 2,80 | "Follow kênh…" |

Hai khoảng lặng thật theo qa.md: 7,44–7,76 s (trước con dấu `XSS`) và 75,96–76,26 s (trước con dấu `TEXT`).

## DANH SÁCH NGHE BẮT BUỘC (ưu tiên cao nhất, theo yêu cầu của người dùng: phát âm tiếng Anh chuẩn)

Nghe **liền toàn bộ 0–86 s có tiếng** (tai nghe và loa ngoài), rồi xem lại một lượt tắt tiếng. Với từng thuật ngữ, câu hỏi là: có nghe ra **âm tiếng Anh đúng** không, không phải phiên âm kiểu Việt và không bị nuốt/lẫn từ. Thứ tự dưới đây theo qa.md ("BẮT BUỘC người nghe") rồi bổ sung từ `pronunciation.tsv`.

| Ưu tiên | Thuật ngữ (cột `tts` trong lời đọc) | Mốc (s) | Âm đúng cần nghe | ASR / ghi chú trước đó | Ghi nhận khi nghe |
|---|---|---|---|---|---|
| 1 | **thẻ bee** (chữ cái B của thẻ `<b>`; nhịp 3, hai lần) | ≈ 19,0 và 19,98 | "bi" tiếng Anh (tên chữ cái B), sạch, **không** kéo dài, không thêm âm "ki" | qa.md: ASR nghe "the b key" (nghi "bee" bị kéo dài hoặc thêm âm "key"); `vo.json` ghi "bi" | [ ] |
| 2 | **U R L** (nhịp 6) | ≈ 42,9 | đọc rời ba chữ "yu-ar-eo"; nghe kỹ chữ **R** không bị mất | qa.md: ASR nghe "UDL" (FAIL); `vo.json` "ul" | [ ] |
| 3 | **escape** lần đầu (nhịp 5, "Cách sửa: escape trước khi ghép") | ≈ 29–30 | "ì-skêip" (e-scape), có nghe âm "e" đầu | qa.md: ASR nghe "S -Scaped" (chữ "e" đầu nghi bị nuốt); các lần sau (nhịp 6, 7, 10) đúng | [ ] |
| 4 | **HTML dot escape** (`html.escape`, nhịp 5) | ≈ 31,3–31,9 | "H T M L" + "dot" + "escape", có chữ "dot", không đọc rời rạc | ASR đạt ("html .escape"); `vo.json` lệch "sdmlescape" ở lần chạy cũ | [ ] |
| 5 | **Jinja two** (nhịp 7) | ≈ 49 | "jin-gia tu" (Jinja + two), số 2 đọc "two" | tsv: ASR FAIL mọi biến thể ("Xenia 2", "Genia 2"); qa.md: ASR trên bản render lại nghe "Jinja2". Người nghe quyết | [ ] |
| 6 | **Oh wasp** (OWASP, nhịp 8; cũng có nhãn trên hình) | ≈ 58,7 | "ô-oát-sp" (O-WASP) như một từ tiếng Anh; không phiên âm Việt, không đánh vần từng chữ | tsv: ASR FAIL mọi biến thể ("OWASD" gần nhất); qa.md: bản render lại nghe đúng. Người nghe quyết | [ ] |
| 7 | **Miter** (MITRE, nhịp 6, "Theo Miter") | ≈ 45,2 | "mai-tơ" (my-ter) | ASR PASS; `vo.json` "mitre" | [ ] |
| 8 | **H T M L** (nhịp 1 hai lần, nhịp 3, nhịp 6 "thân H T M L") | nhịp 1: ≈ 3–6; nhịp 3 cuối ≈ 22; nhịp 6 đầu ≈ 38–40 (suy ra từ nhịp, QA không đo) | đọc rời "ết-chi-ti-em-eo" (H-T-M-L) tự nhiên, đủ bốn chữ | tsv: viết liền ASR "Xtml" (FAIL), tách chữ cái PASS; `vo.json` lần chạy nghe "hát tml" ở nhịp 6 | [ ] |
| 9 | **inner H T M L** (nhịp 7) | ≈ 55,9 | "inner" + H T M L, hai phần liền mạch | tsv: viết liền FAIL, "inner HTML" FAIL, "inner H T M L" PASS | [ ] |
| 10 | **HTTP only** (HttpOnly, nhịp 9) | ≈ 69,6 | "ết-ti-ti-pi ôn-li" (H-T-T-P only) | tsv: 'HTTP only' PASS; 'http only' thường FAIL | [ ] |
| 11 | **f string** (nhịp 3) | ≈ 16–17 (suy ra, QA không đo) | "ép-strinh" (f + string) | tsv: 'f-string' FAIL ("AppStream"), 'f string' PASS | [ ] |
| 12 | **com ment** (comment, nhịp 3) | ≈ 15,6 | "com-ment" tiếng Anh, không thành "command" | tsv: 'comment' FAIL ("Command"), 'com ment' PASS; `vo.json` "comment" | [ ] |
| 13 | **XSS** (nhịp 1, 2, 9) | nhịp 1 ≈ 7,7–8,6; nhịp 2 đầu ≈ 8,9–9,5; nhịp 9 cuối ≈ 73–74 (suy ra) | đọc rời chữ cái "ếch-ét-ét" (X-S-S), rõ cả ba chữ | ASR PASS khi để nguyên (3 lần) | [ ] |
| 14 | **cookie** (nhịp 9, hai lần) | ≈ 66–74 (suy ra) | "cú-ki" kiểu tiếng Anh | ASR PASS | [ ] |
| 15 | **CSP** (nhịp 9, "gọi tắt CSP") | ≈ 64–68 (suy ra) | đọc rời "xi-ét-pi" (C-S-P) | ASR PASS | [ ] |
| 16 | **JavaScript** (nhịp 6, 7, 9) | nhịp 6 ≈ 40; nhịp 7 ≈ 52; nhịp 9 ≈ 70 (suy ra) | "gia-va-skrip" | ASR PASS | [ ] |
| 17 | Còn lại: **browser, code, render, terminal, demo, text, template, script, input, input filtering, output encoding, encoding, Content Security Policy, textContent, autoescape, escape (lần sau)** | theo nhịp | âm tiếng Anh bình thường, không phiên âm Việt | ASR PASS | [ ] |

Ghi chú bắt buộc về danh sách trên:

- **ASR không thay cho nghe.** Mọi cột "ASR" chỉ để xếp thứ tự ưu tiên. ASR báo FAIL có thể là nhiễu (tsv ghi FAIL Jinja two và Oh wasp nhưng bản render lại nghe đúng), ASR báo PASS (có `initial_prompt` chứa danh sách thuật ngữ) cũng chưa chứng minh tai nghe đúng. Mốc ghi "suy ra" không phải số đo của QA; nghe cả nhịp chứa thuật ngữ.
- **ASR tiếng Việt lệch trong `vo.json`** (người nghe kiểm; không sửa phụ đề cho khớp lời đọc sai): "in ra" ↔ "inza" (nhịp 1, lời đúng "demo in ra terminal"), "chặn" ↔ "chạm" (nhịp 8, lời đúng "rồi chặn"), "dự" ↔ "giữ" (nhịp 9, lời đúng "lớp dự phòng").
- **Nhạc có át lời không** (ưu tiên ngang mục 1): chú ý hai điểm có con dấu (≈ 7,76 s và ≈ 76,26 s), các điểm wipe (8,8; 15,0; 28,8; 37,8; 48,2; 57,0; 63,4; 74,3; 82,3 s) và những đoạn có thuật ngữ khó (Jinja two ≈ 49 s, Oh wasp ≈ 58,7 s, HTTP only ≈ 69,6 s). Theo qa.md, RMS khi nói −12,7 dBFS, ngoài lời −21,0 dBFS (nhạc + foley thấp hơn lời ≈ 14 dB); đó là số đo, **không** thay cho tai người.
- **Nhịp ngắt câu cả bài:** qa.md không thấy ngắt bất thường trên SRT/word timing; người nghe cần nghe hết một lượt, chú ý chỗ ngắt sau dấu hai chấm ("Cách sửa:", "Lọc input chưa đủ:", "Tóm lại:") và ở các thuật ngữ tách chữ cái (H T M L, U R L, thẻ bee) có bị đọc cụt hay ngắt nhịp thừa không.
- **Hai khoảng lặng thật** 7,44–7,76 s và 75,96–76,26 s có tự nhiên không, có giống lỗi mất tiếng không.
- **Lời đúng nguyên văn bản v1.1** ở các chỗ có hedge: "Theo MITRE, output encoding đúng ngữ cảnh là giải pháp hiệu quả nhất" (nhịp 6), "Trong template Jinja2 có autoescape, nhưng cần bật" (nhịp 7), "OWASP nói input filtering là phòng thủ không đầy đủ" (nhịp 8), "không ngăn XSS xảy ra" (nhịp 9), "Theo mình, hãy để template hoặc thư viện làm việc đó" (nhịp 10). Nghe đủ chữ, không nuốt.
- **Outro từ 82,58 s:** đúng nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Nhãn trên hình "Giọng đọc tạo bằng TTS (AI)" hiện ở cảnh cuối.
- **Xem tắt tiếng:** frame đầu thấy đủ chip `Demo · in ra terminal`, tiêu đề `Chỉ là chữ?`, thẻ terminal với `input: <b>hi</b>` và `SAI : <p><b>hi</b></p>`. Chuỗi `<script>alert(1)</script>` chỉ xuất hiện khoảng 24,7–28,7 s và luôn đi cùng nhãn `Ví dụ giả định` / `chỉ in ra, không chạy`.

**Nếu nghe sai (một thuật ngữ nghe ra âm khác, nuốt chữ, hoặc rõ ràng là phiên âm kiểu Việt):**

1. Ghi lại thuật ngữ, mốc giây và nghe ra gì vào cột `note` của `pronunciation.tsv`; đổi `status` từ `ear?` sang `fail` cho dòng đó.
2. Đổi biến thể ở cột `tts` của dòng đó (tách chữ cái, tách từ ghép, hoặc đổi cách ngắt; xem `series/tech-shorts/style.md`, mục "Phát âm tiếng Anh của thuật ngữ"; chỉ dùng phiên âm Việt khi mọi biến thể tiếng Anh đều FAIL). Thử bằng `scripts/tts/tts.sh scripts/tts/en_check.py "<TỪ>=<biến thể 1>|<biến thể 2>"` để chọn ứng viên, rồi **nghe lại** ứng viên đó.
3. Tạo lại **chỉ nhịp liên quan** (thẻ bee, f string, com ment: nhịp 3; U R L, Miter, H T M L: nhịp 6 và nhịp 1/3; escape lần đầu, HTML dot escape: nhịp 5; Jinja two, inner H T M L: nhịp 7; Oh wasp: nhịp 8; HTTP only, CSP: nhịp 9; XSS: nhịp 1/2/9), chạy lại timing/`align.py`, render lại, đo lại tâm x=540 và loudness, rồi **QA lại** (delta). Không sửa phụ đề cho khớp một lời đọc sai, và **không cắt thuật ngữ khỏi lời**.
4. Sau khi nghe đạt: ghi `ok` vào cột `status`, rồi mới chuyển `stage` sang `publish-ready`.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập SEC-02, tập 2/30 của series SEC, đồng thời là tập 88 trong thư mục episode (chuỗi 210 tập công nghệ). Pillar An ninh mạng & bảo mật, công cụ Lemo-Opuscar, style `halftone-dossier`. Khái niệm: XSS xảy ra khi ứng dụng đưa dữ liệu không tin cậy vào trang theo cách khiến browser coi nó là code (S1); ghép chuỗi thẳng vào HTML thì dữ liệu thành một phần của HTML; cách sửa trong demo là `html.escape` trước khi ghép; escape phải đúng ngữ cảnh, và theo MITRE output encoding đúng ngữ cảnh là giải pháp hiệu quả nhất (S4); Jinja2 có autoescape nhưng cần bật; textContent thay innerHTML khi nội dung là text thuần; lọc input chưa đủ; CSP là lớp dự phòng; HttpOnly chỉ hạn chế JavaScript đọc cookie, không ngăn XSS. Demo chỉ **in chuỗi ra terminal** (Python), không chạy trình duyệt.
- **File:** `exports/sec02-xss-vi-sao-text-co-the-nguy-hiem.vi.mp4`. Số đo **theo `qa.md` (QA delta, 2026-12-07)**: 1080×1920, H.264 High + AAC LC 48 kHz stereo, **30 fps**, 85,967 s, 56,6 MB; −14,0 LUFS, LRA 1,9, true peak −2,5 dBFS (đạt docs/04 ≤ −1 dBTP và mức riêng −1,5). Publisher-prep không có shell nên **chưa đo lại, chưa lấy md5**. Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04 (không ảnh hưởng việc đăng).
- **SRT:** `exports/subtitles_vi.srt`, 38 cue (37 cue lời đọc + 1 cue outro; theo qa.md, khớp `vo.json` từng ký tự), mỗi cue ≤ 2 dòng, ≤ 30 ký tự/dòng. Phụ đề đã burn vào hình. Không có số trong lời đọc.
- **Giọng:** VieNeu v3 Turbo, Hải Đăng, chạy local. Giấy phép: xem "Việc chủ kênh quyết". Font Noto Serif, Be Vietnam Pro, JetBrains Mono (OFL 1.1), nhạc mẫu CC0, foley tự tạo: `assets/LICENSES.md`.
- **Ảnh bìa:** `exports/poster.jpg`, 1080×1920 (đã xem). Khung: chip `Demo · in ra terminal`, tiêu đề `Chỉ là chữ?`, thẻ terminal với `input: <b>hi</b>` và `SAI : <p><b>hi</b></p>` (thẻ tô vàng), chip `thẻ`/`chữ`, con dấu `XSS`, phụ đề "và lỗi này có tên: XSS." (khoảng 8,3 s). Không chứa chuỗi `<script>`, không có chip mã tập. Nếu chọn frame khác, **không** chọn frame trong khoảng 24,7–28,7 s trừ khi nhãn `Ví dụ giả định` / `chỉ in ra, không chạy` cùng khung; không dùng khung outro. Xem lại crop từng nền tảng vì phụ đề nằm ở y 1296–1438.
- **Nhãn AI (giọng TTS)** theo `series/tech-shorts/publish-notes.md` và docs/04:
  - Facebook Reels: **bật** công cụ khai báo AI (giọng TTS thuộc diện "realistic-sounding audio that was digitally created or altered").
  - TikTok: **bật** nhãn AI-generated (chưa xác minh điều kiện bắt buộc; lựa chọn an toàn).
  - YouTube Shorts: không bắt buộc với hoạt hình đồ hoạ theo tiêu chí hiện tại; vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi về giọng tổng hợp.
  - Trên hình đã có nhãn "Giọng đọc tạo bằng TTS (AI)" ở cảnh cuối. Chính sách nền tảng đổi thường xuyên; kiểm lại giao diện lúc đăng, publisher-prep không xác minh lại chính sách.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog), SEC đăng vào **thứ 4**. Agent không lên lịch, không đăng.
- **Thứ tự phát hành:** **nên đăng SEC-02 (tập này) trước SEC-03** (`episodes/2026-089-sec03-csrf-bi-loi-dung-khi-dang-nhap/`), vì nhịp 7 của SEC-03 nhắc "Nếu app có XSS ... Đó là lỗi khác". Video này không nhắc "tập trước" hay "tập sau", nên nếu đăng thứ tự khác thì nội dung vẫn đúng. Không hứa ngày.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng (không biến thể). Đây không phải tập EXP nên không thêm dòng "tình huống giả định" của EXP; không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **ít nhất một link hạng A (S1, OWASP XSS Prevention Cheat Sheet)** và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube). Chưa có hashtag kênh, không tự đặt, không có thẻ mã tập. Bộ thẻ dùng: `#xss #baomat #websecurity #python #laptrinh`. Khác nháp storyboard (`#html` thay bằng `#websecurity` cho đồng bộ với SEC-03); đổi lại nếu chủ kênh muốn.
- **Quy tắc nội dung bảo mật (bắt buộc cho caption):** khung phòng thủ và giáo dục; **không** đưa chuỗi `<script>alert(1)</script>` hay bất kỳ payload nào vào caption/comment; nói rõ demo chỉ in chuỗi ra terminal, không chạy trình duyệt; không vector bypass bộ lọc, không cách trộm cookie, không hướng dẫn thử trên hệ thống thật. Nếu nhắc chuỗi script trong trả lời comment thì gắn "ví dụ giả định, chỉ in ra".
- **Số và tên:** tập không có số liệu thật, tên công ty/sản phẩm, CVE, thống kê, thứ hạng OWASP Top 10, hay số vụ (MySpace/S11 đã bỏ). Tên dùng được: XSS, HTML, Python, `html.escape`, Jinja2, JavaScript, textContent, innerHTML, CSP, HttpOnly, cookie, OWASP, MITRE.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này (sources.md ghi các trang đã mở ngày 2026-12-07). Publisher-prep không có công cụ web nên **chưa kiểm link** ở lượt này; người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | OWASP Cheat Sheet Series, Cross Site Scripting Prevention — https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html | định nghĩa XSS (dữ liệu không tin cậy vào trang theo cách browser coi là code); nhiều kiểu output encoding theo ngữ cảnh; input validation không thay thế; textContent thay innerHTML; CSP là lớp bổ sung. Trang **không** nói HttpOnly theo tên, **không** gọi encoding là "primary" |
| S3 | A | Python docs, `html` — https://docs.python.org/3/library/html.html | `html.escape` đổi `&`, `<`, `>` (và `"`, `'` khi quote=True) |
| S4 | A | MITRE CWE-79 — https://cwe.mitre.org/data/definitions/79.html | "proper output encoding, escaping, and quoting is the most effective solution for preventing XSS"; HTML Entity Encoding chỉ hợp cho thân HTML; không dựa riêng vào việc tìm input độc hại |
| S2 | A | MDN, Cross-site scripting (XSS) — https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS | định nghĩa; output encoding làm ký tự thành text; CSP là backup defense |
| S5 | A | OWASP, XSS Filter Evasion — https://cheatsheetseries.owasp.org/cheatsheets/XSS_Filter_Evasion_Cheat_Sheet.html | "input filtering is an incomplete defense for XSS" (chỉ dùng câu mở đầu, không dùng vector) |
| S6 | A | MDN, Element.innerHTML (Security considerations) — https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML | dùng textContent khi nội dung là text thuần; **không** dùng để nói "innerHTML luôn chạy script" (S6 nói ngược cho `<script>`) |
| S8 | A | MDN, Cookies security guide — https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides/Cookies | HttpOnly giúp ngăn đánh cắp session id qua XSS; **không** ngăn XSS xảy ra |
| S9, S10 | A | Jinja docs (Template Designer: HTML Escaping; API: Autoescaping) — https://jinja.palletsprojects.com/en/stable/templates/#html-escaping ; https://jinja.palletsprojects.com/en/stable/api/#autoescaping | khi không bật thì không tự escape; "not yet enabled by default"; nên cấu hình autoescape |
| S12 | A (tự chạy) | `research/code/demo.py`, `output.txt` (Python 3.9.6) | f-string ghép thẳng giữ nguyên thẻ; `html.escape` đổi thành `&lt;`...; `html.parser` (không phải trình duyệt) thấy thẻ ở bản sai. Không có URL |

Caption dùng S1 (bắt buộc), thêm S4 và S3 nếu còn chỗ (khớp nháp storyboard). Không dùng S11 (MySpace, hạng B, tự thuật) trong caption. Không dùng nguồn nào ngoài bảng này.

### Bám fact-check

- **Giữ hedge của script, không nói tuyệt đối.** Không viết "luôn", "chắc chắn", "mọi", "tuyệt đối", "chống được mọi XSS", "an toàn tuyệt đối".
- **KHÔNG viết "cách phòng chính".** Fact-check chốt chỉ dùng "hiệu quả nhất theo MITRE" hoặc "output encoding đúng ngữ cảnh"; không dùng "primary"/"phòng chính" (S1 không dùng chữ đó; nháp storyboard có dòng này đã được sửa ở đây).
- **Không hứa popup/script chạy.** Chỉ viết "bị hiểu là thẻ HTML"/"browser coi là code" (S1, S2) và "demo in chuỗi ra terminal". Không viết "đã thử trên trình duyệt", "sẽ hiện hộp thoại", không nhắc `html.parser`.
- **Chuỗi `<script>alert(1)</script>`:** nếu nhắc, chỉ là **ví dụ giả định, chỉ in ra, không chạy**. Caption mặc định không chứa chuỗi này.
- **Jinja2:** chỉ viết "Jinja2 có autoescape, cần bật" (S9, S10). Không viết "Jinja2 mặc định an toàn", không nhắc Flask.
- **textContent/innerHTML:** "nếu nội dung chỉ là text thuần, dùng textContent thay vì innerHTML" (S6, S7, S1). Không viết "innerHTML luôn nguy hiểm" hay "innerHTML chạy script".
- **Escape đúng ngữ cảnh:** `html.escape` hợp cho thân HTML; thuộc tính, JavaScript, URL cần encoding khác (S1, S4). Không viết "html.escape là đủ cho mọi chỗ".
- **Lọc input:** "chưa đủ", không phải "vô dụng"; không đưa ví dụ bypass (S5, S4).
- **CSP và HttpOnly:** CSP là lớp dự phòng (S1, S2); HttpOnly chỉ hạn chế JavaScript đọc cookie, **không ngăn XSS xảy ra** (S8). Không mô tả cách trộm cookie. Không viết "HttpOnly giảm thiệt hại nói chung" (D/#16).
- **Không** nhắc phổ biến/xếp hạng XSS, OWASP Top 10, số vụ, CVE, MySpace (không có nguồn hạng A đọc lần này).
- **Opinion:** duy nhất câu "Theo mình, hãy để template hoặc thư viện làm việc đó" (nhịp 10, cả VO lẫn hình). Mọi câu ý kiến thêm vào caption phải mở bằng "Theo mình". Không có EXPERIENCE. Phần giả định: chuỗi `<script>alert(1)</script>` (ASSUMPTION).

## TikTok

Caption vi:

```text
Một bình luận chỉ là chữ, nhưng ghép thẳng vào HTML thì bị hiểu là thẻ HTML. Video demo bằng Python, chỉ in chuỗi ra terminal, không chạy trình duyệt. Lỗi này tên là XSS.

XSS xảy ra khi ứng dụng đưa dữ liệu không tin cậy vào trang theo cách khiến browser coi nó là code. Cách sửa trong demo: escape trước khi ghép. Theo MITRE, output encoding đúng ngữ cảnh là giải pháp hiệu quả nhất. Lọc input chưa đủ; CSP chỉ là lớp dự phòng.

Nguồn hạng A: OWASP https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#xss #baomat #websecurity #python #laptrinh
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **XSS: vì sao một đoạn text có thể nguy hiểm?**

Biến thể: **XSS: khi một bình luận bị hiểu là thẻ HTML (demo in ra terminal)**

Mô tả vi:

```text
Một bình luận chỉ là chữ, nhưng ghép thẳng vào HTML thì bị hiểu là thẻ HTML. Video demo bằng Python: chỉ in chuỗi HTML ra terminal, không chạy trình duyệt, không nhắm vào hệ thống thật. Lỗi này tên là XSS.

XSS xảy ra khi ứng dụng đưa dữ liệu không tin cậy vào trang theo cách khiến browser coi nó là code (OWASP). Hàm render ghép chuỗi bằng f-string giữ nguyên thẻ, nên dữ liệu thành một phần của HTML. Chuỗi thẻ script trong video là ví dụ giả định, chỉ in ra, không chạy.

Cách sửa trong demo: escape bằng html.escape trước khi ghép, để ký tự của thẻ được đổi thành mã thay thế và browser chỉ hiển thị như văn bản. Escape phải đúng ngữ cảnh: thân HTML, thuộc tính, JavaScript hay URL cần cách encoding khác nhau. Theo MITRE, output encoding đúng ngữ cảnh là giải pháp hiệu quả nhất.

Một số điểm khác: Jinja2 có autoescape nhưng cần bật. Nếu nội dung chỉ là text thuần trong JavaScript, dùng textContent thay vì innerHTML. Lọc input chưa đủ, đừng chỉ tìm chữ script rồi chặn. CSP chỉ là lớp dự phòng khi lớp đầu thất bại. Cookie HttpOnly chỉ hạn chế việc JavaScript đọc cookie, không ngăn XSS xảy ra.

Theo mình, hãy để template hoặc thư viện làm việc escape.

Nguồn:
S1 — OWASP, XSS Prevention Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
S4 — MITRE CWE-79: https://cwe.mitre.org/data/definitions/79.html
S3 — Python docs, html.escape: https://docs.python.org/3/library/html.html
Kết quả demo chạy thật trên Python 3.9.6.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#xss #baomat #websecurity #python #laptrinh #Shorts
```

Ghi chú: mô tả có 3 nguồn (S1, S4, S3); nếu YouTube cắt, bỏ S3 rồi S4 trước, giữ S1 và dòng TTS; bớt đoạn "Một số điểm khác" trước. Tiêu đề chính khoảng 43 ký tự, biến thể khoảng 65 ký tự (cả hai dưới 100). Phụ đề đã burn vào hình; chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Một bình luận chỉ là chữ, nhưng ghép thẳng vào HTML thì bị hiểu là thẻ HTML. Demo bằng Python, chỉ in chuỗi ra terminal, không chạy trình duyệt. Lỗi này tên là XSS.

Cách sửa trong demo: escape trước khi ghép. Theo MITRE, output encoding đúng ngữ cảnh là giải pháp hiệu quả nhất; lọc input chưa đủ, CSP chỉ là lớp dự phòng.

Theo mình, hãy để template hoặc thư viện làm việc escape.

Nguồn hạng A: OWASP https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
MITRE CWE-79: https://cwe.mitre.org/data/definitions/79.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#xss #baomat #websecurity #python #laptrinh
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Trong code của bạn, chỗ nào đang ghép chuỗi của người dùng thẳng vào HTML (f-string, nối chuỗi, innerHTML)? Bạn đang để template/thư viện escape hay tự escape?**

Nội dung ghim:

> Tóm lại (demo Python chỉ in chuỗi ra terminal, không chạy trình duyệt): XSS xảy ra khi ứng dụng đưa dữ liệu không tin cậy vào trang theo cách khiến browser coi nó là code. Cách sửa trong demo là escape trước khi ghép; theo MITRE, output encoding đúng ngữ cảnh là giải pháp hiệu quả nhất, và escape phải đúng ngữ cảnh (thân HTML, thuộc tính, JavaScript, URL khác nhau). Jinja2 có autoescape nhưng cần bật; text thuần trong JavaScript dùng textContent thay innerHTML. Lọc input chưa đủ; CSP là lớp dự phòng; HttpOnly không ngăn XSS xảy ra. Nguồn A: S1 https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html ; S4 https://cwe.mitre.org/data/definitions/79.html ; S3 https://docs.python.org/3/library/html.html

Khi trả lời comment:
- Giữ khung giáo dục và phòng thủ. Không đưa payload, không chuỗi script chạy được, không vector bypass bộ lọc, không cách trộm cookie, không hướng dẫn thử trên hệ thống thật. Nếu ai xin "payload để thử trên site X", nhắc video chỉ in chuỗi ra terminal.
- Ai hỏi "popup alert có hiện không": video chỉ in chuỗi ra, không chạy trình duyệt, nên không có popup; không khẳng định hành vi của trình duyệt nào.
- Ai hỏi "html.escape có đủ không": hợp cho thân HTML; thuộc tính, JavaScript, URL cần encoding khác (S1, S4). Không nói "đủ cho mọi chỗ".
- Ai hỏi Jinja2/Flask: Jinja2 có autoescape nhưng cần bật (S9, S10); **không trả lời về Flask** vì chưa có nguồn đã duyệt.
- Ai hỏi "innerHTML có chạy script không": MDN (S6) nói innerHTML không cho `<script>` chèn vào chạy nhưng vẫn có cách khác; nếu nội dung là text thuần thì dùng textContent. Không đi vào cách khai thác.
- Ai hỏi "HttpOnly có ngăn XSS không": không; chỉ hạn chế JavaScript đọc cookie (S8).
- Ai hỏi reflected/stored/DOM, sanitization chi tiết, CSP cấu hình: video không nói tới; trả lời "để dành cho tập sau" hoặc dẫn S2 (MDN). Không tự suy diễn.
- Không đưa thống kê, CVE, vụ việc thật (kể cả MySpace) hay xếp hạng OWASP Top 10.
- Nếu người xem kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Cùng series SEC (backlog, SEC-03):** tập CSRF, thư mục `episodes/2026-089-sec03-csrf-bi-loi-dung-khi-dang-nhap/` (nhịp 7 của tập đó nhắc XSS là lỗi khác, nên đăng sau tập này), dự kiến thứ 4 tuần sau. Tiêu đề lấy theo `publish.md` của tập đó, không tự đặt ở đây.
- **Lịch xoay vòng (§9):** SEC đăng thứ 4, video kế tiếp trong tuần là SWE ngày thứ 5; **tập SWE kế tiếp chưa đăng theo thứ tự backlog**. Người điều phối xác nhận tập SWE nào đã đăng; publisher-prep không có danh sách đã đăng nên không tự chọn.
- Có thể dẫn về sau (không hứa ngày): các tập nền tảng về cookie cho người hỏi về HttpOnly.

## Việc chủ kênh quyết

1. **Cỡ chữ dưới docs/04 (m7):** nhãn ≈ 30–34 px, code 36 px, phụ đề 40 px (docs/04: nội dung ≥ 44 px, code ≥ 36 px). Mục mở đã biết của chuỗi (khung đối xứng 720 px); QA chỉ ghi minor. Chủ kênh quyết: chấp nhận cho tập này, hay yêu cầu motion-producer tăng cỡ chữ (có thể phải bớt chữ trên hình) rồi QA lại. Xem trên điện thoại thật, đặc biệt dòng chú thích HttpOnly và các chip nhỏ.
2. **Cụm phụ đề ngắn (m2):** cue 12 (25,86–27,30 s, 1,44 s) và cue 22 (44,92–46,28 s, 1,36 s) dưới mục tiêu 1,5 s của dự án, đạt ngưỡng docs/04 (≥ 1,2 s, ≈ 0,3 s/từ). Gộp cue 12 với cue 13 không được (dòng 1 = 35 ký tự > 30). Chấp nhận hay chỉnh nhịp: chủ kênh quyết, xem trên điện thoại.
3. **30 fps chưa thử nền tảng thật:** chưa thử đăng nháp trên nền tảng nào (qa.md: "30 fps chưa thử đăng nháp trên nền tảng"). Đăng nháp/riêng tư trên từng nền tảng và xem phim sau khi nền tảng mã hoá lại (giật hình, ở các wipe toàn màn hình 8,8–82,3 s, snap zoom 35,6–36,95 s, rung và đóng con dấu).
4. **Giấy phép VieNeu-TTS** trong `assets/LICENSES.md` ghi "theo `series/tech-shorts/voice.md`" (chưa có tên giấy phép gốc). Thông tin có sẵn trong repo, chỉ ghi lại đúng như sau: `qa.md` ghi giọng Hải Đăng "theo `series/tech-shorts/voice.md` (đã chốt 2026-11-27)"; `series/dinh-sinh/publish-notes.md` (mục "Cập nhật 2026-10-26") ghi người làm xác nhận licence TTS VieNeu v3 Turbo được phép dùng. Chủ kênh nên bổ sung tên và phiên bản giấy phép gốc nếu có, vì hiện chỉ dựa vào xác nhận của người dùng. Dòng "Engine halftone-dossier" cũng chỉ ghi "theo LICENSE của thư viện" (qa.md mục 7, không chặn); nên điền tên license cụ thể.

## Việc con người làm trước khi đăng

1. **Nghe hết "DANH SÁCH NGHE BẮT BUỘC"** ở trên (toàn bộ 0–86 s, kèm nhạc), ưu tiên theo thứ tự: thẻ bee (≈ 19,0 và 19,98 s), U R L (≈ 42,9 s), escape lần đầu (≈ 29–30 s), HTML dot escape (≈ 31,3–31,9 s), Jinja two (≈ 49 s), Oh wasp (≈ 58,7 s), Miter (≈ 45,2 s), H T M L, inner H T M L (≈ 55,9 s), HTTP only (≈ 69,6 s), f string, com ment (≈ 15,6 s), rồi XSS/cookie/CSP/JavaScript. Nghe thêm nhịp ngắt câu cả bài, nhạc có át lời không và hai khoảng lặng. Nếu có lỗi: làm theo "Nếu nghe sai" (đổi `tts`, render lại nhịp, QA lại).
2. Cập nhật cột `status` của `pronunciation.tsv` (32 dòng còn `ear?`). **Chưa đổi `stage` sang `publish-ready` khi bước 1 chưa xong.**
3. Quyết 4 mục ở "Việc chủ kênh quyết" (cỡ chữ, cụm phụ đề ngắn, 30 fps, giấy phép TTS).
4. Xem preview trên ba app: safe zone (nút UI bên phải, phụ đề y 1296–1438 so với vùng caption/tên kênh ở dưới); nhãn `Ví dụ giả định` / `chỉ in ra, không chạy` không bị che ở 24,7–28,7 s; 30 fps sau khi mã hoá lại.
5. Minor còn mở của QA delta (không chặn gate): m2/m7 (xem trên); m1 con dấu `TEXT` ở ≈ 76,2 s còn chạm khoảng 1 frame, bán trong suốt vào dấu `=` của "Chuỗi từ người dùng =" (qa.md chấp nhận, nên lùi ≈ 10 px nếu có dịp); lưu ý tâm con dấu `XSS` QA đo 539,5, không tái hiện số 538,5 của producer.
6. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S1 trên mỗi caption.
7. Mở lại S1, S3, S4 (và S2, S5, S6, S8, S9, S10 nếu dùng ở comment) trước khi dán; publisher-prep chưa kiểm link. Đối chiếu caption với mục "Bám fact-check": không "cách phòng chính", không hứa popup/script chạy, Jinja2 chỉ "có autoescape, cần bật", chuỗi script chỉ là ví dụ giả định chỉ in ra, không số liệu/CVE/MySpace.
8. Chọn bìa: `exports/poster.jpg` (khung ≈ 8,3 s, có `Chỉ là chữ?`, terminal và con dấu `XSS`) hoặc frame khác thoả điều kiện ở mục "Ảnh bìa". Xem crop từng nền tảng.
9. Chọn lịch đăng (SEC vào thứ 4; đăng SEC-02 trước SEC-03). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` (`published`) và chuyển stage. Agent không publish.
