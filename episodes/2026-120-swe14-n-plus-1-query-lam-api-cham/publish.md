# Publish — 2026-120-swe14-n-plus-1-query-lam-api-cham

Bản tiếng Việt · SWE-14 · Agent chỉ chuẩn bị nội dung. Người phụ trách kênh tự đăng và điền link vào `status.yaml` (`published` hiện để trống).

## Điều kiện đầu vào

- `gates.fact_check: passed` (bản gốc 0 blocker, 0 major, 5 minor đã áp dụng sau gate; kèm mục "Delta fact-check chữ trên hình" D1–D14: 0 blocker, 0 major, 0 minor mới) và `gates.qa: passed` (mục "QA delta lần 3": 0 blocker, 0 major, còn minor và mục cần người nghe; các mục lần 1 và lần 2 trong `qa.md` là lịch sử, không dùng số đo của chúng). Xem [fact-check](fact-check.md) và [QA](qa.md). Đúng theo `status.yaml` ngày 2026-12-10.
- **`stage` vẫn là `production`.** Chưa publish-ready: còn chờ người nghe VO và xem trên điện thoại (xem "Danh sách nghe" và "Danh sách xem điện thoại"). Chỉ khi người đã nghe và xem xong mới được chuyển bước. Agent này không đổi gate hay stage.
- Nếu người sửa hình thì cần **delta QA** trước khi đăng. Nếu đổi lời đọc hoặc chữ trên hình thì cần **delta fact-check**. Đổi cách viết phát âm chỉ ở TTS (không đổi chữ hiển thị) thì không cần fact-check lại, nhưng phải nghe lại.
- Giọng Hải Đăng (VieNeu TTS). Hình ghi tiếng Anh cho thuật ngữ (query, JOIN, IN, profile, API, tên hàm của Django và SQLAlchemy). Lời giải thích bằng tiếng Việt.
- Chưa kiểm link nguồn bằng công cụ web (không có công cụ web ở bước này). Các URL chép nguyên từ `research/sources.md`, truy cập ghi 2026-12-10 theo file đó.
- Không có shell ở bước này, nên không chạy được `ls` hay `ffprobe`. Đã xác nhận bằng cách mở từng file: `exports/swe14-n-plus-1-query-lam-api-cham.vi.mp4` có mặt (công cụ đọc báo "binary mp4", không phải "không tìm thấy"; chưa phát được nên chưa xem lại nội dung), `exports/poster.jpg` đã xem, `exports/subtitles_vi.srt` và `captions/subtitles_vi.srt` đã đọc (đọc được; so khớp byte giữa hai file dựa vào qa.md). Danh sách đầy đủ thư mục `exports/` chưa liệt kê được. Số đo kỹ thuật lấy từ qa.md (QA delta lần 3), không tự đo.

## Danh sách nghe (QA chưa ai nghe bằng tai)

Nghe MP4 hiện hành trên loa điện thoại. Mốc nhịp lấy từ `assets/audio/vo.vi/vo.json` của bản hiện hành (VO nhịp 1–7 kết thúc ở 72,20 s, outro 72,80–75,60 s; MP4 dài 76,8 s theo qa.md). Mốc từng cụm trong nhịp lấy từ cue của `subtitles_vi.srt` (SRT khớp lời theo qa.md), gọi là "cue" để phân biệt với mốc nhịp. Toàn bộ thuật ngữ Anh trong `pronunciation.tsv` ở trạng thái `ear?`, chỉ số là `-`.

**Vì sao phải nghe lại cả tập:** bản dựng này dùng cờ `--local-wins` (mặc định tắt) của `scripts/tts/render.py`, cho từ điển của tập thắng từ điển chung. Cờ này làm "API" đọc nguyên chữ thay vì "ây-pi-ai". Chưa ai xác nhận bằng tai là không từ nào khác đổi cách đọc ngoài ý muốn, nên cần nghe hết một lượt, không chỉ các điểm dưới đây.

