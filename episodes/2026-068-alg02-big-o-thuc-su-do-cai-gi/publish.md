# Publish — 2026-068-alg02-big-o-thuc-su-do-cai-gi

> Agent chỉ chuẩn bị. Con người kiểm tra và tự đăng; `published` trong `status.yaml` để trống. Chỉ có bản vi, bản en đang tạm dừng.

## Điều kiện đầu vào

- Fact-check: **passed** theo `status.yaml`. Vòng 1 (script v1) failed vì 1 major (M1, nhãn "số bước" ở bảng nhịp 7); Delta v1.1 (M1, m1–m5) passed; Delta bản Lemo (storyboard N1–N11) passed kèm 2 minor (m6, m7) và 1 nit. Hai nit của Delta v1.1 áp vào caption: dùng "mô tả / không cho biết bao nhiêu giây" thay cho "đo giây", và dùng "ít bước hơn" thay cho "nhanh hơn / thắng".
- QA: `status.yaml` ghi **passed**, dựa trên **Lần 1** (bản Lemo `dataviz`, `qa.md`, 2026-12-06): passed kèm ghi chú, 0 blocker, 0 major, 11 minor. Chưa có QA lần 2. Không có minor nào đã được sửa sau QA. Trong `qa.md` còn một ô chưa tick: "mô tả đăng bài có dòng TTS" (đã đáp ứng ở file này) và cần delta fact-check cho văn bản đăng bài (xem mục "Bám fact-check").
- `stage` vẫn là `qa`, **không chuyển `publish-ready`**. Chỉ chuyển khi con người đã nghe hết danh sách dưới đây và xem các minor còn mở. Tài liệu này chỉ chuẩn bị nội dung, không phải xác nhận được phép đăng.
- Mốc thời gian lấy theo `assets/audio/vo.vi/vo.json` (9 nhịp + outro; `gap` giữa nhịp theo vo.json) và `qa.md` Lần 1. Mốc `.srt` trùng `video/timeline.json` theo qa.md. Cột thời gian "planned" trong script là ước lượng, không dùng.
- Caption/mô tả dưới đây chỉ dùng lại câu chữ và số của script v1.1 đã qua fact-check, không thêm khẳng định mới. Dù vậy chúng chưa được fact-checker đọc lại **với tư cách văn bản đăng bài** (storyboard ghi "cần delta khi publisher-prep chốt"). Nên cho fact-checker đọc nhanh mục TikTok/YouTube/Facebook trước khi đăng.

## Điều kiện còn mở và checklist nghe tai

QA không nghe được. Các điểm dưới đây lấy từ ASR (Whisper medium) trên audio của mp4 export (qa.md Lần 1) và `vo.json`. `pronunciation.tsv` của tập có 15 mục đọc đặc biệt, đều ghi `ear?` (chưa ai nghe); các số 10…1000000 ghi `ok`. Nghe liền toàn bộ 0,00–74,36 s lời đọc (đuôi hình tới 75,50 s), rồi xem lại một lượt tắt tiếng.

