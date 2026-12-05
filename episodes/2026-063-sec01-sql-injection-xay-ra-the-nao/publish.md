# Publish — 2026-063-sec01-sql-injection-xay-ra-the-nao

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng gốc kiểm script v1 (0 blocker, 0 major, 4 minor); bốn minor (M1–M4) đã được áp dụng nguyên văn, script lên v1.1 (313 âm tiết). Sau đó có **Delta chữ trên hình (bản ascii-crt)** ngày 2026-11-28: passed, chỉ minor (D8 dấu ✗ hiện như `×`, D9 câu SQL `'it` / `s'` ngắt 2 dòng, D10 hạt chữ cụt khi chuyển cảnh).
- QA: `status.yaml` ghi **passed**, dựa trên **Lần 2** của `qa.md` (2026-11-30, export dựng lại 10:33): 0 blocker, 0 major, 9 minor. Lần 1 **failed** (2 major căn giữa: bảng S7 tâm 568, khung S9 tâm 515,5) đã được sửa và đo lại ở Lần 2; số đo Lần 1 không dùng trong tài liệu này. Phần nghe bằng tai QA không làm được.
- `stage` vẫn là `qa` theo chỉ đạo; chỉ chuyển `publish-ready` khi con người đã nghe hết danh sách dưới đây. (Lưu ý: `status.yaml` hiện ghi `stage: production`, xem báo cáo lệch.) Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Mốc thời gian lấy theo `assets/audio/vo.vi/vo.json` hiện hành (giọng Hải Đăng, gap 0,3 s, hai khoảng lặng thêm 1,3 s trước nhịp 4 và nhịp 6). `vo.json` chỉ có mốc theo **nhịp**, không có mốc từng từ; mốc trong ngoặc là mốc ước lượng từ `qa.md` Lần 2, người nghe cần tự canh trong nhịp. Cột thời gian "planned" của script (≈73 s) là ước lượng cũ, không dùng.

| Nhịp | Bắt đầu (s) | Dài (s) | Nội dung chính |
|---|---|---|---|
| 1 | 0,00 | 8,56 | hook, demo giả, tên lỗi |
| 2 | 8,86 | 9,52 | bảng users giả, f-string, True/False |
| 3 | 18,68 | 6,16 | gõ chuỗi sách giáo khoa, True |
| (lặng 1) | 24,84 | 1,30 | nhạc về 0, còn tiếng phòng |
| 4 | 26,14 | 9,04 | dấu nháy đóng chuỗi, vế OR |
| 5 | 35,48 | 7,36 | it's, lỗi cú pháp |
| (lặng 2) | 42,84 | 1,30 | digital zero |
| 6 | 44,14 | 8,00 | tham số hoá |
| 7 | 52,44 | 9,20 | chạy lại, False |
| 8 | 61,94 | 9,36 | escape chưa đủ, không quyết định quyền |
| 9 | 71,60 | 9,60 | placeholder, "Theo mình" |
| 10 (outro) | 81,80 | 2,80 | "Follow kênh…" |

## Điều kiện còn mở và checklist nghe tai

QA không nghe được. Các điểm dưới đây lấy từ ASR (faster-whisper medium) trên bản mix Lần 2 và `asr_diffs` trong `vo.json`. `pronunciation.tsv` của tập có 14 mục, **tất cả còn `ear?`**, chưa ai nghe xác nhận. Nghe liền toàn bộ 0–84,6 s có tiếng, rồi xem lại một lượt tắt tiếng.