| Mốc | Cần nghe | Ghi chú từ `pronunciation.tsv`, vo.json và QA |
|---|---|---|
| **Cue 21, 53,20–55,64 s** (nhịp 6, 47,82–62,78) | **"joined load"** (cho `joinedload`). **Đầu danh sách** | en_check lần 2: mọi biến thể FAIL (joinedload, join load, joined load, join ed load, joined-load đều nghe ra "JoinLoad" hoặc "Joint Load"). Giữ "joined load" vì gần nhất. ASR ở vo.json nghe "join". Nghe xem có ra "joind load" đủ hiểu không |
| 0,00 (nhịp 1) | **"API"** đọc nguyên chữ (không phải "ây-pi-ai") | Đã sửa khỏi "ây-pi-ai" bằng `--local-wins`. en_check lần 2: "API" thô PASS. **Cần người xác nhận** |
| Cue 2, 3,28–5,30 s; cue 5, 10,74–14,14 s | **"code"** | en_check PASS. ASR (Whisper tiếng Việt) từng nghe nhịp 1 thành "Cốt Ngây Thơ" (qa.md) và "cốt nghề" (vo.json hiện tại); không render lại, người nghe quyết. Ghi chú: hai ghi chép ASR khác nhau, do lần chạy khác nhau |
| Cue 9, 23,20–25,80 s (nhịp 3, 16,68–25,80) | **"SQLAlchemy"** | en_check lần 2: "SQLAlchemy" PASS. ASR nghe "sqlacme" (qa.md) và "sql acme" (vo.json) |
| Cue 21, 53,20–55,64 s | **"selectinload"** | en_check lần 2: "selectinload" PASS. ASR nghe "selecting load" |
| Cue 17, 43,06–45,42 s (nhịp 5); cue 20, 50,60–53,16 s; cue 23–24, 58,26–62,78 s | **"IN"** phải ra "in" tiếng Anh, không phải từ tiếng Việt "in" | Giữ chữ hoa vì "in" bị nghe lẫn với "silence in". en_check PASS "IN". Nghe cả ba chỗ |
| Cue 7–8, 16,68–23,16 s (nhịp 3); cue 6, 14,18–16,38 s ("1 cộng 5") | **"N cộng 1"** (trộn Việt–Anh có chủ ý, đứng trước "query") | en_check: "N+1" và "N cộng 1" đều nghe ra "N1"; "N plus one" FAIL. Cue 7: "Đây là N cộng 1 query" |
| Cue 27, 67,84–70,58 s (nhịp 7, 63,08–72,20) | **"S Q Lite three"** (cho `sqlite3`) | en_check: "sqlite3" FAIL (Excalibur); "S Q Lite three" PASS |
| Cue 11, 28,64–31,82 s; cue 19, 47,82–50,56 s | **"Django"** | en_check PASS |
| Cue 19–20, 47,82–53,16 s | **"select related"**, **"prefetch related"** (đọc tách từ, bỏ gạch dưới) | en_check PASS |
| Cue 27–28, 67,84–72,20 s | **"set trace callback"** | en_check PASS; dạng gạch dưới FAIL |
| Cue 4–5 và cue 22–24 | "database", "query", "JOIN", "profile" | en_check PASS cả bốn |
| Beat 1, 3 (vo.json) | "năm", "sáu", "một", "hai" đọc chữ cho 5, 6, 1, 2 | Số, trạng thái `-`. Nghe xem tự nhiên, nhất là "Câu trả lời là sáu" |

Khoảng lặng, nhạc, nhịp:

- **Khoảng lặng số 0 tại 62,80–63,08 s** (silencedetect 62,800–63,082 s, 0,28 s; có đoạn số 0 tuyệt đối ≈ 62,9 s theo qa.md). Ngay sau là "Làm sao phát hiện?" bắt đầu 63,08 s. Đúng ý đồ (lặng thật trước nhịp 7), nhưng **nghe xem có tự nhiên không hay như rớt tín hiệu**.
- **Nhạc thưa 22–24 s**: quanh khoảng bút đỏ khoanh N+1 (22,8–23,6 s), nhạc chỉ còn đuôi nốt rồi trở lại 24,0 s (qa.md); đây là ý đồ bước ngoặt. Nghe xem có "hụt" không. Chuông glockenspiel đúng lúc bút đỏ chạm.
- **Nhạc và tiếng máy vẽ không lấn lời**: stem theo qa.md (lần 1): giọng −16,0, nhạc −29,7, máy −37,5 LUFS (nhạc dưới giọng khoảng 13,7 dB). Nghe lại trên loa điện thoại.
- Ngắt câu tự nhiên ở các nhịp đổi (nhịp 3→4 "Vì sao đáng ngại?", nhịp 5→6 "Cách thứ hai là truy vấn theo lô:", nhịp 7 "Theo mình, nên đếm…").
- Khớp hình–lời đã được QA đo: "Theo mình" viết 64,0–65,9 s khi VO nói; "N+1" khoanh 22,8–23,6 s (trễ đầu khoảng 0,4 s so với lời "N cộng 1" 22,4–23,2 s, chấp nhận).