- [ ] **Nhịp 1, 0,00–8,24 s — ưu tiên.** "Hàm B làm **n nhân n bước**, tức O(n²)": ASR nghe "manh nhân em đước". Nghe ra "en nhân en bước", không bị ngắt hay dính. "Hàm A làm 100 nhân n bước" (ASR chỉ nghe "A"). "hàm bê" (chữ B đọc "bê") có rõ, không nghe thành "hàm bể/bế".
- [ ] **Nhịp 7, 46,92–53,48 s — ưu tiên.** Phải nghe **đủ 5 mục O(...)**: ô của một · ô của lốc en · ô của en · ô của en lốc en · ô của en bình phương. ASR trên mix (và cả `words.json`) **thiếu `O(n)`** (mục thứ 3); chưa biết là lỗi giọng hay lỗi ASR. Nếu giọng thật sự thiếu thì tạo lại nhịp 7. Đối chiếu với thanh trên hình: 49,33 (O(1)) · 49,96 (log n) · 50,42 (n) · 51,22 (n log n) · 52,35 (n²).
- [ ] **Nhịp 8, 53,78–59,70 s — ưu tiên.** "đo bằng **tai-mít** hoặc **prô-phai-lơ**": ASR nghe "tay Myth / tay M.I.T" và "Pyro Filer / P.R.O. Filer". Nghe có ra được hai tên `timeit` và `profiler` không. Không ra thì tạo lại nhịp 8, không sửa phụ đề cho khớp lời sai.
- [ ] **Cách đọc "Big O" = "bích ô"** ở 20,02 · 29,52 · 56–58 (nhịp 8) · 60,0 s. Chốt giữ "bích ô" hay đổi "biếc ô" (ghi chú trong `pronunciation.tsv`).
- [ ] **"ô của en"** ở nhịp 1 (≈ 5 s), nhịp 2 (8,54–14,22 s, "Hàm ô của en bình phương lại ít bước hơn"), nhịp 5 (≈ 34,7 s), nhịp 6 (≈ 40,3 s), nhịp 9 (60,0–70,96 s). Nghe đều và rõ, không thành "ô của N" hay "ô cửa en".
- [ ] **Chữ "n" đọc "en"** ở nhịp 3 (14,6 · 20,3 s: "Tăng en lên một trăm… Đến en bằng một nghìn"): ASR nghe "em lên", "để nên".
- [ ] **"lốc en"** (log n, n log n) ở nhịp 7, và tai-mít/prô-phai-lơ ở trên: các cách đọc chưa nghe lần nào.
- [ ] **Nhịp 4, 20,02–29,22 s.** "cái gì?" (ASR "thế gì?" ở 21,0), "Nói gọn" (ASR "Nó gọi" ở 26,3), "giây" (ASR "dây" ở 22,8). Cần nghe thanh điệu và phụ âm đầu.
- [ ] **Nhịp 5, 29,52–38,72 s.** "en bình phương lấn át" (ASR "lớn át" ở 36,5). Đọc đúng "ba en bình phương cộng năm en cộng bảy".
- [ ] **Nhịp 6, 39,02–46,62 s.** "ảnh hưởng" (ASR nghe đúng ở 43,4).
- [ ] **Nhịp 9, 60,00–70,96 s.** Đủ câu "Với n nhỏ, hàm O(n) chưa chắc ít bước hơn hàm O(n²). Nhưng khi n đủ lớn, hàm có số bước tăng chậm hơn sẽ ít bước hơn." (ASR nghe đúng toàn bộ trừ thanh điệu).
- [ ] **Outro, 71,56–74,36 s.** Đúng "Follow kênh và ấn thích để không bỏ lỡ video mới!", không có tiếng thừa. Từ 74,4 s tới 75,50 s là đuôi hình có nhãn "Giọng đọc tạo bằng TTS (AI)".
- [ ] **Đoạn gần trống có chủ ý, 30,00–32,25 s** (mở trang 2, nhịp 5). Hình chỉ còn nền giấy, phụ đề tắt ở 31,58 s; im thật 31,69–32,13 s (silencedetect). Là thiết kế ("im lặng thật" trong storyboard), nhưng 2,25 s không có hình nội dung dễ bị hiểu là treo, nhất là khi tắt tiếng. Người xem tự quyết có chấp nhận không; nếu không thì quay lại bước dựng (qa.md khuyến nghị bút/chữ mờ vào sớm hơn). Khoảng lặng thứ hai, 67,20–67,64 s, trùng khoảng nghỉ lời đọc (hình giữ yên).
- [ ] **Nhạc không lấn lời** (qa.md không nghe được; theo `mix.py` nhạc ≈ 14 dB dưới lời).

### Minor của qa.md cần người xem bằng mắt (không chặn, đều còn mở)