- [ ] **26,4–27 s (nhịp 4, đầu nhịp) — ưu tiên.** "Dấu nháy đóng chuỗi": ASR nghe "Rồi nhé, đóng chuỗi" (`vo.json` ghi dấu nháy → rồi nhé, cả Lần 1 và Lần 2). Nếu tai nghe "rồi nhé" thì nghĩa đổi, phải tạo lại nhịp 4.
- [ ] **55–57 s (nhịp 7) — ưu tiên.** "một ký tự trong mật khẩu": ASR nghe "trong một khẩu" (`vo.json` ghi mật → một). "Mật" có bị nuốt không.
- [ ] **8,9–9,5 s (nhịp 2) — ưu tiên.** "Bảng users giả" (TTS đọc "diu dờ"): ASR nghe "riu giờ"/"Giu Giờ". Có nghe ra "users" không; "alice" (a lít, ASR nghe "alit").
- [ ] **16,4–18,2 s (nhịp 2) và 22,7–24 s (nhịp 3).** True ("tru") và False ("phôn-xờ"): ASR nghe "chu", "phôn sờ". Có nghe ra True/False không, "xờ" có thừa không.
- [ ] **≈29–30 s (nhịp 4).** "vế OR luôn đúng" (TTS "o rờ"): ASR nghe "ô giờ"/"V.O.". Có nghe ra "o rờ", và "vế" không.
- [ ] **≈35,5–43 s (nhịp 5).** "it's" (TTS "ít sờ"): ASR nghe "ít sờ". "Dấu nháy đơn" (ASR nghe "nhái").
- [ ] **42,84–44,14 s (lặng 2) và 44,14–44,65 s (đầu nhịp 6).** Khoảng lặng 1,3 s (digital zero) có tự nhiên không, có giống lỗi mất tiếng không. "Trong" (TTS "pai thon" cho Python) còn nghe rõ sau tiếng degauss không (Lần 2: còn đúng một cửa sổ 20 ms ở 44,24 s mà âm đệm ngang lời).
- [ ] **24,84–26,14 s (lặng 1).** Chỉ còn tiếng phòng, có tự nhiên không.
- [ ] **61,94–64 s (nhịp 8).** "escape" (TTS "ét kếp"): ASR nghe "ad kép". "MITRE" (TTS "mai tơ").
- [ ] **≈72–80 s (nhịp 9).** "placeholder" (TTS "plây sờ hôn đơ"): ASR nghe "PLACER HONDER". Có nghe ra "plây sờ hôn đơ" không.
- [ ] **≈80,5 s (cuối nhịp 9).** "thói quen": ASR nghe "khói quen".
- [ ] **0–2 s (nhịp 1).** "đăng nhập" (ASR Lần 2 nghe đúng; `vo.json` còn ghi đăng → đang). "SQL Injection" (TTS "ét kiu eo in giếc sần").
- [ ] **Từ 81,8 s (outro).** Đúng nguyên văn "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Nhãn "Giọng đọc tạo bằng TTS (AI)" hiện 82–86 s.
- [ ] **Xem tắt tiếng.** Hook 0–3 s thấy ngay `-> True` cạnh mật khẩu sai và nhãn "Demo · dữ liệu mô phỏng".