## Danh sách xem điện thoại

Xem trên điện thoại thật và xem trước khung dọc trong từng ứng dụng:

- **Chữ 30 px**: "cùng kết quả (assert trong demo)" (nhịp 5, khoảng 36,5–47,5 s) và nhãn "Giọng đọc tạo bằng TTS (AI)" (outro): có đọc được không. Code SQL cũng cỡ khoảng 30 px (qa.md).
- **Dầm, bút và xe chạy**: ở 9–14 s và 26–72 s có gây mỏi mắt không. QA đo: luôn có ≥ 1 s đọc trọn mỗi dòng trong lúc VO nói, không chớp mạnh (scene > 0,25 = 0).
- **Số "21" của cột 20 bài** (35,0–36,2 s): chỉ cách thẻ phụ đề 23 px (mục tiêu 30), không chạm, không chồng. Xem có bị chật không.
- **Nhãn "Ví dụ giả định"** (cố định ở đầu tờ 1–5, 0–47,5 s): có đọc được không, và các lúc dầm lướt qua nhãn khi cấp giấy (m-E).
- **Hook khung 0**: nửa dưới tờ khá trống (y 1450–1920 là vùng UI, bố cục dồn lên trên); xem có thấy trống bất thường trong từng ứng dụng không.
- **30 fps**: ngoại lệ so với mốc 24 fps của chuỗi (theo STYLE của style Pen Plotter, storyboard ghi rõ). Xác nhận video phát đúng và không bị nền tảng tái mã hoá xấu (xem mục "Việc con người làm").

## Minor còn mở của QA (chưa sửa)

| # | Mốc | Nội dung | Ảnh hưởng khi đăng |
|---|---|---|---|
| m-A | cue 12–13, 31,86–36,18 s | Phụ đề ngắt giữa cụm: "…cùng một tập dữ / liệu thường kém hiệu quả…" (cắt "dữ liệu"; giới hạn 30 ký tự/dòng) | Không vi phạm quy tắc cứng. Chấp nhận |
| m-B | 21,0 / 22,1 / 23,1–23,2 / 59,0 s và các lúc bút gạch hoặc viết | Dầm lướt qua chữ đã viết ≤ 0,5 s mỗi lần; luôn có ≥ 1 s đọc trọn trong lúc VO nói | Xem điện thoại. Ghi nhận |
| m-E | 7,6; 8,2–8,3; 16,6; 26,1; 35,7; 36,6–36,7; 48,1 s | Dầm hoặc xe lướt qua nhãn "Ví dụ giả định" lúc cấp giấy, ≤ 0,13 s mỗi lần | Chuyển cảnh thoáng qua. Chấp nhận |
| m-F | 35,0–36,2 s | Số "21" cột 20 bài cách thẻ phụ đề 23 px (< 30 mục tiêu), không chạm | Xem điện thoại. Chấp nhận |
| m-G | 75,5–76,3 s (outro) | Dòng 2 "để không bỏ lỡ video mới!" trọn chỉ ≈ 0,8 s trước khi mờ dần (dòng 1 trọn từ 74,5 s) | Hơi dưới 1 s, chữ viết cùng lời đọc. Chấp nhận |
| #8 (lần 1) | 47,5–48,1 s | Dầm chạm mép trên khung nhãn "Ví dụ giả định" lúc cấp giấy (gộp với m-E) | Thoáng qua. Chấp nhận |
| Hộp mực hai cột nét | 26–36 s | Hộp mực chung 545 so với trục 540 vì nhãn "20 bài" rộng hơn "5 bài"; trục giữa hai cột 540,25 | Chấp nhận (đối xứng theo cột), không cần ghi thêm ngoài mục này |
| #10 (lần 1) | cả phim | Chữ Inter và IBM Plex Mono quét lộ, không phải nét đơn như STYLE §4; bàn thợ, dầm, xe vẽ bằng code, không dùng biểu tượng thật | Đã khai trong `video/TREATMENT.md` §4. Chủ kênh quyết, không ảnh hưởng độ chính xác |
| Tờ hook | 0–7,68 s | Nửa dưới tờ hook khá trống (xem mục điện thoại) | QA chấp nhận |
| Header script | `script.vi.md` | Header còn ghi "Ước lượng ~80s", "Số từ (VO): 252" (QA đếm 265 từ so khớp cả outro; VO thực 72,2 s + outro) | Chỉ là dọn tài liệu, không ảnh hưởng video |

