# QA — SEC-02 XSS: vì sao một đoạn text có thể nguy hiểm? (bản render vi, 85,97 s)

- Người kiểm: qa-reviewer (độc lập), 2026-12-07. Không sửa video/nội dung.
- Bản kiểm: `exports/sec02-xss-vi-sao-text-co-the-nguy-hiem.vi.mp4`, `exports/subtitles_vi.srt`.
- Cách kiểm: ffprobe/ffmpeg trên mp4 xuất ra; trích frame 2 fps (172 frame) xem theo contact sheet, rồi xem lại 10–30 fps ở các đoạn chuyển cảnh nghi vấn (7,3–8,2 s; 23,2–29,2 s; 33,4–36,2 s; 75,9–78,5 s); đo bbox mực bằng mã riêng (lọc màu navy thân, bỏ bóng xanh); ASR tiếng Anh trên từng beat của `vo.vi/`.
- **Kết luận: `gates.qa = failed`.** 0 blocker, **2 major**, 8 minor. Cả hai major sửa nhỏ, chỉ cần dựng lại đoạn S4 (28,8–37,8 s) và nhịp xuất hiện hộp `html.escape(c)` ở S9 (≈78 s), rồi cho QA kiểm lại hai đoạn đó.

## Lỗi

| ID | Mức | Thời điểm | Mô tả | Cách sửa (nguyên văn đề xuất) |
|---|---|---|---|---|
| M1 | **major** | 34,0–35,4 s (snap zoom S4) | Vi phạm quy tắc 1 của người dùng và chính ghi chú storyboard ("sau khi thông tin đã hiện trọn"). Zoom bắt đầu tại 34,0 s khi thẻ terminal ĐÚNG mới in `DUNG : <p>&lt;b&gt;` (frame 34,1: dòng thứ ba `hi&lt;/b&gt;</p>` chưa có, các ô tô vàng còn trống). Trong lúc zoom ×1,6: mép trái bị cắt (`NG:`, `nput:`, `ut:`, `g :`), dòng kết quả chỉ hoàn tất khi người xem đang ở cận cảnh. Terminal ĐÚNG chỉ hiện trọn lần đầu ở 35,6 s, SAU zoom. (Thẻ code 5 dòng thì đã hiện trọn từ 32,6 s: chỉ phần terminal vi phạm.) Producer ghi "chỉ tràn sau khi thông tin đã hiện trọn": không đúng với bản render. | Hai cách, chọn một: (a) dời snap zoom sang sau khi terminal in xong và đứng yên ≥ 1 s: bắt đầu zoom ≥ 35,6 s (hoặc đẩy tiến trình in dòng DUNG lên sớm để xong trước 34,0 s); khi đó D2 pill vào sau; hoặc (b) bỏ snap zoom, giữ `&lt;` `&gt;` tô vàng (đã đọc rõ ở 36–38 s). Sau sửa, ghi mốc zoom thật vào storyboard "Chỗ lệch có chủ ý" #3 (hiện ghi 34,0–35,1; thực tế 34,0–35,4). |
| M2 | **major** | ≈78,0–78,1 s (3 frame: 77,9 + 3f, 4f, 5f) | Hộp `html.escape(c)` rơi vào từ phía trên và đè lên con dấu `TEXT` (che nửa dưới con dấu), sau đó nảy xuống dưới rồi lên lại chỗ cuối (y dao động ≈ 25 px). Chồng hình không nằm trong "Chỗ lệch có chủ ý". Producer tắt kiểm bố cục ở khung đang chuyển động nên không bắt được. | Cho hộp rơi vào từ dưới/cạnh hoặc fade-in tại vị trí cuối (y ≈ 760–790 sau khi con dấu đã ổn định), không đi qua vùng con dấu (x 310–770, y 508–740). Hoặc ghi vào storyboard là chồng có chủ ý và đã duyệt (không khuyến nghị). |
| m1 | minor | 7,7–7,8 s (con dấu `XSS` đóng 2,6×), 76,2–76,3 s (con dấu `TEXT` đóng 2,6×) | Con dấu phóng to chồng lên chip `thẻ`/`chữ` và mép dưới thẻ terminal (7,7 s) và dòng `Chuỗi từ người dùng =` (76,2 s), tràn ra mép khung. Khoảng 2–3 frame, là cú đóng con dấu có chủ ý nhưng storyboard "Chỗ lệch có chủ ý" không liệt kê. Không thành phần quan trọng bị mất (chữ chính đã đọc từ trước). | Thêm mục #7 vào "Chỗ lệch có chủ ý": "Con dấu đóng 2,6× chồng chữ 2–3 frame (7,7 s, 76,2 s), có chủ ý." |
| m2 | minor | SRT cue 12 (25,86–27,30 s, 1,44 s) và cue 22 (44,92–46,28 s, 1,36 s) | Dưới mục tiêu 1,5 s của dự án; đạt ngưỡng docs/04 (≥ 1,2 s và ≈ 0,3 s/từ: 5–6 từ trong 1,44 s ≈ 0,26 s/từ; 4 từ trong 1,36 s ≈ 0,34 s/từ). Cue 12 hơi gấp. | Gộp cue 12 với cue 13 thành 2 dòng ("Đây là chuỗi sách giáo khoa vô hại," / "mình chỉ in ra, không chạy.") nếu ≤ 30 ký tự/dòng (dòng 1 = 35 ký tự: không đạt; giữ nguyên nếu không gộp được). Chấp nhận được nếu giữ nguyên. |
| m3 | minor | 40,0–42,5 s | Lưới 2×2 dựng dần từ góc trái trên: 40,0 s chỉ có một thẻ `Thân HTML` lệch trái (bbox 177–862, tâm 519,5), 41,0 s hai thẻ, 42,0 s ba thẻ thiếu `URL`. Quy tắc "Các cụm hai thẻ phải đối xứng quanh 540 ngay cả khi mới có một thẻ" (production-lemo.md) không được áp cho trạng thái dựng. Bố cục cuối đối xứng (tâm 539,5). | Cho bốn thẻ vào cùng lúc (fade/scale tại chỗ) hoặc vào theo cặp (hàng 1 cả hai thẻ, hàng 2 cả hai thẻ). |
| m4 | minor | 29,0–29,3 s | Chip `Cách sửa` bị thẻ `Python 3` mới trượt vào che một phần (frame 29,2). 1–3 frame, sau lật trang. | Cho thẻ `Python 3` vào sau chip hoặc đặt chip ở lớp trên. |
| m5 | minor | 69,4–74,0 s | Chú thích `HttpOnly: JS không đọc được cookie` / `· không ngăn XSS`: dòng 2 mở đầu bằng dấu chấm giữa "·" (mồ côi sau ngắt dòng). Chữ khớp #39 của bảng đã fact-check, chỉ là trình bày. | Ngắt dòng trước dấu "·" hoặc bỏ "·" khi xuống dòng. Nếu đổi chữ (bỏ "·") thì chạy delta fact-check dòng #39. |
| m6 | minor | 40–47 s, 58–64 s, 53–57 s | Chữ nhỏ có gạch ngang chèn qua thân (`Một kiểu escape cho mọi chỗ`, `Chỉ chặn chữ script`, `innerHTML`) khó đọc ở ≈ 30 px trên điện thoại; nghĩa vẫn truyền được nhờ dấu ✗ và VO. | Cân nhắc làm chữ to hơn 34–36 px hoặc gạch ngang mỏng/lệch xuống dưới thân chữ. Không bắt buộc. |
| m7 | minor | toàn phim | Cỡ chữ dưới docs/04 (nhãn ≈ 30–34 px, code 36 px, phụ đề 40 px; docs/04: nội dung ≥ 44 px). Đã biết (mục mở, khung đối xứng 720 px), ghi nhận không chặn. Cụm chính trải x 177–902 (lệch 3 px ra ngoài 180–900; bóng tới 907): không đáng kể. | Chủ kênh chốt mục mở. |
| m8 | minor | tài liệu | `video/BUILD-NOTES.md` ghi loudness −14,9 LUFS; đo lại trên AAC của mp4 xuất ra: **−14,0 LUFS** (true peak −2,5 dBFS, LRA 1,9). Producer báo thấp hơn thực tế 0,9 LU. `status.yaml` còn `gates.qa: pending`. | Cập nhật BUILD-NOTES cho khớp số đo. |