- [ ] **18,3–20,0 s và poster (19,7 s): ngoặc đâm chữ `a`, đuôi đường đỏ đi xuyên chữ `b`.** Đường ngoặc nối hai chấm (x ≈ 805) kết thúc đâm vào chữ `a` của nhãn `a(n)`; đuôi `b(n)` đi xuyên chữ `b`, cách nhãn ≈ 12 px. Cả hai nằm trên `poster.jpg`. Nhãn `100000` thì ổn (cách đường ≈ 35 px). Xem có chấp nhận không; nếu không thì dựng lại hoặc chọn poster khác (xem mục Ảnh bìa).
- [ ] **Bút chì che chữ thoáng qua** (đều ≤ ≈ 0,6 s rồi lùi): 3,0 s qua `1000):` và `b(n))` · 38,0 s qua `O(n²)` và dấu `+` khi VO nói "n² lấn át" · 44,0 s qua `n` của `O(n)` đúng lúc VO nói "Hai hàm cùng O(n)" · 56,0 s qua chữ `m` của "timeit" khi VO nói "timeit" · 62,0 s qua `O(n)` và đường cong · 70,0 s qua nhãn "Ví dụ 100·n và n² là giả định". Chú ý 44 s và 56 s.
- [ ] **Đuôi bút mờ vắt qua phụ đề** ở 46,0 s ("có thể / nhanh chậm") và 70,0 s ("chậm hơn / sẽ ít"), thoáng ở 3,0 s. Đã mờ ≈ 20 %, đọc được.
- [ ] **Nhãn trục nhịp 7 "thang log (mỗi vạch ×1000)" chưa áp m7.** Fact-check (Delta bản Lemo) đề xuất "mỗi vạch gấp 1000 lần vạch trước"; bản hiện hành vẫn là "×1000". Toán trên hình đúng (thanh 1 · 2 · 4 · 5 · 7 ứng 1 · ≈ 10 · 1000 · ≈ 10000 · 1000000), chỉ là chữ dễ đọc mơ hồ. Chủ kênh quyết: chấp nhận hay sửa rồi render lại (nếu sửa, cần fact-check delta nhỏ và QA lại frame 49–53 s).
- [ ] **15,65–16,85 s:** tiêu đề trượt sát mép trên khi đẩy vào ×1,2 (ink y 1–72, vượt x 900 mỗi bên 4 px); thẻ code vượt x 900 ≈ 25 px (15,3–17,1 s) và trượt ra phải 62,7–62,95 s. Không mất thông tin, nhưng xem trên app thật.
- [ ] **49,3–52,4 s:** khi mới có 4 hàng thanh, cụm lệch tâm −46 px (có chủ ý: trạng thái dựng dần). Đủ 5 hàng thì tâm 540.
- [ ] **Phụ đề cụm 31 chậm ≈ 0,22 s** ở 69,20–70,96 s; 8 cụm phụ đề ngắn 1,50–1,76 s (≥ sàn 1,5 s).
- [ ] **Cỡ chữ dưới docs/04** (mục mở chờ chủ kênh): phụ đề 40, code 34, nhãn chì 28–34, SourceTag/nhãn giả định/nhãn TTS ≈ 28–30 px xám nhạt. Nhãn "Ví dụ 100·n và n² là giả định" là nhãn bắt buộc theo script, nên xem kỹ trên điện thoại (qa.md đề xuất đậm lên ≥ 32 px).
- [ ] **Whip ngược** 59,9–61,2 s (nhiều lớp chữ mờ chồng; qa.md xem bằng mắt, không đo luma, nên chú ý nếu có người nhạy cảm với nhấp nháy).

Nếu nghe thấy thiếu hoặc sai chữ, hay thuật ngữ không rõ: tạo lại nhịp đó, chạy lại timing, render rồi QA. Không sửa phụ đề cho khớp một lời đọc sai.

## Thông tin chung