Không có minor nào chặn đăng theo QA lần 3. Không lấy mốc thời gian hay số đo của QA lần 1 và lần 2 cho bản này, ngoại trừ stem âm thanh (chỉ đo ở lần 1, ghi rõ ở trên).

## Thông tin chung

- 76,8 s (video, theo qa.md) · 1080×1920 · **30 fps** (ngoại lệ so với 24 fps; xác nhận trên nền tảng chưa làm) · H.264 High yuv420p / AAC LC 48 kHz stereo · −14,0 LUFS · LRA 2,0 LU · true peak −2,3 dBFS, không clip (theo qa.md, QA delta lần 3). Dung lượng MP4: chưa đo, xem "Việc con người làm".
- File: [Video MP4](exports/swe14-n-plus-1-query-lam-api-cham.vi.mp4) · [Ảnh bìa](exports/poster.jpg) (đã xem: nhãn "Ví dụ giả định", tiêu đề "N+1 query âm thầm / làm API chậm", "5 bài viết + tác giả", sáu nét cùng dài, "1 + 5 = 6 truy vấn" với số **6 xanh chàm** rõ, không có bút/dầm/xe, chỉ còn giá bút 4 ô ở mép trên) · [Phụ đề SRT](exports/subtitles_vi.srt) (29 cue = 28 cụm + outro, ≤ 2 dòng × ≤ 30 ký tự; `captions/` và `exports/` giống hệt nhau theo qa.md). MP4 có sẵn phụ đề.
- **Ảnh bìa**: điều phối ghi poster tại **t = 7,55 s** (số 6 xanh vừa viết xong). Theo qa.md, `poster.jpg` là ảnh riêng, sạch; **khung MP4 thật ở 7,55 s còn dầm đang chạy giữa nét 1–2 và xe trên nét 2** (đang cấp giấy), dù số 6 xanh rõ. Nếu người chọn ảnh bìa trực tiếp từ video trên nền tảng thì đừng chọn đúng 7,55 s; dùng `poster.jpg` tải lên. (QA lần 1 từng báo poster cũ ở 7,6 s bị bút đè số 6; bản hiện hành đã sửa, QA lần 2 và 3 xác nhận đạt.)
- Phong cách hình: Lemo-Opuscar **Pen Plotter** (tờ giấy cuộn dưới dầm máy vẽ, bút chàm và bút đỏ). Font Inter, IBM Plex Mono (OFL); Noto Sans Math ghi "dự phòng"; mẫu nhạc CC0 (VCSL, VSCO), sfx tự tạo, giọng Hải Đăng; theo `assets/LICENSES.md` (QA xác nhận đủ), không cần dòng ghi công bổ sung trong caption.
- Khái niệm: **N+1 query**. Lấy N bản ghi bằng 1 truy vấn rồi thêm 1 truy vấn cho mỗi bản ghi thì tổng N+1 (S1). Ví dụ **giả định** bằng Python và `sqlite3` trong bộ nhớ: API trả về 5 bài viết kèm tên tác giả thì chạy 1 + 5 = **6** truy vấn; 20 bài thì **21**. Giảm bằng JOIN (**1** truy vấn) hoặc truy vấn theo lô dùng IN (**2** truy vấn); ba cách cho cùng kết quả (assert trong demo). Số 5, 20, 6, 21, 1, 2 là của demo (D1: `research/code/demo.py`, `output.txt`, `onscreen_pen.py`; chạy trên Python 3.9.6).
- Mốc trong video (theo vo.json): 00:00 hook (5 bài → 6 truy vấn) · 00:08 6 câu SQL · 00:17 định nghĩa N+1, khoanh đỏ · 00:26 vì sao đáng ngại, không đo thời gian · 00:36 JOIN và IN · 00:48 tên hàm Django và SQLAlchemy, đánh đổi, profile · 01:03 ý kiến "Theo mình" và `set_trace_callback` · 01:13 outro.
- Chuỗi: chuỗi 210 tập công nghệ, series SWE. Mã tập chỉ để trong phần nội bộ này, **không** đưa vào tiêu đề hay caption.
- **Nhãn AI theo nền tảng** (theo `series/tech-shorts/publish-notes.md`): TikTok **bật** nhãn AI-generated; Facebook Reels **bật** khai báo AI; YouTube Shorts không bắt buộc (hoạt hình đồ hoạ), vẫn giữ dòng TTS và trả lời trung thực nếu mục khai báo hỏi về giọng tổng hợp.
- **Chân mô tả bắt buộc** (nguyên văn, cả ba nền tảng, không biến thể):
  ```
  Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
  ```
  Đây là tập SWE nên **không** dùng dòng "giả định" của tập EXP. Việc giả định của ví dụ được nói riêng trong caption ("Ví dụ giả định").