Nếu nghe thấy thiếu hoặc sai chữ, hay thuật ngữ không rõ: tạo lại nhịp đó, chạy lại timing, render rồi QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập SEC-01, tập 1/30 của series SEC, đồng thời là tập 63 trong thư mục episode của dự án (chuỗi 210 tập công nghệ). Pillar An ninh mạng & bảo mật, format code-in-60s, công cụ Lemo-Opuscar, style `ascii-crt`. Khái niệm: nối dữ liệu người dùng vào câu SQL làm dữ liệu bị hiểu thành câu lệnh (SQL injection); truy vấn có tham số (placeholder `?`) giữ dữ liệu tách khỏi cấu trúc câu lệnh; escape thủ công có thể giúp nhưng chưa đủ; tham số hoá không quyết định ai được truy cập. Chỉ demo trên bảng SQLite giả trong bộ nhớ.
- **File:** `exports/sec01-sql-injection-xay-ra-the-nao.vi.mp4`. Số đo **theo `qa.md` Lần 2** (publisher-prep không có shell nên không tự đo; chưa đo lại, chưa lấy md5): 1080×1920, 24 fps CFR (2066 frame), H.264 yuv420p, color_range tv, bt709, AAC 48 kHz stereo, 86,083 s; −14,1 LUFS, LRA 1,9 LU, true peak −1,3 dBTP (đạt docs/04 ≤ −1; cao hơn mức −1,5 dBTP yêu cầu riêng 0,2 dB, minor).
- Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04. Không ảnh hưởng việc đăng. 24 fps là theo style `ascii-crt`/docs/04 cho Lemo; cần xem preview sau khi nền tảng mã hoá lại.
- **SRT:** `exports/subtitles_vi.srt`, 35 cụm (34 cụm burned + câu outro 81,8–85,2 s), mỗi cụm ≤ 2 dòng, dòng dài nhất 30 ký tự (theo qa.md). Phụ đề đã burn vào hình, gõ từng từ, viết HOA ở dải LOG. Chữ phụ đề giữ nguyên ký hiệu (True/False, SQL, f-string, it's).
- **Giọng:** VieNeu v3 Turbo, giọng Hải Đăng. Giấy phép TTS hiện chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (mục mở của dự án). Font JetBrains Mono (OFL), nhạc/foley tổng hợp: `video/CREDITS`, `assets/LICENSES.md`.
- **Ảnh bìa:** `exports/poster.jpg`, 1080×1920, lấy ở ≈8,6 s (theo qa.md). Vạch `═` dưới tiêu đề "SQL Injection" đang gõ dở và lệch trái (minor). Nếu dùng làm bìa, xem lại crop từng nền tảng; có thể chọn frame khác (vd. 0–5 s có `-> True` cạnh mật khẩu sai, hoặc khung chốt 75–85 s) nhưng phải chọn frame có nhãn "Demo · dữ liệu mô phỏng".
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04): Facebook Reels **bật** khai báo AI (giọng TTS thuộc diện "realistic-sounding audio"). TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định. YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, nhưng vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog), SEC đăng vào **thứ 4**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng. Đây không phải tập EXP nên không thêm dòng "tình huống giả định". Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **ít nhất một link hạng A (S5, MITRE CWE-89)** và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa (chỉ YouTube). Chưa có hashtag kênh, không tự đặt, không có thẻ mã tập (nháp trong storyboard nếu có mã tập thì đã bỏ). Bộ thẻ dùng: `#sqlinjection #baomat #python #laptrinh #sql`.
- **Quy tắc nội dung bảo mật (bắt buộc cho caption):** khung phòng thủ ngay từ dòng đầu; nói rõ là demo trên bảng giả trong bộ nhớ; **không chép chuỗi payload vào caption** (video đã hiện, caption không lặp lại), không thêm biến thể payload, không UNION/blind/công cụ/tên sản phẩm, không hướng dẫn tấn công. Đặt "dữ liệu mô phỏng" trong mọi caption.
- **Số và tên:** tập không có số liệu, tên công ty, CVE hay thống kê. Không thêm "phổ biến nhất", "top OWASP", "bao nhiêu vụ". Tên dùng được: SQL, Python, SQLite, f-string, placeholder, OWASP, MITRE CWE-89, sqlite3, như trong video.

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**; sources.md ghi các link đã mở ngày 2026-11-28. Người đăng mở lại trước khi dán.

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | OWASP Community — SQL Injection — https://community.owasp.org/attacks/SQL_Injection | dữ liệu không tin cậy dựng truy vấn; SQL không phân biệt control/data plane; escape thủ công "will not make your application secure" |
| S2 | A | OWASP Cheat Sheet — Query Parameterization — https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html | SQLi đổi cấu trúc câu lệnh; phòng tốt nhất bằng truy vấn có tham số. Trang **không** có ví dụ Python và **không** nói về escape |
| S3 | A | OWASP Cheat Sheet — SQL Injection Prevention — https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html | cấu trúc SQL tách khỏi giá trị; escape thủ công dễ sai, không khuyến khích; binding không quyết định quyền truy cập |
| S4 | A | Python docs — sqlite3 — https://docs.python.org/3/library/sqlite3.html | "Always use placeholders instead of string formatting"; placeholder `?` và tuple ở đối số thứ hai của `execute()` |
| S5 | A | MITRE CWE-89 — https://cwe.mitre.org/data/definitions/89.html | định nghĩa CWE-89; giảm thiểu bằng truy vấn có tham số; escape thủ công "can help, but it will not make your application secure" |
| S6 | A (tự chạy) | `research/code/demo.py`, `output.txt` (Python 3.9.6, SQLite 3.54.0) | True/False, `it's` gây lỗi cú pháp; không có URL |