- **Nội bộ (không đưa lên caption):** mã tập ALG-02, tập 2/30 của series ALG. Pillar Thuật toán & Lập trình, format explainer. Khái niệm: Big O mô tả số bước tăng nhanh cỡ nào khi n lớn dần (cận trên của tốc độ tăng, khi n đủ lớn), không cho biết bao nhiêu giây; bỏ hằng số nhân và số hạng nhỏ; hằng số vẫn ảnh hưởng thời gian thật; muốn biết số giây thì đo bằng timeit hoặc profiler. Ví dụ là hai hàm **giả định** a(n) = 100·n (O(n)) và b(n) = n·n (O(n²)).
- **File:** `exports/alg02-big-o-thuc-su-do-cai-gi.vi.mp4` (md5 `637d6099be657cdc701cd0cfef0dbdc9`, tự tính ngày 2026-12-06; ffprobe: H.264, 1080×1920, 24/1 fps, AAC, 75,500 s). Theo qa.md Lần 1: 1812 khung, yuv420p, tv, bt709, AAC LC 48 kHz stereo, −14,1 LUFS, LRA 1,6 LU, true peak −1,8 dBTP. Chưa đo lại độc lập sau QA.
- Tên file không theo quy ước `<id>.<lang>.<platform|all>.mp4` của docs/04. Không ảnh hưởng việc đăng. 24 fps là cố định của style Lemo (docs/04 cho phép theo qa.md).
- **SRT:** `exports/subtitles_vi.srt`, 32 cụm, có cả câu outro. Phụ đề đã burn vào hình từ 0 s. Số viết bằng chữ số.
- **Giọng:** VieNeu-TTS v3 Turbo, giọng Hải Đăng, chạy local. Giấy phép chỉ dựa trên xác nhận của người dùng ngày 2026-11-27 (vẫn là mục mở của dự án). Font, nhạc (VCSL CC0), foley tổng hợp: `video/CREDITS`, `assets/LICENSES.md`. Dữ liệu trên hình là hai hàm giả định do code tính, không có số đo thật.
- **Ảnh bìa:** `exports/poster.jpg`, 1080×1920, lấy ở 19,7 s (đồ thị hai đường a(n)/b(n) cắt nhau ở n = 100, khung không có bút, không có phụ đề). **Lưu ý:** frame này nằm trong minor 18,3–20,0 s của qa.md (ngoặc chạm chữ `a`, đuôi đường đỏ xuyên chữ `b`). Xem phóng to trước khi dùng. Nếu không chấp nhận, chọn frame khác (ví dụ khung đồ thị ở khoảng 16–18 s hoặc khung đáp án cuối khoảng 62–68 s), xem crop từng nền tảng. Không tự cắt/xuất poster mới ở bước này.
- **Nhãn AI** (theo `series/tech-shorts/publish-notes.md` và docs/04, đúng như ALG-01): Facebook Reels **bật** khai báo AI, vì giọng TTS thuộc diện "realistic-sounding audio". TikTok **bật** nhãn AI-generated cho tới khi xác minh được quy định. YouTube Shorts không bắt buộc với hoạt hình đồ hoạ, nhưng vẫn giữ dòng TTS trong mô tả và trả lời trung thực nếu Studio hỏi. Kiểm lại giao diện và chính sách lúc đăng; publisher-prep không xác minh lại chính sách nền tảng.
- **Lịch đăng:** con người chọn, giờ Việt Nam. Theo lịch xoay vòng (§9 của backlog), ALG đăng vào **thứ 2**. Agent không lên lịch, không đăng.
- **Chân mô tả bắt buộc**, nguyên văn trên cả ba nền tảng. Đây không phải tập EXP nên không thêm dòng "tình huống giả định" của EXP (ví dụ 100·n và n² đã được ghi giả định ngay trên hình). Không dùng dòng "làng hư cấu".

```text
Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).
```

- **Khi phải cắt vì giới hạn ký tự** (giới hạn từng nền tảng chưa xác minh, theo docs/04): cắt đoạn diễn giải và nguồn phụ trước. Luôn giữ **ít nhất một link hạng A (S1)** và dòng chân mô tả. Nguồn đầy đủ để ở mô tả YouTube và comment ghim.
- **Hashtag:** 5–7 thẻ, không dấu, chữ thường; riêng `#Shorts` viết hoa. Chưa có hashtag kênh (tên kênh chưa chốt), không tự đặt. Không dùng thẻ mã tập (nháp trong storyboard có `#alg02` và `#algorithms`, đã bỏ). Bộ thẻ dùng: `#bigo #thuattoan #laptrinh #hoclaptrinh #python`, YouTube thêm `#Shorts`.
- **Số và tên:** viết số bằng chữ số, khớp phụ đề (n = 10, 100, 1000; 1000, 100, 10000, 100000, 1000000). Không thêm benchmark, số giây, phiên bản hay tên module ngoài `timeit` như trong video. Chỉ nói "profiler" chung, không nêu `cProfile`/`profile`.
- **Không dùng mã tập ALG-02 trong tiêu đề hay caption.**

### Nguồn

ID và URL lấy từ `research/sources.md` của tập này. Publisher-prep không có công cụ web nên **chưa kiểm link**. Theo fact-check.md, S1–S7 đã được mở lại ngày 2026-12-06. Người đăng mở lại link trước khi dán. Lưu ý S1 là trang theo học kỳ (`ics311_f26`), có thể đổi hoặc bị gỡ; S6 là docs Python ở bản 3.15 (đường dẫn `/3/` luôn trỏ phiên bản hiện hành).