## Kết quả theo checklist

### (1) Mở đầu, chữ trên hình, an toàn nội dung
- **Frame đầu (0,0 s) đủ thông tin**: chip `Demo · in ra terminal`, tiêu đề `Chỉ là chữ?`, thẻ terminal thấy trọn cả hai mép (x 177–902) với `input: <b>hi</b>` và `SAI  : <p><b>hi</b></p>`, phụ đề dòng đầu. Không rơi từng ký tự. Không chip mã tập ("SEC · 02") ở bất kỳ frame nào: **đạt**. Chip `thẻ`/`chữ` hiện từ ≈ 3,3 s và con dấu `XSS` đóng ≈ 7,7 s (đúng lúc VO nói tên lỗi). Hook đọc được khi tắt tiếng: đạt.
- **Chữ trên hình khớp bảng đã fact-check (45 dòng) và "Delta khi dựng"**: đạt, không thấy chữ lạ.
  - D1: nhãn `Dữ liệu thành một phần của HTML` (21,0–23,3 s): đúng nguyên văn.
  - D2: `< được đổi thành &lt;` và `> được đổi thành &gt;` (hai pill xếp dọc, 35,6–37,9 s): **hiển thị đúng nguyên văn, không bị nuốt thành thẻ**. Terminal ĐÚNG hiện đủ `&lt;b&gt;` / `hi&lt;/b&gt;</p>`. `<b>hi</b>`, `<p>…</p>`, `<script>` hiện đúng ở mọi chỗ.
  - D3 (`Lớp đầu:` / `escape đúng ngữ cảnh`): đúng.
  - `Nội dung là text thuần:` hiện từ 51,0 s và luôn cùng khung với `✗ innerHTML` (xuất hiện ≈ 56,0 s): đạt.
  - Các chip DECOR (`Định nghĩa`, `Code sai`, `Cách sửa`, `Đúng ngữ cảnh`, `Công cụ`, `Lọc input`, `Lớp dự phòng`, `Phán quyết`) và nhãn `Giọng đọc tạo bằng TTS (AI)` ở cảnh cuối: đúng bảng.