- **Quy tắc cắt ký tự**: nếu nền tảng cắt caption, cắt đoạn diễn giải và bớt nguồn phụ (S4, S2) trước. Luôn giữ ít nhất một link hạng A (S1 hoặc S3) và dòng TTS.
- **Hashtag**: không dấu, chữ thường, 5–7 thẻ, `#Shorts` viết hoa. Chưa có hashtag kênh, không tự đặt. Dùng: `#nplus1 #sql #database #laptrinh #python` (YouTube thay thẻ cuối bằng `#Shorts`). Không thẻ nào có số liệu hay chữ "nhanh/chậm".
- **Quy tắc nội dung**: số bằng chữ số, khớp phụ đề. Caption, tiêu đề, hashtag **không** có mili giây, độ trễ, "chậm gấp X lần", "nhanh hơn N lần". Chữ "chậm" trong tiêu đề video chỉ ở mức **định tính** theo S3 ("kém hiệu quả hơn lấy một lần"); video tự nói "Không đo thời gian ở video này" nên caption không được hứa quá. Không nói "round trip mạng" (không có nguồn, ví dụ `sqlite3` trong bộ nhớ cũng không có mạng). Không so sánh sản phẩm ORM hay cơ sở dữ liệu. Django và SQLAlchemy chỉ nêu tên hàm đúng nguồn (`select_related`, `prefetch_related`, `joinedload`, `selectinload`). Ví dụ 5 bài và 20 bài luôn kèm chữ "giả định". Câu "nên đếm số truy vấn thật mỗi lần xử lý một yêu cầu" là ý kiến, mở bằng "Theo mình".
- **Bảng nguồn** (từ `research/sources.md` của tập này):

| ID | Hạng | Nguồn | URL |
|---|---|---|---|
| S1 | A | SQLAlchemy 2.0 · Relationship Loading Techniques (ORM Querying Guide) | https://docs.sqlalchemy.org/en/20/orm/queryguide/relationships.html |
| S2 | A | Django · QuerySet API reference · `select_related` / `prefetch_related` | https://docs.djangoproject.com/en/stable/ref/models/querysets/#select-related |
| S3 | A | Django · Database access optimization | https://docs.djangoproject.com/en/stable/topics/db/optimization/ |
| S4 | A | Python docs · sqlite3 · `Connection.set_trace_callback` | https://docs.python.org/3/library/sqlite3.html#sqlite3.Connection.set_trace_callback |
| D1 | A (tự chạy) | Demo đếm truy vấn (Python 3.9.6, `sqlite3` trong bộ nhớ) | `research/code/demo.py`, `output.txt`, `onscreen_pen.py` (không phải URL, không đưa vào caption) |