| ID | Hạng | Nguồn / URL | Hỗ trợ |
|---|---|---|---|
| S1 | A | ICS 311 Topic #3: Growth of Functions and Asymptotic Concepts (Univ. of Hawaii at Manoa) — https://courses.ics.hawaii.edu/ics311_f26/Notes/Topic-03.html | định nghĩa O, "asymptotic upper bound", đa thức bậc d là O(n^d), đổi cơ số log chỉ khác hằng số |
| S2 | A | MIT 6.006 Spring 2020, Recitation 1 — https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/c6d8f06c6f11e3342633dec85498f551_MIT6_006S20_r01.pdf | định nghĩa O; so thuật toán "without having to worry about how fast our machine is" |
| S3 | A | MIT 6.006 Spring 2020, Lecture 1 — https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/477c78e0af2df61fa205bcc6cb613ceb_MIT6_006S20_lec1.pdf | đếm số phép toán thay vì đo thời gian; bỏ hằng số và số hạng bậc thấp; bảng các mức tại n = 1000 |
| S4 | A | MIT 6.006 Spring 2008, Lecture 2 — https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2008/0084579211f6874fb95258a10a701ae3_lec2.pdf | n² lấn át số hạng nhỏ; bỏ hệ số hằng vì quan tâm tốc độ tăng |
| S5 | A | MIT 6.046J Fall 2005, Lecture 2 — https://ocw.mit.edu/courses/6-046j-introduction-to-algorithms-sma-5503-fall-2005/18167c95317e5340225edcc885d0add4_lec2.pdf | định nghĩa O-notation (cận trên) |
| S6 | A | Python Library — `timeit` — https://docs.python.org/3/library/timeit.html | "a simple way to time small bits of Python code" |
| S7 | A | Python Library — `profile` — https://docs.python.org/3/library/profile.html | profiler tất định. **Không** đưa vào caption: tên module đã đổi theo phiên bản (`profile` deprecated từ 3.15) |
| E1 | A (tự chạy) | `research/code/` (Python 3.9.6) | `10 1000 100` / `100 10000 10000` / `1000 100000 1000000`; điểm bằng nhau duy nhất tại n = 100; 3n²+5n+7 ≤ 15n²; không có URL |

Caption dùng S1 (bắt buộc), thêm S3 và S6 nếu còn chỗ. S2, S4, S5 dùng ở mô tả YouTube/comment ghim. CLRS không được mở nên không trích.

### Bám fact-check

- Mọi số (1000/100, 10000/10000, 100000/1000000, "gấp 10 lần", n = 100) chỉ khẳng định cho **hai hàm giả định** a(n) = 100·n và b(n) = n·n. Luôn kèm chữ "ví dụ giả định" hoặc "trong ví dụ của video". Không viết như thể đó là số đo thật hay kết quả của một thuật toán cụ thể.
- **Không viết "O(n) luôn nhanh hơn O(n²)"** hay "O(n) thắng". Chỉ viết "ít bước hơn" kèm điều kiện: với n nhỏ thì chưa chắc, khi n đủ lớn thì hàm có số bước tăng chậm hơn sẽ ít bước hơn. Hook phụ "O(n) ít bước hơn O(n²)? Chưa chắc." phải kèm "(đếm bước, không phải giây)". Không đổi lại thành "nhanh hơn".
- Dùng "Big O **mô tả** số bước tăng…" và "**không cho biết** bao nhiêu giây", không viết "Big O đo/không đo giây" trong caption (nit 2). Riêng tiêu đề video là câu hỏi "Big O thực sự đo cái gì?" khớp hình; câu trả lời đi liền ngay trong caption.
- "Cận trên của tốc độ tăng, khi n đủ lớn" là đơn giản hoá của định nghĩa (c, n0) đã được chấp nhận. Không nêu c, n0. **Không viết "Big O = trường hợp xấu nhất"** (video không nói tới), không nhắc Θ/Ω, không nhắc "worst/best/average case".
- "Bỏ hằng số và số hạng nhỏ": đi kèm "khi n lớn". Câu `3n² + 5n + 7` chỉ cần viết là `O(n²)` là "chỉ cần viết", không phủ nhận nó cũng là O(n³).
- Hằng số "**vẫn ảnh hưởng** đến thời gian thật" (không viết "quyết định"). "Hai hàm cùng O(n) **có thể** chạy nhanh chậm khác nhau" (có "có thể").
- Mức thường gặp: "từ tăng chậm đến tăng nhanh: O(1), O(log n), O(n), O(n log n), O(n²)". Số ở bảng là **giá trị g(n) đã bỏ hằng số** tại n = 1000, **không gọi là "số bước"** (lỗi M1). log là logarit cơ số 2. Không thêm O(2^n) hay "O(n!)": video không nói.
- `timeit` / profiler: "muốn biết bao nhiêu giây thì đo bằng timeit hoặc profiler". Không viết "trên dữ liệu thật" (đã bị bỏ ở m4). Không đưa số giây, không đưa phiên bản Python. Đoạn `timeit.timeit(stmt)` trên hình là **pseudo-code** có nhãn; không dán nó vào caption như code chạy được.
- Không viết con số giây nào (ví dụ "5 lần chậm hơn" của `timing_vs_steps.py` là ghi chú nội bộ, không có trong video).
- Script v1.1 không có OPINION hay EXPERIENCE. Caption không thêm ý kiến; nếu buộc phải thêm, câu đó phải mở bằng "Theo mình".