- **Chuỗi `<script>alert(1)</script>`**: chỉ ở khoảng 24,7–28,7 s (input gõ ra từ 24,0 s: `inpu…`, rồi `<script>` từ ≈ 24,7 s; kết thúc bằng wipe ở 28,7 s). Mọi frame trong khoảng đó đều có nhãn `Ví dụ giả định` / `chỉ in ra, không chạy` cùng khung (nhãn có từ 23,8 s, trước chuỗi). Không có ở frame nào khác: **đạt**.
- Không cảnh trình duyệt/popup/hộp thoại, không chữ `html.parser`, "đã thử trên browser": **đạt**. Luật 9: không payload đánh cắp, không bypass, không mục [4] của demo: **đạt**.
- Nhãn opinion: `Theo mình:` / `để template/thư viện escape` (giấy ghi chú từ ≈ 79,7 s) và VO "Theo mình, hãy để template hoặc thư viện làm việc đó": còn: **đạt**. Nhãn nguồn `Nguồn: OWASP`, `Nguồn: MITRE CWE-79`, `Nguồn: OWASP, MITRE`: còn.
- PII/thông tin nhạy cảm: không có (không terminal thật, không tab, không tên người/công ty): **đạt**.
- Mô tả: bản nháp trong storyboard có dòng TTS ("Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS)"). Dòng "làng hư cấu" không áp dụng (không phải Đình Sinh). `publish.md` chưa có. Lưu ý cho publisher-prep (không chặn QA): bản nháp ghi "Cách phòng chính: escape/output encoding"; fact-check đã chốt không dùng "phòng chính", chỉ "hiệu quả nhất theo MITRE".