- **Bám fact-check.** Được nói:
  - Lấy N bản ghi bằng 1 truy vấn rồi thêm 1 truy vấn cho mỗi bản ghi thì tổng là N+1; SQLAlchemy gọi đây là "N plus one problem" khi truy cập thuộc tính lazy-load (S1).
  - Trong ví dụ giả định: 5 bài thì 6 truy vấn, 20 bài thì 21; số truy vấn tăng theo N (D1).
  - Tài liệu Django nói truy cập database nhiều lần cho cùng một tập dữ liệu thường kém hiệu quả hơn lấy một lần, nhất là trong vòng lặp (S3). Chỉ nói định tính.
  - JOIN: 1 truy vấn; truy vấn theo lô bằng IN: 2 truy vấn; ba cách cho cùng kết quả trong demo (D1, S1, S2).
  - Django có `select_related` (JOIN) và `prefetch_related` (thường dùng IN); SQLAlchemy có `joinedload` (JOIN) và `selectinload` (SELECT … IN) (S1, S2).
  - Có đánh đổi: JOIN qua quan hệ một-nhiều có thể làm kết quả phình ra; IN quá dài cũng có thể gây vấn đề riêng; hãy profile trước khi chọn (S2, S3).
  - `sqlite3` có `set_trace_callback`, được gọi cho mỗi câu SQL mà SQLite thực thi (S4).
  - **KHÔNG được viết**: số ms, độ trễ, "chậm gấp X lần", "tiết kiệm bao nhiêu %", "round trip"; "JOIN luôn nhanh hơn" hoặc "IN luôn tốt hơn" (S2 nêu đánh đổi; phải profile); "`select_related` làm kết quả phình ra" (Django giới hạn `select_related` ở quan hệ đơn trị vì lý do này; chỉ JOIN qua quan hệ một-nhiều mới phình); "`prefetch_related` luôn dùng IN" (S2 nói "thường"); "ORM nào tốt hơn" hoặc so sánh Django với SQLAlchemy; "đếm từng truy vấn SELECT" (callback còn bắt câu quản lý transaction và trigger, nên chỉ nói "từng câu SQL"); `assertNumQueries` (S3 không nhắc); "N+1 luôn gây chậm" hoặc "mọi API dùng ORM đều bị N+1"; 5/6 và 20/21 như số liệu thực hay "chuẩn".
- **Hư cấu / OPINION**: ví dụ API bài viết kèm tác giả (5 bài, 20 bài, 3 tác giả) là **giả định**, nhãn "Ví dụ giả định" trên hình ở 0–47,5 s và trong lời nói ở nhịp 1. Nhịp 7 có OPINION: "Theo mình, nên đếm số truy vấn thật mỗi lần xử lý một yêu cầu" (S3 chỉ nói "profile first", không nói "mỗi lần xử lý một yêu cầu"); phần FACT `set_trace_callback` (S4) ở dòng riêng. Trong caption, câu ý kiến phải giữ "Theo mình". Không có EXPERIENCE, không PII (dữ liệu giả `author1…`, `post1…`).
- **Ghi chú nội bộ (không đăng)**: bản dựng này dùng chỉnh sửa dùng chung ở `scripts/tts/lib.py` và `scripts/tts/render.py` (cờ `--local-wins`, mặc định tắt) được làm riêng cho tập này, để dòng "API" trong `pronunciation.tsv` của tập thắng từ điển chung. Tập khác không bật cờ nên không đổi; nhưng vì chạm file dùng chung nên người phụ trách nên nghe lại tập này trọn vẹn (đã nêu ở "Danh sách nghe").

## TikTok

**Tiêu đề**  
N+1 query là gì mà làm API chậm?

**Caption**  
Ví dụ giả định: API trả về 5 bài viết kèm tên tác giả. Lấy danh sách bằng 1 truy vấn rồi hỏi tên tác giả cho từng bài thì ra 1 + 5 = 6 truy vấn. Với 20 bài là 21. Đây là N+1 query. Có thể giảm bằng JOIN (1 truy vấn) hoặc truy vấn theo lô bằng IN (2 truy vấn), nhưng mỗi cách có đánh đổi nên hãy profile trước. Video không đo thời gian chạy.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://docs.djangoproject.com/en/stable/topics/db/optimization/

#nplus1 #sql #database #laptrinh #python

Nhãn AI: bật AI-generated.

## YouTube Shorts

**Tiêu đề** (dưới 100 ký tự)  
N+1 query là gì mà làm API chậm?

Biến thể: `N+1 query là gì mà làm API chậm? (ví dụ giả định)`

**Mô tả**  
Ví dụ giả định: một API trả về 5 bài viết kèm tên tác giả. Lấy danh sách bằng 1 truy vấn, rồi với mỗi bài lại truy vấn tên tác giả, tổng cộng 1 + 5 = 6 truy vấn. Với 20 bài là 21 truy vấn. Lấy N bản ghi bằng 1 truy vấn rồi thêm 1 truy vấn cho mỗi bản ghi, tổng là N+1; tài liệu SQLAlchemy gọi đây là N plus one problem. Theo tài liệu Django, truy cập database nhiều lần cho cùng một tập dữ liệu thường kém hiệu quả hơn lấy một lần, nhất là trong vòng lặp. Video không đo thời gian chạy. Hai cách giảm số truy vấn trong demo: JOIN còn 1 truy vấn, truy vấn theo lô bằng IN còn 2 truy vấn, cùng kết quả. Django có select_related và prefetch_related, SQLAlchemy có joinedload và selectinload. Đổi lại, JOIN qua quan hệ một-nhiều có thể làm kết quả phình ra, và IN quá dài cũng có thể gây vấn đề riêng, nên hãy profile trước khi chọn. Theo mình, nên đếm số truy vấn thật mỗi lần xử lý một yêu cầu; trong Python, sqlite3 có set_trace_callback để đếm từng câu SQL.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://docs.sqlalchemy.org/en/20/orm/queryguide/relationships.html  
https://docs.djangoproject.com/en/stable/topics/db/optimization/  
https://docs.djangoproject.com/en/stable/ref/models/querysets/#select-related