## TikTok

Caption vi:

```text
Big O không cho biết một đoạn code chạy mất bao nhiêu giây. Nó mô tả số bước tăng nhanh cỡ nào khi n lớn dần. Đó là cận trên của tốc độ tăng, khi n đủ lớn.

Ví dụ giả định trong video: hàm A làm 100·n bước (O(n)), hàm B làm n·n bước (O(n²)). Với n = 10, hàm B ít bước hơn (100 so với 1000). Ở n = 100, số bước bằng nhau. Ở n = 1000, hàm B nhiều bước gấp 10 lần hàm A. Nên O(n) chưa chắc ít bước hơn O(n²) khi n nhỏ (đếm bước, không phải giây).

Muốn biết bao nhiêu giây thì đo bằng timeit hoặc profiler.

Nguồn hạng A: ICS 311 (Đại học Hawaii) https://courses.ics.hawaii.edu/ics311_f26/Notes/Topic-03.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#bigo #thuattoan #laptrinh #hoclaptrinh #python
```

Bật nhãn AI-generated. Bản en tạm dừng.

## YouTube Shorts

Tiêu đề: **Big O thực sự đo cái gì?**

Biến thể (< 100 ký tự):
- **Big O không cho biết bao nhiêu giây. Vậy nó mô tả điều gì?**
- **O(n) ít bước hơn O(n²)? Chưa chắc (đếm bước, không phải giây)**

Mô tả vi:

```text
Big O không cho biết một đoạn code chạy mất bao nhiêu giây. Nó mô tả số bước tăng nhanh cỡ nào khi n lớn dần. Nói gọn, đó là cận trên của tốc độ tăng, khi n đủ lớn.

Ví dụ giả định trong video, hai hàm: hàm A làm 100·n bước (O(n)), hàm B làm n·n bước (O(n²)).
- n = 10: hàm A mất 1000 bước, hàm B chỉ mất 100 bước.
- n = 100: số bước của hai hàm bằng nhau (10000).
- n = 1000: hàm A mất 100000 bước, hàm B mất 1000000 bước, nhiều gấp 10 lần hàm A.
Vì vậy với n nhỏ, hàm O(n) chưa chắc ít bước hơn hàm O(n²). Khi n đủ lớn, hàm có số bước tăng chậm hơn sẽ ít bước hơn.

Vì thế Big O bỏ hằng số nhân và số hạng nhỏ: 3n² + 5n + 7 chỉ cần viết là O(n²), vì khi n lớn, n² lấn át phần còn lại. Số 100 của hàm A cũng biến mất trong O(n), nhưng hằng số vẫn ảnh hưởng đến thời gian thật, nên hai hàm cùng O(n) có thể chạy nhanh chậm khác nhau.

Các mức thường gặp, từ tăng chậm đến tăng nhanh: O(1), O(log n), O(n), O(n log n), O(n²). (log là logarit cơ số 2.)

Muốn biết bao nhiêu giây, hãy đo bằng timeit hoặc profiler. Big O chỉ giúp đoán xu hướng khi n lớn lên.

Nguồn:
S1 — ICS 311 Topic #3, Đại học Hawaii: https://courses.ics.hawaii.edu/ics311_f26/Notes/Topic-03.html
S2 — MIT 6.006 (2020), Recitation 1: https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/c6d8f06c6f11e3342633dec85498f551_MIT6_006S20_r01.pdf
S3 — MIT 6.006 (2020), Lecture 1: https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/477c78e0af2df61fa205bcc6cb613ceb_MIT6_006S20_lec1.pdf
S6 — Python docs, timeit: https://docs.python.org/3/library/timeit.html
Số bước ở ví dụ được đếm bằng code Python chạy thật; hai hàm là giả định, không phải số đo thời gian.

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#bigo #thuattoan #laptrinh #hoclaptrinh #python #Shorts
```