### (2) Căn giữa x=540 (đo bbox mực trên frame 1080×1920, bỏ bóng xanh)
| Thành phần | Thời điểm | Tâm đo |
|---|---|---|
| chip đầu (nhiều chip) | 0–85 s, mọi frame ổn định | 539,5–540,0 |
| tiêu đề `Chỉ là chữ?` | 1 s | 539,5 |
| tiêu đề `XSS` | 12 s | 539,5 |
| tiêu đề `Chỉ lọc input: chưa đủ` | 58–62 s | 539,5–540,0 |
| thẻ terminal/code (thân, bỏ bóng; mép 176–902) | 0–36 s | 539,5–540,0 |
| lưới 2×2, ✗, Jinja2/JavaScript, Lớp đầu/CSP (S5–S8) | trạng thái đứng | 539,5–540,0 |
| `Chuỗi từ người dùng =` | 76–83 s | 539,5 |
| con dấu `XSS` (đỏ, −8°) | 8,0–8,6 s | 540,0–540,5 |
| con dấu `TEXT` (xanh) | 78,5–81 s | 540,0 |
| giấy ghi chú vàng (xoay) | 80,5–81,5 s | 539,5 (80,0 s: 541,0 trong lúc xoay vào) |
| phụ đề (hộp navy, mọi cụm) | cả phim | 539,5–540,0 (ngoại lệ 542,5 ở frame 22,0 s và 85,5 s trong lúc hộp đang vào/ra) |
| nhãn TTS + ngăn kéo outro (thân) | 84 s | 540 (bbox có bóng 542) |
Mọi trạng thái đứng ≤ 1 px: **đạt**. Con dấu XSS −8° đo 540,0–540,5 trên mp4 (producer báo 538,5 do viền lem; tôi không tái hiện số đó): chấp nhận. Ngoại lệ chỉ ở frame chuyển động (hộp phụ đề vào/ra, thẻ gõ, lưới dựng m3, snap zoom M1).

### (3) Vùng an toàn, phụ đề, thời gian đọc
- Chữ/thẻ: y ≥ 261 (chip), thẻ cuối ≈ y 1275 (ngăn kéo outro): trong 250–1470; x 177–902 (giới hạn 180–900, lệch 3 px, chấp nhận). **Đạt**.
- Phụ đề: hộp y 1296–1435 (một dòng: 1348–1435), ≤ 1440; mọi cụm ≤ 2 dòng × ≤ 30 ký tự (kiểm bằng mã trên SRT, 38 cụm); từ khoá tô vàng; không chồng nội dung chính. **Đạt**. Hai cụm ngắn: m2.
- SRT khớp `vo.json` `text` từng ký tự (so cả chuỗi): **đúng**; thuật ngữ đúng chính tả (XSS, HTML, f-string, html.escape, Jinja2, HttpOnly, innerHTML). Không có số trong VO: không vi phạm quy tắc số.
- Đủ thời gian đọc chữ trên hình: đạt (không nhãn nào dưới 1,2 s; D2 pill thứ hai hiện 36,2–37,9 s ≈ 1,7 s).
- Snap zoom: **không đạt** (M1). Các cú rung/đóng con dấu: m1.
- Nhấp nháy: có wipe phủ toàn màn hình (vàng/xanh/navy) 3–6 frame ở 8,8; 15,0; 28,8; 37,8; 48,2; 57,0; 63,4; 74,3; 82,3 s, cách nhau ≥ 5 s (không quá 3 lần/s, không đảo sáng–tối liên tục); nhảy độ sáng trung bình lớn nhất 51/255 ở 82,4 s. Chấp nhận, không gây hại đáng kể.
- Hộp `html.escape(c)` đè con dấu: M2. Các khoảng chồng khác: chỉ m1/m4.