Caption dùng S5 (bắt buộc), thêm S4 và S2/S3 nếu còn chỗ. S1 để ở mô tả YouTube/comment ghim. Không dùng nguồn nào ngoài bảng này.

### Bám fact-check

- **Escape không phải cách sửa.** Chỉ viết "escape thủ công có thể giúp nhưng chưa đủ" (S5, S1, S3). **Không** viết "escape ký tự là xong", "escape là đủ", hay đặt escape ngang hàng tham số hoá.
- **Tham số hoá không quyết định ai được truy cập.** Nếu nhắc tham số hoá, kèm ý "chặn dữ liệu đổi cú pháp, nhưng không quyết định ai được truy cập" (S3). **Không** viết "tham số hoá giải quyết mọi thứ", "cách duy nhất", "chống được mọi SQL injection", "an toàn tuyệt đối".
- **Không viết "nhanh hơn".** Nguồn không hỗ trợ ("prepared statement luôn nhanh hơn" nằm trong mục đã bỏ).
- **Không thống kê, không CVE, không vụ việc thật** (sources.md: không tìm/chưa kiểm). Không nói mức phổ biến, không nói "hết thời hay chưa" (đó là tập SEC-26).
- **Chỉ DB đồ chơi.** Nói rõ "bảng giả, SQLite trong bộ nhớ". Không khẳng định hệ thống thật hành xử y hệt; không nói "sqlite3 chặn nhiều câu lệnh".
- "Dấu nháy đóng chuỗi sớm, phần còn lại thành vế OR luôn đúng, nên cả điều kiện đúng" là cách đơn giản hoá đã được chấp nhận (bỏ qua thứ tự AND/OR). Nếu bị hỏi kỹ: `(name='alice' AND password='') OR '1'='1'`, vế sau luôn đúng nên đúng với mọi dòng.
- "Dấu nháy giờ chỉ là một ký tự trong mật khẩu" là suy ra từ kết quả False và S2/S3 (đã chấp nhận); "giá trị được gắn vào sau" chỉ nói đúng giao diện bind, không khẳng định cơ chế bên trong.
- Nhãn nguồn MITRE trên hình ghi đúng: "theo MITRE, escape có thể giúp nhưng không làm ứng dụng an toàn".
- Tập nói "mật khẩu mô phỏng", `s3cret` chỉ là dữ liệu mô phỏng có nhãn. Demo lưu mật khẩu dạng thô chỉ vì đồ chơi; caption **không** gợi ý đó là cách lưu mật khẩu (tập SEC-05 mới nói về hash).
- **Opinion:** duy nhất câu "Theo mình, hãy tập thói quen đó từ truy vấn đầu tiên" (nhịp 9, cả VO lẫn hình). Mọi câu ý kiến thêm vào caption phải mở bằng "Theo mình". Không có EXPERIENCE; không có phần hư cấu hay giả định ngoài việc demo là dữ liệu mô phỏng.
- Video **không** có nhân vật pixel/mascot (script ban đầu có, bản dựng không). Caption không nhắc mascot.

## TikTok

Caption vi:

```text
Mật khẩu sai nhưng hàm đăng nhập vẫn trả True? Đây là demo trên bảng SQLite giả trong bộ nhớ, không phải hệ thống thật. Lỗi này tên là SQL Injection: khi nối dữ liệu vào câu SQL bằng f-string, chuỗi người dùng gõ có thể bị hiểu thành câu lệnh.

Cách phòng chính trong Python là truy vấn có tham số (placeholder ?), để dữ liệu luôn chỉ là dữ liệu. Escape thủ công có thể giúp nhưng chưa đủ. Tham số hoá cũng không quyết định ai được truy cập.

Nguồn hạng A: MITRE CWE-89 https://cwe.mitre.org/data/definitions/89.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#sqlinjection #baomat #python #laptrinh #sql
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **SQL Injection xảy ra như thế nào?**

Biến thể: **SQL Injection xảy ra như thế nào? (demo trên dữ liệu mô phỏng)**

Mô tả vi:

```text
Mật khẩu sai nhưng hàm đăng nhập vẫn trả True. Video dùng một bảng SQLite giả trong bộ nhớ để cho thấy SQL Injection xảy ra thế nào, rồi cách phòng bằng Python. Đây là demo giáo dục trên dữ liệu mô phỏng, không phải hệ thống thật.