Phụ đề đã burn vào hình. Chỉ upload `subtitles_vi.srt` làm phụ đề rời nếu cần, và xem preview để tránh hai lớp phụ đề chồng nhau. Khai báo giọng tổng hợp trung thực nếu Studio hỏi. Bản en tạm dừng.

## Facebook Reels

Caption vi:

```text
Big O không cho biết một đoạn code chạy mất bao nhiêu giây. Nó mô tả số bước tăng nhanh cỡ nào khi n lớn dần (cận trên của tốc độ tăng, khi n đủ lớn).

Ví dụ giả định: hàm 100·n bước (O(n)) và hàm n·n bước (O(n²)). Với n = 10, hàm O(n²) ít bước hơn (100 so với 1000). Ở n = 100 hai hàm bằng nhau, ở n = 1000 hàm O(n²) nhiều bước gấp 10 lần. Nên với n nhỏ, O(n) chưa chắc ít bước hơn O(n²).

Muốn biết bao nhiêu giây, hãy đo bằng timeit hoặc profiler.

Nguồn hạng A: https://courses.ics.hawaii.edu/ics311_f26/Notes/Topic-03.html
Đọc thêm: https://docs.python.org/3/library/timeit.html

Giọng đọc được tạo bằng công nghệ chuyển văn bản thành giọng nói (TTS).

#bigo #thuattoan #laptrinh #hoclaptrinh #python
```

Bật công cụ khai báo AI khi đăng. Bản en tạm dừng.

## Câu hỏi ghim và nội dung ghim

Câu hỏi: **Bạn đã bao giờ thấy hai đoạn code cùng Big O mà chạy nhanh chậm khác nhau chưa? Bạn đo thời gian bằng cách nào?**

Nội dung ghim:

> Tóm tắt: Big O không cho biết bao nhiêu giây; nó mô tả số bước tăng nhanh cỡ nào khi n lớn dần (cận trên của tốc độ tăng, khi n đủ lớn). Trong ví dụ giả định của video, hàm O(n²) (n·n bước) ít bước hơn hàm O(n) (100·n bước) khi n nhỏ hơn 100, hai hàm bằng nhau ở n = 100, và khi n đủ lớn thì hàm có số bước tăng chậm hơn sẽ ít bước hơn. Big O bỏ hằng số nhân và số hạng nhỏ, nhưng hằng số vẫn ảnh hưởng đến thời gian thật. Muốn biết bao nhiêu giây: timeit hoặc profiler. Nguồn A: S1 https://courses.ics.hawaii.edu/ics311_f26/Notes/Topic-03.html ; S3 https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/477c78e0af2df61fa205bcc6cb613ceb_MIT6_006S20_lec1.pdf ; S6 https://docs.python.org/3/library/timeit.html

Khi trả lời comment:
- Giữ đúng "ví dụ giả định": các con số chỉ của hai hàm 100·n và n·n; không nói thuật toán thật nào có đúng các số này.
- Nếu có người hỏi "Big O có phải trường hợp xấu nhất không?": video không nói tới. S1 nói Big O thường dùng khi phân tích trường hợp xấu nhất vì nó là cận trên; không khẳng định "Big O = worst case" và không nói thêm ngoài S1. Dẫn S1.
- Nếu có người hỏi Θ/Ω, O(2^n), phân tích khấu hao, hay độ phức tạp bộ nhớ: video không nói tới, trả lời "để dành cho tập sau" hoặc dẫn S1/S2.
- Nếu có người hỏi "vậy O(n) có luôn tốt hơn O(n²) không": không. Với n nhỏ chưa chắc ít bước hơn (ví dụ video), và hằng số, máy, ngôn ngữ vẫn ảnh hưởng thời gian thật. Không đưa số giây cụ thể.
- Nếu có người hỏi cách dùng `timeit`/profiler cụ thể hay tên module: video chỉ nêu tên chung, đoạn `timeit.timeit(stmt)` là pseudo-code; dẫn S6. Không khẳng định tên module profiler vì đổi theo phiên bản Python (S7).
- Nếu có người kể incident thật: không trích tên khách hàng, tên công ty hay dữ liệu nội bộ.