### (4) Kỹ thuật
- H.264 High, yuv420p, **1080×1920**, **30 fps** (2579 frame), AAC LC 48 kHz stereo ≈ 196 kb/s, **85,967 s** (≤ 100 s, trong 30–90 s): **đạt**. Dung lượng 56,6 MB.
- Loudness (AAC, ebur128): **−14,0 LUFS**, LRA 1,9, true peak **−2,5 dBFS** (≤ −1,5), max sample −2,6 dB: **đạt** (m8: số producer ghi cũ).
- Nhạc không át lời: RMS khi nói −12,7 dBFS, RMS ngoài lời −21,0 dBFS (nhạc+foley thấp hơn lời ≈ 14 dB theo `mix.log`); hai lặng thật 7,44–7,76 s và 75,96–76,26 s đúng log. **Đạt** (nghe thật bởi người: xem mục 6).
- 30 fps chưa thử đăng nháp trên nền tảng (mục mở đã biết).

### (5) Khớp script v1.1
Lời đọc từng beat 1–10 khớp cột VO của `script.vi.md` v1.1 từng ký tự (kiểm bằng mã); beat 11 là outro cố định ("Follow kênh và ấn thích để không bỏ lỡ video mới!"). Không thêm/xoá khẳng định so với bản đã pass fact-check; hedge ("chỉ in ra, không chạy", "cần bật", "không ngăn XSS xảy ra", `Theo MITRE`, `OWASP nói`) còn đủ. **Đạt**.

### (6) Phát âm tiếng Anh: kiểm sơ bộ bằng ASR, CHƯA phải kết luận
Whisper medium, `language=en`, chạy trên từng `beat_XX.wav` (có `initial_prompt` chứa danh sách thuật ngữ, nên **thiên về PASS hơn thực tế**: không dùng để kết luận "đọc đúng"). Từ nghe ra đúng: XSS (3 lần), HTML (beat 1, 3, 6), browser, f-string, html.escape (nghe "html .escape"), Jinja2 (nghe "Jinja2", tốt hơn ghi chú FAIL trong `pronunciation.tsv`), autoescape, textContent (nghe "text content"), innerHTML, OWASP, MITRE, encoding/output encoding, Content Security Policy, CSP, HttpOnly, cookie(s), script, template, JavaScript, Follow.

**Danh sách người cần nghe (ưu tiên từ trên xuống):**
1. **"thẻ bee"** ở beat 3 (≈ 19,0 s và 19,98 s): ASR nghe "the b key" / "the b key,": nghi "bee" bị kéo dài hoặc thêm âm "key". Nghe kỹ có ra chữ cái B tiếng Anh sạch không.
2. **U R L** ở beat 6 (≈ 42,9 s): ASR nghe "UDL" (FAIL, giống ghi chú tsv). Nghe kỹ chữ "R".
3. **escape** lần đầu ở beat 5 (≈ 29,0–30,0 s, "Cách sửa: escape trước khi ghép"): ASR nghe "S -Scaped" (chữ "e" đầu bị nuốt?); các lần sau (beat 6, 7, 10) đúng.
4. **"HTML dot escape"** (beat 5, ≈ 31,3–31,9 s): ASR nghe "html .escape" nên đạt, nhưng cần nghe có đúng "dot" hay đọc rời rạc.
5. **Jinja two** (≈ 49,0 s) và **OWASP "Oh wasp"** (≈ 58,7 s): `pronunciation.tsv` ghi FAIL mọi biến thể trong lúc ASR trên bản render lại nghe đúng; người nghe quyết (có thể tin ASR vì có prompt).
6. **MITRE "Miter"** (≈ 45,2 s), **H T M L** (đọc rời từng chữ cái, tự nhiên không?), **inner H T M L** (≈ 55,9 s), **HTTP only** (≈ 69,6 s), **CSP**, **f string**, **com ment** (comment, ≈ 15,6 s).
7. Nhịp ngắt câu: tập đọc 85,4 s; không phát hiện ngắt bất thường trên SRT/word timing, nhưng người nghe cần nghe hết một lượt.
`pronunciation.tsv` vẫn toàn `ear?`; tập này cần danh sách nghe trên đưa vào `publish.md` (theo style.md).