Nguyên nhân: hàm đăng nhập ghép tên và mật khẩu thẳng vào câu SQL bằng f-string. Dấu nháy trong chuỗi người dùng gõ đóng chuỗi mật khẩu quá sớm, phần còn lại thành một vế OR luôn đúng nên cả điều kiện đúng. Dữ liệu không còn là dữ liệu mà bị hiểu thành câu lệnh. Chỉ một dấu nháy đơn, như trong chữ it's, cũng làm câu lệnh lỗi cú pháp.

Cách phòng chính trong Python: truy vấn có tham số. Viết dấu ? thay chỗ giá trị, rồi truyền tên và mật khẩu riêng ở đối số thứ hai của execute(). Cấu trúc câu lệnh được định nghĩa riêng, giá trị được gắn vào sau nên chỉ được coi là dữ liệu. Tài liệu Python nói rõ: luôn dùng placeholder thay vì định dạng chuỗi.

Hai điều cần nhớ: escape ký tự thủ công có thể giúp nhưng không làm ứng dụng an toàn (theo MITRE). Tham số hoá chặn dữ liệu đổi cú pháp, nhưng không quyết định ai được truy cập.

Theo mình, hãy tập thói quen dùng placeholder từ truy vấn đầu tiên.

Nguồn:
S5 — MITRE CWE-89: https://cwe.mitre.org/data/definitions/89.html
S4 — Python docs, sqlite3: https://docs.python.org/3/library/sqlite3.html
S2 — OWASP, Query Parameterization Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html
S3 — OWASP, SQL Injection Prevention Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
Kết quả demo chạy thật trên Python 3.9.6 và SQLite 3.54.0.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#sqlinjection #baomat #python #laptrinh #sql #Shorts
```

Ghi chú: mô tả này có 4 nguồn (S5, S4, S2, S3); nếu YouTube cắt, bỏ S3 rồi S2 trước, giữ S5 và dòng TTS. Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Mật khẩu sai nhưng hàm đăng nhập vẫn trả True? Demo trên bảng SQLite giả trong bộ nhớ, không phải hệ thống thật. Nối dữ liệu vào câu SQL bằng f-string khiến chuỗi người dùng gõ bị hiểu thành câu lệnh: đó là SQL Injection.

Trong Python, cách phòng chính là truy vấn có tham số (placeholder ?). Escape thủ công có thể giúp nhưng chưa đủ, và tham số hoá không quyết định ai được truy cập.

Nguồn hạng A: MITRE CWE-89 https://cwe.mitre.org/data/definitions/89.html
Đọc thêm: https://docs.python.org/3/library/sqlite3.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#sqlinjection #baomat #python #laptrinh #sql
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Trong code của bạn, có chỗ nào vẫn đang nối chuỗi vào câu SQL không? Bạn đã chuyển sang placeholder bằng cách nào?**

Nội dung ghim:

> Tóm tắt (demo trên dữ liệu mô phỏng, SQLite trong bộ nhớ): nối dữ liệu người dùng vào câu SQL bằng f-string làm dữ liệu bị hiểu thành câu lệnh. Cách phòng chính là truy vấn có tham số: viết ? thay chỗ giá trị và truyền giá trị riêng ở đối số thứ hai của execute(). Escape thủ công có thể giúp nhưng chưa đủ (MITRE). Tham số hoá chặn dữ liệu đổi cú pháp, nhưng không quyết định ai được truy cập. Nguồn A: S5 https://cwe.mitre.org/data/definitions/89.html ; S4 https://docs.python.org/3/library/sqlite3.html ; S2 https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html ; S3 https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html

Khi trả lời comment:
- Giữ khung giáo dục và phòng thủ. Không đưa thêm payload, biến thể, hay hướng dẫn thử trên hệ thống thật; không trả lời yêu cầu "cho mình chuỗi để vào trang X". Nếu ai hỏi, nhắc video chỉ là bảng giả trong bộ nhớ.
- Ai hỏi "escape có đủ không": không, theo MITRE nó có thể giúp nhưng không làm ứng dụng an toàn; S3 nói escape thủ công dễ sai và không khuyến khích. Đừng nói escape là vô dụng.
- Ai hỏi "tham số hoá có đủ để an toàn không": chặn dữ liệu đổi cú pháp, nhưng phân quyền/kiểm soát truy cập là việc riêng (S3 nói thêm allow-list và least privilege là lớp bổ sung). Không khẳng định "an toàn tuyệt đối".
- Ai hỏi ORM, stored procedure, WAF, hay "SQL Injection còn phổ biến không": video không nói tới; trả lời "để dành cho tập sau" hoặc dẫn S5 (giảm thiểu bằng prepared statement/parameterized query/stored procedure). Không đưa thống kê, không nhắc CVE hay vụ việc cụ thể.
- Ai hỏi về lưu mật khẩu dạng thô trong demo: demo chỉ là đồ chơi, không phải cách nên làm; để dành cho tập về hash mật khẩu.
- Nếu người xem kể sự cố thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Lên lịch xoay vòng (§9 của backlog):** SEC đăng thứ 4, nên video kế tiếp sau tập này là SWE ngày thứ 5: **"Gọi API không có timeout nguy hiểm thế nào?"** (nội bộ: SWE-01).
- **Tập kế tiếp cùng series SEC:** **"XSS: vì sao một đoạn text có thể nguy hiểm?"** (nội bộ: SEC-02), dự kiến thứ 4 tuần sau.
- Có thể dẫn về sau: **"SQL Injection đã hết thời?"** (nội bộ: SEC-26) cho câu hỏi về ORM/raw query. Không hứa ngày phát hành.

## Việc con người làm trước khi đăng

1. Nghe hết checklist ở trên, ưu tiên 26,4–27 s ("Dấu nháy đóng chuỗi" có bị nghe thành "rồi nhé" không), 55–57 s ("mật khẩu" có bị nghe thành "một khẩu" không), "Bảng users giả" (8,9–9,5 s), "vế OR" (≈29–30 s), "placeholder", "it's", "escape", True/False, và khoảng lặng 42,84–44,14 s cùng chữ "Trong" ở 44,14–44,65 s. Nếu có lỗi thì tạo lại nhịp đó, render lại và QA lại.
2. Chốt hoặc cập nhật `pronunciation.tsv` (14 mục còn `ear?`).
3. Xem preview trên ba app: 24 fps sau khi nền tảng mã hoá lại; nút UI bên phải so với bảng S7 (189–890 px) và khung S9; phụ đề gõ từng từ (cụm 6, 16, 19, 23, 24 chữ đủ chỉ 0,2–0,36 s, người tắt tiếng đọc không kịp); safe zone.
4. Minor còn mở của QA Lần 2 (không chặn): S3 22,25–25,75 s khối lệch 2,5 px; true peak −1,3 dBTP so với ngưỡng −1,5 dBTP yêu cầu riêng; poster có vạch `═` dở dang; dấu ✗ hiện như `×` (đã chấp nhận); S4 27,3–29,6 s cận cảnh dấu nháy đọc như lưới chấm.
5. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S5 trên mỗi caption.
6. Mở lại S5, S4, S2, S3 trước khi dán (publisher-prep chưa kiểm link). Đối chiếu caption với mục "Bám fact-check": không có payload trong caption, không "escape là đủ", không "an toàn tuyệt đối", không "nhanh hơn", không số liệu/CVE.
7. Chọn bìa: `poster.jpg` (≈8,6 s) hoặc frame khác có nhãn "dữ liệu mô phỏng". Xem crop từng nền tảng.
8. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
9. Chọn lịch đăng (SEC vào thứ 4). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage (hiện `status.yaml` ghi `stage: production`; chỉ chuyển `publish-ready` sau khi nghe xong). Agent không publish.
- Poster đổi ngày 2026-11-30 (chọn khung từ video cuối, người dựng làm): SWE-01 = khung 1,0 s; SEC-01 = khung 20 s (không in chuỗi payload).