## Gợi ý tập tiếp theo

- **Lên lịch xoay vòng (§9 của backlog):** ALG đăng thứ 2, nên video kế tiếp sau tập này theo vòng là SYS ngày thứ 3: **"Monolith có thực sự lỗi thời?"** (nội bộ: SYS-02). Lưu ý: repo hiện có tập `2026-069-sys21-thiet-ke-url-shortener` (SYS-21) đã được làm trước; thứ tự đăng do con người chọn, agent không tự chọn.
- **Tập kế tiếp cùng series ALG:** **"Vì sao Binary Search nhanh đến vậy?"** (nội bộ: ALG-03), dự kiến thứ 2 tuần sau. Dẫn mạch từ Big O sang một thuật toán có số bước tăng chậm.
- Không hứa ngày phát hành trong caption.

## Việc con người làm trước khi đăng

1. Nghe hết checklist ở trên, **ưu tiên**: nhịp 1 ("en nhân en bước", 0,00–8,24 s), nhịp 7 (đủ 5 mục O(...), 46,92–53,48 s; ASR thiếu `O(n)`), nhịp 8 ("tai-mít", "prô-phai-lơ", 53,78–59,70 s), cách đọc "bích ô", "ô của en", "lốc en", "hàm bê". Nếu có lỗi thì tạo lại nhịp đó, render lại và QA lại.
2. Xem bằng mắt các minor mở của qa.md Lần 1: ngoặc đâm chữ `a`/`b` ở 18,3–20,0 s (và trên poster), bút che chữ thoáng qua (3 · 38 · 44 · 56 · 62 · 70 s), đoạn 30,00–32,25 s gần trống (chủ ý, quyết có chấp nhận không), nhãn "thang log (mỗi vạch ×1000)" chưa áp m7.
3. Quyết có sửa m7 (và các khuyến nghị 1–4 của qa.md) hay chấp nhận như hiện tại. Nếu sửa chữ trên hình: fact-check delta nhỏ cho chữ đổi, render lại, QA lại các frame bị ảnh hưởng.
4. Chủ kênh quyết mục mở cỡ chữ dưới docs/04 (phụ đề 40, code 34, nhãn chì/SourceTag ≈ 28–30 px, nhãn giả định và nhãn TTS xám nhạt).
5. Cho fact-checker đọc nhanh caption/mô tả/ghim trên cả ba nền tảng (storyboard yêu cầu delta cho văn bản đăng bài). Đối chiếu với mục "Bám fact-check": không có "O(n) luôn nhanh hơn", "thắng", "đo giây", "quyết định", "trên dữ liệu thật", "worst case", con số giây, hay gọi bảng nhịp 7 là "số bước".
6. Xem preview trên ba app: 24 fps sau khi nền tảng mã hoá lại; nút UI bên phải so với nhãn chạm x 900; thẻ code/tiêu đề lúc đẩy vào 15,3–17,1 s; phụ đề không bị che; whip 59,9–61,2 s.
7. Bật nhãn AI: Facebook Reels bật, TikTok bật AI-generated, YouTube trả lời trung thực nếu Studio hỏi. Giữ nguyên dòng chân mô tả và ít nhất link S1 trên mỗi caption.
8. Mở lại S1, S3, S6 (và S2 nếu dùng) trước khi dán; publisher-prep chưa kiểm link. S1 là trang theo học kỳ.
9. Chọn bìa: `poster.jpg` (19,7 s, có minor ở nhãn a(n)/b(n)) hoặc frame khác; xem crop từng nền tảng.
10. Xác nhận giấy phép VieNeu-TTS (mục mở dự án; hiện chỉ dựa trên xác nhận ngày 2026-11-27).
11. Chọn lịch đăng (ALG vào thứ 2). Con người tự đăng. Đăng xong mới ghi URL vào `status.yaml` và chuyển stage. **Chỉ chuyển `stage: publish-ready` sau khi các bước 1–5 xong.** Agent không publish.