### (7) License asset
- Noto Serif (OFL 1.1), Be Vietnam Pro (OFL 1.1), JetBrains Mono (OFL 1.1): có trong `assets/LICENSES.md`; file `OFL-notoserif.txt`, `OFL-jetbrainsmono.txt`, `bevietnampro_OFL.txt` có ở `video/fonts/` (tiêu đề dòng đầu "Copyright 2022 The Noto Project Authors" khớp).
- Nhạc: sample CC0 (FreePats, Karoryfer, VCSL), khớp `video/out/instruments.txt` và bảng CC0 trong `~/lemo-opuscar/core/audio/INSTRUMENTS.md`; không dùng nguồn CC-BY: **đạt**. Foley tự tạo bằng mã. Giọng Hải Đăng: theo `series/tech-shorts/voice.md` (đã chốt 2026-11-27); nhãn TTS có trên hình.
- Ghi chú nhỏ: dòng "Engine halftone-dossier" ghi "theo LICENSE của thư viện" chưa nêu tên license cụ thể. Không chặn.

## Việc cần làm trước khi QA lại
1. Sửa M1 (snap zoom/terminal ĐÚNG) và M2 (hộp `html.escape(c)` đè con dấu); nên sửa kèm m3, m4, m5.
2. Dựng lại xuất mp4; cho QA kiểm lại các đoạn: 28,8–37,8 s, 40–43 s, 75,9–79 s, loudness và độ dài.
3. Người nghe VO theo mục 6 trước publish; cập nhật `pronunciation.tsv` và `publish.md`.


## Sửa sau QA (motion-producer, 2026-12-07)
Chưa qua QA độc lập: QA chạy delta. Không đổi chữ nội dung hay giọng đọc; `gates.qa` giữ nguyên.
- M1: snap zoom dời sang 35,6–36,95 s (×1,3, tâm x=540), sau khi terminal ĐÚNG in xong; pill chú thích dời sang 36,9 s. Đã ghi vào storyboard "Δ khi dựng sau QA".
- M2: hộp `html.escape(c)` vào bằng scale tại chỗ; `check_layout --strict` (bỏ khung wipe) không còn chồng nào, kể cả khung chuyển động.
- m1: con dấu đóng từ ×1,5 thay ×2,6; còn 1 khung sát 1 px (76,25 s).
- m3: lưới 2×2 vào cùng lúc, đối xứng. m4: thẻ trượt không vượt vị trí cuối. m5: ngắt dòng HttpOnly trước/sau "·" (chữ y nguyên). m6: bỏ gạch ngang chèn chữ. m8: BUILD-NOTES sửa theo số đo thật.
- m2, m7: giữ nguyên (chấp nhận / chờ chủ kênh).