#nplus1 #sql #database #laptrinh #Shorts

Khai báo AI: không bắt buộc, giữ dòng TTS, trả lời trung thực nếu được hỏi.

## Facebook Reels

**Tiêu đề**  
N+1 query: 5 bài viết mà phải chạy 6 truy vấn?

**Caption**  
Một ví dụ giả định: API lấy 5 bài viết kèm tên tác giả, chạy 1 truy vấn lấy danh sách rồi 5 truy vấn lấy tác giả, tổng 6. Với 20 bài là 21. Đó là N+1 query. Có thể giảm bằng JOIN (1 truy vấn) hoặc truy vấn theo lô bằng IN (2 truy vấn), nhưng JOIN qua quan hệ một-nhiều có thể làm kết quả phình ra và IN quá dài cũng có thể gây vấn đề riêng, nên hãy profile trước. Video không đo thời gian chạy. Theo mình, nên đếm số truy vấn thật mỗi lần xử lý một yêu cầu.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

https://docs.sqlalchemy.org/en/20/orm/queryguide/relationships.html  
https://docs.djangoproject.com/en/stable/topics/db/optimization/

#nplus1 #sql #database #laptrinh #python

Nhãn AI: bật khai báo AI.

## Câu hỏi ghim

**Câu hỏi**: Trong dự án của bạn, bạn phát hiện N+1 query bằng cách nào (đếm truy vấn, công cụ giám sát hay đọc log), và bạn chọn JOIN hay truy vấn theo lô bằng IN?

**Nội dung ghim**: Đây là ví dụ giả định bằng Python và `sqlite3` trong bộ nhớ (chạy thử trên Python 3.9.6): 5 bài thì 6 truy vấn, 20 bài thì 21; JOIN còn 1, IN còn 2, cùng kết quả. Video không đo thời gian chạy. Câu "nên đếm số truy vấn thật mỗi lần xử lý một yêu cầu" là ý kiến của mình. Nguồn: tài liệu SQLAlchemy (Relationship Loading Techniques), Django (QuerySet reference và Database access optimization), Python `sqlite3` (`set_trace_callback`).

**Lưu ý trả lời comment**:
- Hỏi "chậm hơn bao nhiêu lần/bao nhiêu ms": không có số liệu, video không đo thời gian; S3 chỉ nói định tính "kém hiệu quả hơn lấy một lần". Không bịa số.
- Hỏi "JOIN hay IN nhanh hơn": không xếp hạng. Nhắc S2: JOIN qua quan hệ một-nhiều có thể làm kết quả phình ra, IN lớn có thể có vấn đề hiệu năng riêng; "Always profile" (S2), "Profile first" (S3).
- Hỏi "ORM nào dễ bị N+1 hơn", "Django hay SQLAlchemy tốt hơn", hoặc về database cụ thể: video không so sánh; chỉ dẫn tới tên hàm có trong S1 và S2.
- Hỏi về `assertNumQueries`, đếm truy vấn trong Django, hoặc công cụ khác: S3 chỉ nhắc `django.db.connection.queries`, django-debug-toolbar và công cụ giám sát DB; không khẳng định thêm ngoài đó.
- Hỏi "có phải mọi API đều bị N+1": không. Video chỉ minh hoạ một dạng; N+1 liên quan đến thuộc tính lazy-load (S1) và truy vấn trong vòng lặp (S3).
- Hỏi về `set_trace_callback`: S4 nói callback được gọi cho mỗi câu SQL SQLite thực thi (kể cả câu quản lý transaction), nên đếm "từng câu SQL", không phải riêng SELECT.
- Không dẫn comment sang nội dung ngoài nguồn S1–S4.

## Tập tiếp theo