## QA delta (qa-reviewer độc lập, 2026-12-07) — kết quả: PASSED (có điều kiện người nghe/chủ kênh)
Đo lại trên `exports/sec02-xss-vi-sao-text-co-the-nguy-hiem.vi.mp4` mới, không dùng số của producer.
- Kỹ thuật: H.264 1080×1920, 30 fps, AAC, 85,967 s; ebur128: **−14,0 LUFS**, LRA 1,9, true peak **−2,5 dBFS**. BUILD-NOTES (m8) khớp số đo. SRT 38 cụm, chữ không đổi; giọng đọc không đổi.
- **M1 đạt.** Frame 35,4 s: terminal ĐÚNG đã hiện trọn (code + output) trước zoom; 35,8/36,2 s: zoom ×1,3, thẻ code/terminal còn nguyên, mép trái không bị cắt, chip "Cách sửa" còn; 36,6 s zoom ra; 36,9 s pill `< được đổi thành &lt;` đang scale vào, 37,2 s hai pill đủ (`<`→`&lt;`, `>`→`&gt;`), cách phụ đề ≥ 100 px, không chồng. Chữ D1/D2 đúng.
- **M2 đạt.** Từng frame 75,9–79 s (và 30 fps quanh 77,85–78,35 s): hộp `html.escape(c)` scale tại chỗ dưới con dấu TEXT; khi overshoot vẫn còn khe hở (~15–18 px), không chạm/đè.
- **m1 chấp nhận (minor còn lại).** Ở ≈76,2 s con dấu TEXT còn mờ/đang đóng, góc phải trên sát dấu `=` của "Chuỗi từ người dùng =" (chạm ~1 frame, bán trong suốt, trong animation đóng dấu). Không ảnh hưởng đọc; chấp nhận, nên lùi con dấu thêm ~10 px nếu có dịp.
- **m3 đạt.** Lưới 2×2 (40–42,5 s) cả 4 ô vào cùng lúc; đo mép navy các hàng: x 175–904, tâm **539,5** cả hai hàng.
- **m4 đạt.** Frame 29,2 s: chip "Cách sửa" nguyên vẹn, thẻ Python 3 không đè.
- **m5 đạt.** `HttpOnly: JS không đọc được cookie ·` / `không ngăn XSS` (66–71,5 s), chữ đúng.
- **m6 đạt.** Không còn gạch ngang qua chữ ("Một kiểu escape cho mọi chỗ" có dấu ✗ vẽ nét bên cạnh, chữ rõ).
- **Căn giữa:** phụ đề 539,5 ở 8,3/47/52/66/70,5/71,5 s; thẻ nội dung 177–902 → 539,5; con dấu XSS đỏ (8,4 s) đo pixel đỏ 350–729 → **539,5** (không tái hiện 538,5 của producer; chấp nhận); outro (84,5/85,5 s) căn giữa.
- **Không lỗi mới:** hook 0 s hiện đủ tiêu đề + terminal; nhãn "Ví dụ giả định / chỉ in ra, không chạy" vẫn đi cùng `<script>` (theo kiểm trước, không đổi); TTS label có ở outro; không PII; wipe cách nhau ≥ 5 s.
- Còn mở, không chặn: **m2/m7** (cụm phụ đề ngắn; chữ chú thích nhỏ như dòng HttpOnly dưới cỡ docs/04): chờ chủ kênh quyết.

### BẮT BUỘC người nghe trước publish-ready (không chặn gate QA)
Lỗi phát âm tiếng Anh do ASR không đáng tin; người nghe hết VO, ưu tiên: 1) thẻ bee (≈19,0 / 19,98 s); 2) U R L (≈42,9 s); 3) escape lần đầu (≈29–30 s); 4) HTML dot escape (≈31,3–31,9 s); 5) Jinja two (≈49 s); 6) Oh wasp/OWASP (≈58,7 s); 7) Miter/MITRE (≈45,2 s); 8) H T M L; 9) inner H T M L (≈55,9 s); 10) HTTP only (≈69,6 s); 11) f string; 12) com ment (≈15,6 s). Cập nhật `pronunciation.tsv`, đưa danh sách vào `publish.md`; lỗi nghe được → quay lại motion-producer sửa `tts_text`.