Theo lịch luân phiên (SWE vào thứ Năm, sau đó IT vào thứ Sáu; §9, và theo cách mẫu SWE-12 → IT-12), sau SWE-14 là IT-14, "Context Switching có tốn chi phí?" (backlog, chặng 2 của IT; ý chính: chuyển ngữ cảnh làm phát sinh overhead). [Backlog, §9](../../backlog/ke_hoach_210_video_cong_nghe.md#9-lịch-đăng-đề-xuất) Đối chiếu với `status` các tập IT trước khi chốt, vì thứ tự sản xuất thực tế có thể khác. Ghi chú lệch: SWE-15 ("Memory Leak trong ứng dụng", `2026-121-swe15-memory-leak-trong-ung-dung`) đã được sản xuất; tập SWE kế tiếp theo backlog là SWE-15, rồi SWE-16 "Unit Test và Integration Test". Không hứa tập nào trong caption.

## Việc con người làm trước khi đăng

1. Nghe lại bản MP4 theo "Danh sách nghe", theo thứ tự: **"joined load"** (cue 21, khoảng 53,2–55,6 s; mọi biến thể FAIL ASR), **"API"** (0,00 s; đã đổi sang nguyên chữ, cần xác nhận), **"code"**, **"SQLAlchemy"**, **"selectinload"**, **"IN"** (phải ra "in" tiếng Anh, không phải từ tiếng Việt "in"), "N cộng 1", "S Q Lite three", Django, "select related", "prefetch related", "set trace callback". Vì dùng `--local-wins`, nghe cả tập một lượt để chắc không từ nào đổi cách đọc ngoài ý muốn. Nếu cần đổi cách đọc thì render lại và làm delta QA.
2. Nghe khoảng lặng số 0 ở **62,8–63,1 s** (tự nhiên hay như rớt tín hiệu), nhạc thưa **22–24 s** (có hụt không), tiếng máy vẽ và nhạc không lấn lời, ngắt câu.
3. Xem trên điện thoại theo "Danh sách xem điện thoại": chữ 30 px ("cùng kết quả (assert trong demo)", nhãn TTS), dầm/bút/xe chạy 9–14 s và 26–72 s có mỏi mắt không, số "21" cách thẻ phụ đề 23 px (35,0–36,2 s), nhãn "Ví dụ giả định".
4. Quyết định về minor: m-A (phụ đề ngắt "dữ / liệu", 31,86–36,18 s), m-E (dầm lướt qua nhãn "Ví dụ giả định" ≤ 0,13 s lúc cấp giấy: 7,6; 8,2–8,3; 16,6; 26,1; 35,7; 36,6–36,7; 48,1 s), m-F ("21" cách phụ đề 23 px), m-G (outro dòng 2 chỉ ≈ 0,8 s trước khi mờ dần, 75,5–76,3 s), hộp mực hai cột 545 so với trục 540 (chấp nhận), chữ Inter/IBM Plex Mono quét lộ thay vì nét đơn của STYLE §4 (đã khai trong TREATMENT), tờ hook hơi trống nửa dưới. Không minor nào chặn đăng theo QA. Nếu sửa hình thì chạy **delta QA**; nếu đổi lời đọc hoặc chữ trên hình thì chạy thêm **delta fact-check**.
5. Xác nhận **30 fps** chạy đúng trên từng nền tảng (ngoại lệ so với 24 fps; đăng nháp/riêng tư để thử trước nếu có thể).
6. Đo dung lượng MP4 và so với giới hạn tải của từng nền tảng; liệt kê `exports/` để xác nhận tên file `swe14-n-plus-1-query-lam-api-cham.vi.mp4`, `poster.jpg`, `subtitles_vi.srt` (chưa đo, chưa kiểm bằng `ls`/`ffprobe`). Đối chiếu số đo (76,8 s, 30 fps, −14,0 LUFS, true peak −2,3 dBFS) với `ffprobe` nếu muốn chắc.
7. Kiểm các link S1, S2, S3, S4 còn mở được (chưa kiểm bằng công cụ web). Nếu bỏ link thì bỏ S4, S2 trước; luôn giữ S1 hoặc S3.
8. Chỉ sau khi 1–7 xong, người cập nhật `stage` sang publish-ready (agent này không đổi stage/gate).
9. Bật nhãn AI trên TikTok và Facebook Reels, giữ dòng TTS ở cả ba nền tảng, đăng thủ công, rồi điền link vào `status.yaml`.
